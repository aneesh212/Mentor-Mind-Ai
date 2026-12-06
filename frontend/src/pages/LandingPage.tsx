import { Link } from "react-router-dom";
import { Brain } from "lucide-react";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import CTASection from "@/components/landing/CTASection";

const LandingPage = () => (
  <div className="min-h-screen bg-background">
    {/* Navbar */}
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/60 backdrop-blur-xl">
      <div className="container flex items-center justify-between h-16 px-6">
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-xl">
          <Brain className="w-7 h-7 text-primary" />
          <span>MentorMind<span className="text-gradient"> AI</span></span>
        </Link>
        <div className="flex items-center gap-3">
          <Link to="/login" className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Log in
          </Link>
          <Link to="/signup" className="px-4 py-2 text-sm font-medium rounded-lg bg-gradient-primary text-primary-foreground hover:scale-105 transition-transform">
            Sign up
          </Link>
        </div>
      </div>
    </nav>

    <HeroSection />
    <FeaturesSection />
    <CTASection />

    {/* Footer */}
    <footer className="border-t border-border/40 py-8 px-6">
      <div className="container flex items-center justify-between text-sm text-muted-foreground">
        <span>© 2026 MentorMind AI. All rights reserved.</span>
        <div className="flex gap-4">
          <span className="hover:text-foreground cursor-pointer transition-colors">Privacy</span>
          <span className="hover:text-foreground cursor-pointer transition-colors">Terms</span>
        </div>
      </div>
    </footer>
  </div>
);

export default LandingPage;
