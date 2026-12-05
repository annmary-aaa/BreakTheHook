
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  UserPlus,
  LogIn,
} from "lucide-react";

export default function Login({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (isSignup && !name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    // Demo only: no account is created and no credentials are stored.
    onLogin(email.trim());
  };

  return (
    <main className="login-page">
      <motion.div
        className="login-card"
        initial={{ opacity: 0, y: 25, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="login-brand-icon">
          <Shield size={30} />
        </div>

        <div className="login-brand">
          BREAK<span>THE</span>HOOK
        </div>

        <div className="login-kicker">
          AI-POWERED DIGITAL SAFETY COMPANION
        </div>

        <h1>{isSignup ? "Create your account" : "Welcome back."}</h1>

        <p className="login-description">
          {isSignup
            ? "Join BreakTheHook and take a step towards safer digital experiences."
            : "Your digital safety companion is ready when you need it."}
        </p>

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <label className="login-field">
              <span>Full name</span>
              <div className="login-input-wrap">
                <UserPlus size={18} />
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </label>
          )}

          <label className="login-field">
            <span>Email address</span>
            <div className="login-input-wrap">
              <Mail size={18} />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
          </label>

          <label className="login-field">
            <span>Password</span>
            <div className="login-input-wrap">
              <Lock size={18} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={isSignup ? "new-password" : "current-password"}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="login-submit">
            {isSignup ? "Create account" : "Enter BreakTheHook"}
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="login-switch">
          {isSignup ? "Already have an account?" : "New to BreakTheHook?"}
          <button
            type="button"
            onClick={() => {
              setIsSignup(!isSignup);
              setError("");
            }}
          >
            {isSignup ? "Login" : "Sign up"}
          </button>
        </div>

        <div className="login-demo-note">
          <Shield size={15} />
          Demo access: use any valid email and a password of 6+ characters.
        </div>
      </motion.div>

      <p className="login-footer">
        © 2026 BreakTheHook · Pause before you pay. Verify before you trust.
      </p>
    </main>
  );
}
