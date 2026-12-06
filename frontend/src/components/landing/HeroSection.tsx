import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import FloatingShapes from "../FloatingShapes";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
    <FloatingShapes />
    <div className="container relative z-10 px-6 py-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary mb-8"
      >
        <Sparkles className="w-4 h-4" />
        Powered by Advanced AI
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6"
      >
        Discover the Future
        <br />
        <span className="text-gradient">of Any Career</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10"
      >
        MentorMind AI analyzes courses and career trends to help you understand
        job market demand, future scope, and skills required for success.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.45 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <Link
          to="/signup"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-primary px-8 py-3.5 font-semibold text-primary-foreground transition-all hover:scale-105 hover:shadow-lg glow-primary"
        >
          Get Started
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/dashboard/courses"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-secondary/50 px-8 py-3.5 font-semibold text-foreground transition-all hover:bg-secondary hover:scale-105"
        >
          Explore Courses
        </Link>
      </motion.div>
    </div>

    {/* Bottom gradient fade */}
    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
  </section>
);

export default HeroSection;
