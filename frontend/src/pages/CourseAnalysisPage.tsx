import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Briefcase, Star, TrendingUp, DollarSign, BarChart3, Telescope } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Link } from "react-router-dom";

const demandData = [
  { month: "Jan", demand: 65 }, { month: "Feb", demand: 70 }, { month: "Mar", demand: 68 },
  { month: "Apr", demand: 75 }, { month: "May", demand: 82 }, { month: "Jun", demand: 88 },
  { month: "Jul", demand: 85 }, { month: "Aug", demand: 92 }, { month: "Sep", demand: 95 },
  { month: "Oct", demand: 98 }, { month: "Nov", demand: 105 }, { month: "Dec", demand: 110 },
];

const courseData: Record<string, { title: string; roles: string[]; skills: string[]; salary: string; scope: string }> = {
  "data science": {
    title: "Data Science",
    roles: ["Data Scientist", "ML Engineer", "Data Analyst", "AI Researcher"],
    skills: ["Python", "Machine Learning", "SQL", "TensorFlow", "Statistics", "Deep Learning", "NLP", "Data Visualization"],
    salary: "$95,000 – $165,000",
    scope: "Exceptionally high demand with 35% projected growth by 2030. AI/ML integration is driving unprecedented opportunities.",
  },
  "cybersecurity": {
    title: "Cybersecurity",
    roles: ["Security Analyst", "Penetration Tester", "CISO", "Security Engineer"],
    skills: ["Network Security", "Ethical Hacking", "SIEM", "Cloud Security", "Cryptography", "Incident Response"],
    salary: "$85,000 – $155,000",
    scope: "Critical demand across all industries with 32% growth expected. Zero-trust and cloud security are top priorities.",
  },
};

const defaultCourse = courseData["data science"];

const CourseAnalysisPage = () => {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(defaultCourse);
  const [searched, setSearched] = useState(true);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const key = query.toLowerCase().trim();
    setResult(courseData[key] || defaultCourse);
    setSearched(true);
  };

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-3xl font-bold mb-1">Course Analysis</h1>
        <p className="text-muted-foreground mb-6">Analyze the real market value of any course</p>
      </motion.div>

      <form onSubmit={handleSearch} className="mb-8">
        <div className="relative max-w-2xl">
          <Search className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any course to analyze its market value..."
            className="w-full rounded-xl border border-border bg-secondary/50 pl-12 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
      </form>

      <AnimatePresence>
        {searched && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Top cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-panel p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Star className="w-5 h-5 text-primary" />
                  <h3 className="font-display font-semibold">Course Overview</h3>
                </div>
                <p className="text-2xl font-bold text-gradient">{result.title}</p>
                <p className="text-sm text-muted-foreground mt-1">High-demand professional field</p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-panel p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Briefcase className="w-5 h-5 text-accent" />
                  <h3 className="font-display font-semibold">Job Roles</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {result.roles.map((r) => (
                    <span key={r} className="text-xs rounded-full border border-border bg-secondary/50 px-3 py-1">{r}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-panel p-5">
                <div className="flex items-center gap-2 mb-3">
                  <DollarSign className="w-5 h-5 text-green-400" />
                  <h3 className="font-display font-semibold">Salary Range</h3>
                </div>
                <p className="text-xl font-bold">{result.salary}</p>
                <p className="text-sm text-muted-foreground mt-1">Based on global market data</p>
              </motion.div>
            </div>

            {/* Skills */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-panel p-5">
              <h3 className="font-display font-semibold mb-3 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" /> Skills Required
              </h3>
              <div className="flex flex-wrap gap-2">
                {result.skills.map((s, i) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.05 }}
                    className="rounded-lg bg-gradient-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Chart */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-panel p-5">
              <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-accent" /> Market Demand Trend
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={demandData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(230, 20%, 18%)" />
                    <XAxis dataKey="month" stroke="hsl(215, 20%, 55%)" fontSize={12} />
                    <YAxis stroke="hsl(215, 20%, 55%)" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        background: "hsl(230, 25%, 11%)",
                        border: "1px solid hsl(230, 20%, 18%)",
                        borderRadius: "8px",
                        color: "hsl(210, 40%, 96%)",
                      }}
                    />
                    <Line type="monotone" dataKey="demand" stroke="hsl(250, 80%, 65%)" strokeWidth={2} dot={{ fill: "hsl(190, 90%, 55%)", r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Future scope */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="glass-panel p-5">
              <h3 className="font-display font-semibold mb-2 flex items-center gap-2">
                <Telescope className="w-5 h-5 text-primary" /> Future Scope
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{result.scope}</p>
              <Link
                to={`/dashboard/jobs?course=${encodeURIComponent(result.title)}`}
                className="mt-4 inline-flex rounded-lg bg-gradient-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground glow-primary"
              >
                View jobs for {result.title}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CourseAnalysisPage;
