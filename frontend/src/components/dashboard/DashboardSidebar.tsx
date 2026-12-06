import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Brain, LayoutDashboard, Compass, BarChart3, Map, Briefcase, MessageCircle, Settings, LogOut } from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: Compass, label: "Career Discovery", path: "/dashboard/career" },
  { icon: BarChart3, label: "Course Analysis", path: "/dashboard/courses" },
  { icon: Briefcase, label: "Jobs", path: "/dashboard/jobs" },
  { icon: Map, label: "Roadmap Generator", path: "/dashboard/roadmap" },
  { icon: MessageCircle, label: "Ask Sofia", path: "/dashboard/sofia" },
  { icon: Settings, label: "Settings", path: "/dashboard/settings" },
];

const DashboardSidebar = () => {
  const { pathname } = useLocation();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 border-r border-sidebar-border bg-sidebar flex flex-col z-40">
      <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg px-6 h-16 border-b border-sidebar-border">
        <Brain className="w-6 h-6 text-primary" />
        MentorMind<span className="text-gradient"> AI</span>
      </Link>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const active = pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "text-sidebar-primary-foreground bg-sidebar-accent"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
              }`}
            >
              {active && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-lg bg-sidebar-accent border border-sidebar-border"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                />
              )}
              <item.icon className="w-5 h-5 relative z-10" />
              <span className="relative z-10">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="px-3 pb-4">
        <Link
          to="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/50 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Log Out
        </Link>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
