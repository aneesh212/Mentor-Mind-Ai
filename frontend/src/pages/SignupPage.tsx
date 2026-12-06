import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import FloatingShapes from "@/components/FloatingShapes";
import { signupUser } from "@/services/authService";
import axios from "axios";

const SignupPage = () => {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const strength = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : 3;
  const strengthLabel = ["", "Weak", "Medium", "Strong"];
  const strengthColor = ["", "bg-destructive", "bg-yellow-500", "bg-green-500"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await signupUser({ name, email, password });
      sessionStorage.setItem("signupEmail", result.email || email.trim().toLowerCase());
      navigate("/verify-otp", { state: { email: result.email || email.trim().toLowerCase() } });
    } catch (requestError: unknown) {
      setError(
        axios.isAxiosError(requestError)
          ? requestError.response?.data?.message || "We could not create your account. Please try again."
          : "We could not create your account. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-hero relative px-6">
      <FloatingShapes />
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="glass-panel-strong w-full max-w-md p-8 relative z-10"
      >
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-xl mb-8 justify-center">
          <Brain className="w-6 h-6 text-primary" />
          MentorMind<span className="text-gradient"> AI</span>
        </Link>

        <h2 className="font-display text-2xl font-bold text-center mb-1">Create your account</h2>
        <p className="text-muted-foreground text-sm text-center mb-6">Start your career journey today</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField label="Full Name" type="text" placeholder="John Doe" value={name} onChange={setName} />
          <InputField label="Email Address" type="email" placeholder="you@example.com" value={email} onChange={setEmail} />
          <div>
            <label className="text-sm font-medium mb-1.5 block">Password</label>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                value={password}
                minLength={8}
                required
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground">
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {password && (
              <div className="mt-2 flex items-center gap-2">
                <div className="flex gap-1 flex-1">
                  {[1, 2, 3].map((level) => (
                    <div key={level} className={`h-1 flex-1 rounded-full ${strength >= level ? strengthColor[strength] : "bg-border"} transition-colors`} />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">{strengthLabel[strength]}</span>
              </div>
            )}
          </div>
          <InputField label="Confirm Password" type="password" placeholder="••••••••" value={confirmPassword} onChange={setConfirmPassword} />

          {error && <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-gradient-primary py-3 font-semibold text-primary-foreground transition-all glow-primary mt-2"
          >
            {submitting ? "Sending verification code…" : "Create Account"}
          </motion.button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-primary hover:underline">Log in</Link>
        </p>
      </motion.div>
    </div>
  );
};

const InputField = ({ label, type, placeholder, value, onChange }: { label: string; type: string; placeholder: string; value: string; onChange: (value: string) => void }) => (
  <div>
    <label className="text-sm font-medium mb-1.5 block">{label}</label>
    <input
      type={type}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      required
      placeholder={placeholder}
      className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
    />
  </div>
);

export default SignupPage;
