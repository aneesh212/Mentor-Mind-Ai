import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { verifyOTP } from "@/services/authService";
import { Brain } from "lucide-react";
import FloatingShapes from "@/components/FloatingShapes";
import axios from "axios";

export default function OTPVerificationPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || sessionStorage.getItem("signupEmail") || "";
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleVerify = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    if (!email) {
      setError("We couldn't find the email address for this signup. Please create your account again.");
      return;
    }

    setSubmitting(true);
    try {
      await verifyOTP(email, otp);
      sessionStorage.removeItem("signupEmail");
      navigate("/login", { state: { message: "Email verified. You can now log in." } });
    } catch (requestError: unknown) {
      setError(
        axios.isAxiosError(requestError)
          ? requestError.response?.data?.message || "We could not verify that code. Please try again."
          : "We could not verify that code. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-hero relative px-6">
      <FloatingShapes />
      <div className="glass-panel-strong w-full max-w-md p-8 relative z-10">
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-xl mb-8 justify-center">
          <Brain className="w-6 h-6 text-primary" />
          MentorMind<span className="text-gradient"> AI</span>
        </Link>
        <h1 className="font-display text-2xl font-bold text-center mb-2">Verify your email</h1>
        <p className="text-muted-foreground text-sm text-center mb-6">
          Enter the 6-digit code we sent to {email || "your email address"}.
        </p>
        <form onSubmit={handleVerify} className="space-y-4">
          <input
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]{6}"
            maxLength={6}
            required
            value={otp}
            onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))}
            placeholder="Enter 6-digit code"
            aria-label="6-digit verification code"
            className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-3 text-center text-lg tracking-[0.4em] text-foreground placeholder:tracking-normal focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          {error && <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
          <button
            type="submit"
            disabled={submitting || otp.length !== 6 || !email}
            className="w-full rounded-lg bg-gradient-primary py-3 font-semibold text-primary-foreground transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Verifying…" : "Verify email"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Wrong email? <Link to="/signup" className="text-primary hover:underline">Start again</Link>
        </p>
      </div>
    </div>
  );
}
