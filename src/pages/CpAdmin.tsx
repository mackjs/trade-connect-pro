import { useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Shield, Eye, EyeOff, AlertTriangle } from "lucide-react";
import { z } from "zod";

const MAX_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 5 * 60 * 1000; // 5 minutes
const RATE_LIMIT_MS = 2000; // 2s between attempts

const loginSchema = z.object({
  email: z.string().trim().email("Invalid email address").max(255),
  password: z.string().min(1, "Password is required").max(128),
});

const CpAdmin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lockoutEnd, setLockoutEnd] = useState<number | null>(null);

  const failedAttempts = useRef(0);
  const lastAttemptTime = useRef(0);

  const navigate = useNavigate();
  const { toast } = useToast();

  const getRemainingLockout = useCallback(() => {
    if (!lockoutEnd) return 0;
    return Math.max(0, Math.ceil((lockoutEnd - Date.now()) / 1000));
  }, [lockoutEnd]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Check lockout
    if (lockoutEnd && Date.now() < lockoutEnd) {
      const remaining = getRemainingLockout();
      setError(`Account locked. Try again in ${remaining} seconds.`);
      return;
    } else if (lockoutEnd && Date.now() >= lockoutEnd) {
      setLockoutEnd(null);
      failedAttempts.current = 0;
    }

    // Rate limiting
    const now = Date.now();
    if (now - lastAttemptTime.current < RATE_LIMIT_MS) {
      setError("Too many requests. Please wait a moment.");
      return;
    }
    lastAttemptTime.current = now;

    // Input validation
    const validation = loginSchema.safeParse({ email, password });
    if (!validation.success) {
      setError(validation.error.errors[0].message);
      return;
    }

    setLoading(true);

    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email: validation.data.email,
      password: validation.data.password,
    });

    if (authError) {
      failedAttempts.current += 1;

      if (failedAttempts.current >= MAX_ATTEMPTS) {
        const lockEnd = Date.now() + LOCKOUT_DURATION_MS;
        setLockoutEnd(lockEnd);
        setError(`Too many failed attempts. Account locked for 5 minutes.`);
      } else {
        const remaining = MAX_ATTEMPTS - failedAttempts.current;
        // Generic error message to prevent user enumeration
        setError(`Invalid credentials. ${remaining} attempt${remaining !== 1 ? "s" : ""} remaining.`);
      }

      setLoading(false);
      return;
    }

    // Check if user has admin role
    const { data: isAdmin, error: roleError } = await supabase.rpc("has_role", {
      _user_id: data.user.id,
      _role: "admin",
    });

    if (roleError || !isAdmin) {
      await supabase.auth.signOut();
      failedAttempts.current += 1;

      if (failedAttempts.current >= MAX_ATTEMPTS) {
        const lockEnd = Date.now() + LOCKOUT_DURATION_MS;
        setLockoutEnd(lockEnd);
        setError("Too many failed attempts. Account locked for 5 minutes.");
      } else {
        // Same generic message to avoid role enumeration
        setError("Access denied. You do not have admin privileges.");
      }

      setLoading(false);
      return;
    }

    // Success - reset attempts
    failedAttempts.current = 0;
    setLockoutEnd(null);
    toast({ title: "Welcome, Admin", description: "You have been logged in." });
    navigate("/admin");
    setLoading(false);
  };

  const isLockedOut = lockoutEnd !== null && Date.now() < lockoutEnd;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-card border border-border rounded-2xl shadow-card p-8">
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-4">
              <Shield className="w-7 h-7 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Admin Login</h1>
            <p className="text-sm text-muted-foreground mt-1">Authorized personnel only</p>
          </div>

          {error && (
            <div className="flex items-start gap-2 bg-destructive/10 border border-destructive/30 text-destructive rounded-lg p-3 mb-4 text-sm">
              <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4" noValidate>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                maxLength={255}
                autoComplete="email"
                disabled={isLockedOut}
                className="w-full px-4 py-2.5 bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm disabled:opacity-50"
                placeholder="admin@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  maxLength={128}
                  autoComplete="current-password"
                  disabled={isLockedOut}
                  className="w-full px-4 py-2.5 bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm pr-10 disabled:opacity-50"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading || isLockedOut}
              className="w-full bg-gradient-primary text-primary-foreground font-semibold py-2.5 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 text-sm"
            >
              {loading ? "Signing in..." : isLockedOut ? `Locked (${getRemainingLockout()}s)` : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CpAdmin;
