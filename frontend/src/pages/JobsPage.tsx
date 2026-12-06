import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, MapPin, Search, Clock, Building2, ExternalLink, RefreshCw } from "lucide-react";
import { useSearchParams } from "react-router-dom";

type LiveJob = {
  id: number;
  url: string;
  title: string;
  company_name: string;
  candidate_required_location: string;
  job_type: string;
  salary: string;
  publication_date: string;
  tags: string[];
};

type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  url: string;
  publishedAt: string;
  tags: string[];
};

const JobsPage = () => {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("course") || "");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchJobs = async (search: string) => {
    setLoading(true);
    setError("");

    try {
      const term = search.trim();
      const url = term
        ? `https://remotive.com/api/remote-jobs?limit=30&search=${encodeURIComponent(term)}`
        : "https://remotive.com/api/remote-jobs?limit=30";
      const response = await fetch(url);
      if (!response.ok) throw new Error("The live job service is unavailable.");

      const data = await response.json();
      const liveJobs: LiveJob[] = Array.isArray(data.jobs) ? data.jobs : [];
      setJobs(liveJobs.map((job) => ({
        id: String(job.id),
        title: job.title,
        company: job.company_name,
        location: job.candidate_required_location || "Remote",
        type: job.job_type || "Not specified",
        salary: job.salary || "Salary not provided",
        url: job.url,
        publishedAt: job.publication_date,
        tags: Array.isArray(job.tags) ? job.tags.slice(0, 5) : [],
      })));
    } catch (requestError) {
      setJobs([]);
      setError(requestError instanceof Error ? requestError.message : "Could not load live jobs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timeout = window.setTimeout(() => searchJobs(query), 500);
    return () => window.clearTimeout(timeout);
  }, []);

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    searchJobs(query);
  };

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-3xl font-bold mb-1">Jobs</h1>
        <p className="text-muted-foreground mb-6">Find live jobs related to your course or career interest.</p>
      </motion.div>

      <form onSubmit={handleSearch} className="relative max-w-2xl mb-6">
        <Search className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by course, role, skill, or location..."
          className="w-full rounded-xl border border-border bg-secondary/50 pl-12 pr-28 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
        <button
          type="submit"
          disabled={loading}
          className="absolute right-2 top-2 rounded-lg bg-gradient-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground disabled:opacity-60"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {loading && (
        <div className="glass-panel mb-4 p-4 text-sm text-muted-foreground">Loading live job listings...</div>
      )}

      {error && (
        <div className="glass-panel mb-4 p-5">
          <p className="font-semibold">Live jobs could not be loaded</p>
          <p className="mt-1 text-sm text-muted-foreground">{error}</p>
          <button
            type="button"
            onClick={() => searchJobs(query)}
            className="mt-3 inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm hover:bg-secondary/50"
          >
            <RefreshCw className="h-4 w-4" /> Retry
          </button>
        </div>
      )}

      {!loading && !error && (
        <p className="mb-4 text-sm text-muted-foreground">
          {jobs.length} live {jobs.length === 1 ? "job" : "jobs"} found
        </p>
      )}

      {!loading && !error && jobs.length === 0 && (
        <div className="glass-panel p-8 text-center">
          <Briefcase className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
          <p className="font-semibold">No live jobs found</p>
          <p className="mt-1 text-sm text-muted-foreground">Try another course, role, or skill.</p>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-4">
        {jobs.map((job, index) => (
          <motion.article
            key={job.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(index * 0.05, 0.3) }}
            className="glass-panel p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-semibold">{job.title}</h2>
                <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                  <Building2 className="h-4 w-4" /> {job.company}
                </p>
              </div>
              <Briefcase className="h-5 w-5 text-primary" />
            </div>

            <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {job.location}</span>
              <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {job.type}</span>
            </div>

            <p className="mt-4 text-sm font-semibold text-gradient">{job.salary}</p>
            {job.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-border bg-secondary/50 px-2.5 py-1 text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <a
              href={job.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-gradient-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground glow-primary"
            >
              View & Apply <ExternalLink className="h-4 w-4" />
            </a>
          </motion.article>
        ))}
      </div>
    </div>
  );
};

export default JobsPage;
