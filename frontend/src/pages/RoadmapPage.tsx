import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { jsPDF } from "jspdf";
import axios from "axios";
import { CheckCircle2, Download, LoaderCircle, Map, Search } from "lucide-react";
import API from "@/services/api";

interface RoadmapStep {
  title: string;
  description: string;
}

interface Roadmap {
  career: string;
  title: string;
  steps: RoadmapStep[];
}

const pdfSafeText = (text: string) =>
  text
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[–—]/g, "-")
    .replace(/→/g, "->")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\x20-\x7E]/g, " ");

const RoadmapPage = () => {
  const [query, setQuery] = useState("");
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const career = query.trim();

    if (!career) {
      setError("Enter a profession to generate a roadmap.");
      return;
    }

    setIsGenerating(true);
    setError("");

    try {
      const response = await API.post<Roadmap>("/roadmap", { career });
      setRoadmap(response.data);
    } catch (requestError) {
      const serverMessage = axios.isAxiosError<{ message?: string }>(requestError)
        ? requestError.response?.data?.message
        : undefined;
      setError(
        serverMessage ||
          (requestError instanceof Error
            ? requestError.message
            : "Could not generate the roadmap. Please try again."),
      );
      setRoadmap(null);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!roadmap) return;

    const pdf = new jsPDF();
    const margin = 18;
    const contentWidth = pdf.internal.pageSize.getWidth() - margin * 2;
    const pageBottom = pdf.internal.pageSize.getHeight() - margin;
    let y = margin;

    pdf.setProperties({ title: roadmap.title, subject: `Career roadmap for ${roadmap.career}` });
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(18);
    const titleLines = pdf.splitTextToSize(pdfSafeText(roadmap.title), contentWidth);
    pdf.text(titleLines, margin, y);
    y += titleLines.length * 8 + 8;

    roadmap.steps.forEach((step, index) => {
      pdf.setFontSize(12);
      const stepTitle = pdf.splitTextToSize(
        pdfSafeText(`Step ${index + 1}: ${step.title}`),
        contentWidth,
      );
      pdf.setFont("helvetica", "normal");
      const description = pdf.splitTextToSize(pdfSafeText(step.description), contentWidth);
      const blockHeight = stepTitle.length * 6 + description.length * 5 + 9;

      if (y + blockHeight > pageBottom) {
        pdf.addPage();
        y = margin;
      }

      pdf.setFont("helvetica", "bold");
      pdf.text(stepTitle, margin, y);
      y += stepTitle.length * 6;

      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(10);
      pdf.text(description, margin, y);
      y += description.length * 5 + 9;
    });

    const filename =
      roadmap.career
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "career";
    pdf.save(`${filename}-roadmap.pdf`);
  };

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-3xl font-bold mb-1">Roadmap Generator</h1>
        <p className="text-muted-foreground mb-6">
          Generate a personalized learning roadmap for any career
        </p>
      </motion.div>

      <form onSubmit={handleGenerate} className="mb-8 flex gap-3 max-w-2xl">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Enter a profession, e.g. UX designer..."
            aria-label="Profession"
            maxLength={120}
            required
            className="w-full rounded-xl border border-border bg-secondary/50 pl-12 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
        <motion.button
          whileHover={{ scale: isGenerating ? 1 : 1.02 }}
          whileTap={{ scale: isGenerating ? 1 : 0.98 }}
          type="submit"
          disabled={isGenerating}
          className="rounded-xl bg-gradient-primary px-6 py-3 font-semibold text-sm text-primary-foreground glow-primary flex items-center gap-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isGenerating ? (
            <LoaderCircle className="w-4 h-4 animate-spin" />
          ) : (
            <Map className="w-4 h-4" />
          )}
          {isGenerating ? "Generating..." : "Generate"}
        </motion.button>
      </form>

      {error && (
        <p role="alert" className="mb-6 max-w-2xl text-sm text-destructive">
          {error}
        </p>
      )}

      {isGenerating && (
        <p role="status" className="mb-6 text-sm text-muted-foreground">
          Creating a roadmap for {query.trim()}...
        </p>
      )}

      {roadmap && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-2xl"
        >
          <div className="glass-panel p-6 mb-6">
            <h2 className="font-display text-xl font-bold mb-1">{roadmap.title}</h2>
            <p className="text-sm text-muted-foreground">
              Your step-by-step path to becoming a {roadmap.career}
            </p>
          </div>

          <div className="relative ml-6">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />

            {roadmap.steps.map((step, index) => (
              <motion.div
                key={`${index}-${step.title}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative flex gap-4 pb-8 last:pb-0"
              >
                <div className="relative z-10 flex-shrink-0 w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center glow-primary">
                  <CheckCircle2 className="w-4 h-4 text-primary-foreground" />
                </div>
                <div className="glass-panel p-4 flex-1">
                  <p className="font-display font-semibold text-sm mb-1">
                    Step {index + 1}: {step.title}
                  </p>
                  <p className="text-xs text-muted-foreground">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={handleDownload}
            className="mt-8 rounded-xl border border-border bg-secondary/50 px-6 py-3 text-sm font-semibold flex items-center gap-2 hover:bg-secondary transition-colors"
          >
            <Download className="w-4 h-4" /> Download Roadmap PDF
          </motion.button>
        </motion.div>
      )}
    </div>
  );
};

export default RoadmapPage;
