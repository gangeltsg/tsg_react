import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { isSupabaseConfigured } from "../lib/supabase";
import loginBg from "../assets/images/login_bg.webp";
import loginLogo from "../assets/images/imagologo.webp";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Where to go after login — back to the page the user was headed to, or /admin.
  const redirectTo = location.state?.from?.pathname ?? "/admin";

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const result = await login(email, password);
      if (result.ok) {
        navigate(redirectTo, { replace: true });
        return;
      }
      setError(result.message);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* ── Left panel ── */}
      <div className="flex flex-col w-full lg:w-[480px] xl:w-[520px] shrink-0 px-10 py-10 bg-white justify-center">
        {/* Logo */}
        <div className="flex justify-center items-center gap-1 mb-16">
          <Link to="/" className="flex items-center justify-center gap-1 leading-none">
            <img src={loginLogo} alt="Imago logo" className="h-24 block mx-auto" />
          </Link>
        </div>

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-1">Hi there!</h1>
          <p className="text-sm text-gray-500 font-medium">
            Sign in to access the admin panel.
          </p>
        </div>

        {/* Login form */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-1.5">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="name@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 border border-red-200 px-4 py-2.5 text-sm text-red-600"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-brand-500 hover:bg-brand-600 disabled:opacity-60 text-white text-sm font-semibold rounded-full transition-colors"
          >
            {submitting ? "Signing in…" : "Log in"}
          </button>
        </form>

        {/* Demo credentials hint — only relevant while Supabase is unconfigured */}
        {!isSupabaseConfigured && (
          <div className="mt-5 rounded-lg bg-gray-50 border border-gray-200 px-4 py-3 text-xs text-gray-500">
            <span className="font-semibold text-gray-600">Demo:</span> admin@tsg.org / admin123
          </div>
        )}

        {/* Divider */}
        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs font-medium text-gray-400 tracking-widest">OR</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Google button */}
        <button
          type="button"
          className="w-full flex items-center justify-center gap-3 py-2.5 border border-gray-300 hover:bg-gray-50 text-sm font-medium text-gray-700 rounded-full transition-colors"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
          Log in with Google
        </button>

        {/* Bottom links */}
        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Don't have an account?{" "}
            <a
              href="#"
              className="font-semibold text-gray-800 underline underline-offset-2 hover:text-brand-500 transition-colors"
            >
              Sign up
            </a>
          </p>
          <a
            href="#"
            className="text-sm font-semibold text-gray-700 underline underline-offset-2 hover:text-brand-500 transition-colors"
          >
            Log in with SSO
          </a>
        </div>
      </div>

      {/* ── Right panel ── */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <img
          src={loginBg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
