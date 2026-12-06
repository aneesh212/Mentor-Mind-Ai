import { motion } from "framer-motion";
import { TrendingUp, Users, BookOpen, Target } from "lucide-react";

const stats = [
  { icon: BookOpen, label: "Courses Analyzed", value: "24", color: "text-primary" },
  { icon: TrendingUp, label: "Trending Skills", value: "156", color: "text-accent" },
  { icon: Users, label: "Career Paths", value: "48", color: "text-primary" },
  { icon: Target, label: "Roadmaps Created", value: "12", color: "text-accent" },
];

const DashboardPage = () => (
  <div>
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <h1 className="font-display text-3xl font-bold mb-1">Welcome back 👋</h1>
      <p className="text-muted-foreground mb-8">Here's your career intelligence overview.</p>
    </motion.div>

    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="glass-panel p-5"
        >
          <s.icon className={`w-5 h-5 ${s.color} mb-3`} />
          <p className="font-display text-2xl font-bold">{s.value}</p>
          <p className="text-sm text-muted-foreground">{s.label}</p>
        </motion.div>
      ))}
    </div>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="glass-panel p-6"
    >
      <h2 className="font-display text-lg font-semibold mb-4">Quick Actions</h2>
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Analyze a Course", desc: "Get market insights on any course", href: "/dashboard/courses" },
          { label: "Generate Roadmap", desc: "Create a personalized career path", href: "/dashboard/roadmap" },
          { label: "Find Jobs", desc: "Discover jobs related to your course", href: "/dashboard/jobs" },
        ].map((a) => (
          <a
            key={a.label}
            href={a.href}
            className="rounded-lg border border-border p-4 hover:border-primary/40 hover:bg-secondary/30 transition-all group"
          >
            <p className="font-semibold text-sm group-hover:text-primary transition-colors">{a.label}</p>
            <p className="text-xs text-muted-foreground mt-1">{a.desc}</p>
          </a>
        ))}
      </div>
    </motion.div>
  </div>
);

export default DashboardPage;
