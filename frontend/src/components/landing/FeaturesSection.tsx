import { motion } from "framer-motion";
import { Brain, BarChart3, TrendingUp, Telescope, Map, MessageCircle } from "lucide-react";

const features = [
  { icon: Brain, title: "AI Career Discovery", desc: "Explore career paths with AI-driven insights and personalized recommendations." },
  { icon: BarChart3, title: "Course Market Analysis", desc: "Understand the real market value of any course with detailed analytics." },
  { icon: TrendingUp, title: "Job Trend Graphs", desc: "Visualize hiring trends and demand patterns across industries." },
  { icon: Telescope, title: "Future Scope Predictions", desc: "AI-powered predictions on career growth and industry evolution." },
  { icon: Map, title: "Career Roadmap Generator", desc: "Get step-by-step learning paths tailored to your career goals." },
  { icon: MessageCircle, title: "AI Career Mentor (Sofia)", desc: "Chat with Sofia, your AI mentor, for personalized career guidance." },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const FeaturesSection = () => (
  <section className="relative py-24 px-6">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
          Everything You Need to
          <span className="text-gradient"> Plan Your Career</span>
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Powerful AI tools to analyze, plan, and accelerate your career journey.
        </p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {features.map((f) => (
          <motion.div
            key={f.title}
            variants={item}
            whileHover={{ y: -6, scale: 1.02 }}
            className="glass-panel p-6 group cursor-pointer transition-all hover:border-primary/40 hover:glow-primary"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/15 flex items-center justify-center mb-4 group-hover:bg-primary/25 transition-colors">
              <f.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-display text-lg font-semibold mb-2">{f.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default FeaturesSection;
