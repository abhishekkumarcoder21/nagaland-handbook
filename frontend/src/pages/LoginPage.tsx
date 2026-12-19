import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Loader2,
  Lock,
  ShieldCheck,
  User,
} from "lucide-react";
import { ApiError, apiFetch, setStoredToken } from "@/lib/api";
import type { UserProfile } from "@/lib/types";

export default function LoginPage() {
  const navigate = useNavigate();
  const [loginTab, setLoginTab] = useState<"DEPARTMENT_USER" | "SUPER_ADMIN">("DEPARTMENT_USER");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await apiFetch<{ access_token: string; user: UserProfile }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ username, password }),
      });
      if (res.user.role !== loginTab) {
        setError(
          loginTab === "DEPARTMENT_USER"
            ? "This account is a Super Administrator. Switch to the Super Admin Login tab."
            : "This account is a Department User. Switch to the Department Login tab."
        );
        setStoredToken(null);
        try {
          await apiFetch("/auth/logout", { method: "POST" });
        } catch {
          // ignore
        }
        setLoading(false);
        return;
      }

      setStoredToken(res.access_token);
      if (res.user.must_reset_password) {
        navigate("/reset-password", { replace: true });
      } else if (res.user.role === "SUPER_ADMIN") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/department", { replace: true });
      }
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("Unable to reach authentication server.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-12 bg-white">
      {/* Left Full-Height Official Branding Showcase */}
      <div className="lg:col-span-6 xl:col-span-7 relative bg-gradient-to-br from-[#0b2e19] via-[#14532d] to-[#166534] text-white p-8 sm:p-12 xl:p-16 flex flex-col justify-between overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 w-96 h-96 rounded-full bg-emerald-400/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -bottom-24 w-96 h-96 rounded-full bg-emerald-300/10 blur-3xl"
        />

        {/* Top Official Identity */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/12 border border-white/20 flex items-center justify-center shadow-inner backdrop-blur-sm">
              <ShieldCheck className="w-6 h-6 text-emerald-100" />
            </div>
            <div>
              <div className="text-xs font-semibold tracking-wider uppercase text-emerald-200">
                Government of Nagaland
              </div>
              <div className="text-xs text-emerald-100/80">
                Directorate of Economics &amp; Statistics
              </div>
            </div>
          </div>

          <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-medium text-emerald-100">
            <span className="w-2 h-2 rounded-full bg-emerald-300" />
            Official Portal • 2026
          </div>
        </div>

        {/* Center Hero & Portal Capabilities */}
        <div className="relative z-10 my-10 lg:my-0 max-w-xl">
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight text-white">
            Nagaland Statistical Handbook 2026
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/85 mt-3 leading-relaxed">
            Unified digital platform for departmental statistical reporting, automated template validation, review approvals, and consolidated handbook compilation.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3">
            <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.07] border border-white/12 backdrop-blur-sm">
              <div className="w-8 h-8 rounded-lg bg-emerald-400/15 border border-emerald-300/20 flex items-center justify-center shrink-0">
                <FileSpreadsheet className="w-4 h-4 text-emerald-200" />
              </div>
              <div>
                <div className="text-xs font-semibold text-white">
                  Chapter-Wise Forms &amp; Spreadsheet Grid
                </div>
                <div className="text-[11px] text-emerald-100/75 mt-0.5">
                  Fill assigned Excel templates via structured forms or copy-paste directly from Excel.
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.07] border border-white/12 backdrop-blur-sm">
              <div className="w-8 h-8 rounded-lg bg-emerald-400/15 border border-emerald-300/20 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4 text-emerald-200" />
              </div>
              <div>
                <div className="text-xs font-semibold text-white">
                  Validation &amp; Multi-Stage Approval Workflow
                </div>
                <div className="text-[11px] text-emerald-100/75 mt-0.5">
                  Automated data checks, draft saving, correction requests, and versioned amendments.
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.07] border border-white/12 backdrop-blur-sm">
              <div className="w-8 h-8 rounded-lg bg-emerald-400/15 border border-emerald-300/20 flex items-center justify-center shrink-0">
                <Lock className="w-4 h-4 text-emerald-200" />
              </div>
              <div>
                <div className="text-xs font-semibold text-white">
                  Role-Isolated Access &amp; Audit Trail
                </div>
                <div className="text-[11px] text-emerald-100/75 mt-0.5">
                  Dedicated departmental credentials with complete activity logging and security controls.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer Note */}
        <div className="relative z-10 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-[11px] text-emerald-100/70">
          <span>Directorate of Economics &amp; Statistics • Kohima, Nagaland</span>
          <span>Departmental Data Collection System</span>
        </div>
      </div>

      {/* Right Full-Height Sign-In Panel */}
      <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center items-center bg-[#f8faf9] lg:bg-white px-6 py-10 sm:px-12 xl:px-16">
        <div className="w-full max-w-md">
          {/* Segmented Role Switcher */}
          <div className="p-1.5 rounded-xl bg-gray-100 border border-gray-200/80 grid grid-cols-2 gap-1 mb-7">
            <button
              type="button"
              onClick={() => {
                setLoginTab("DEPARTMENT_USER");
                setError(null);
              }}
              className={`py-2.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                loginTab === "DEPARTMENT_USER"
                  ? "bg-white text-[#14532d] shadow-sm ring-1 ring-black/5"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <Building2 className="w-4 h-4" />
              Department Login
            </button>
            <button
              type="button"
              onClick={() => {
                setLoginTab("SUPER_ADMIN");
                setError(null);
              }}
              className={`py-2.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                loginTab === "SUPER_ADMIN"
                  ? "bg-white text-[#14532d] shadow-sm ring-1 ring-black/5"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              Super Admin Login
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <h2 className="text-xl font-bold text-gray-900 tracking-tight">
                {loginTab === "DEPARTMENT_USER"
                  ? "Departmental Data Submission Sign In"
                  : "Central Administrator Sign In"}
              </h2>
              <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                {loginTab === "DEPARTMENT_USER"
                  ? "Log in with your department account to fill your form, save drafts, and submit for approval."
                  : "Manage departments, forms, submissions, approvals, and consolidated exports."}
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-800 text-xs px-3.5 py-3 rounded-lg"
              >
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="login-username"
                className="block text-xs font-semibold text-gray-700 mb-1.5"
              >
                {loginTab === "DEPARTMENT_USER" ? "Department Username" : "Administrator Username"}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-username"
                  type="text"
                  required
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={
                    loginTab === "DEPARTMENT_USER"
                      ? "Enter assigned department username"
                      : "Enter superadmin username"
                  }
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm text-gray-900 bg-gray-50/70 border border-gray-300 rounded-lg transition-colors placeholder:text-gray-400 hover:border-gray-400 focus:bg-white focus:outline-none focus:border-[#14532d] focus:ring-2 focus:ring-[#14532d]/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold text-gray-700 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-10 pr-10 py-2.5 text-sm text-gray-900 bg-gray-50/70 border border-gray-300 rounded-lg transition-colors placeholder:text-gray-400 hover:border-gray-400 focus:bg-white focus:outline-none focus:border-[#14532d] focus:ring-2 focus:ring-[#14532d]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-lg bg-[#14532d] hover:bg-[#114626] active:bg-[#0d381e] text-white text-sm font-semibold shadow-sm shadow-green-950/15 transition-all flex items-center justify-center gap-2 disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>
                    {loginTab === "DEPARTMENT_USER"
                      ? "Sign In to Department Form"
                      : "Sign In to Admin Console"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="pt-5 mt-5 border-t border-gray-200/80 flex items-start gap-2.5 text-[11px] text-gray-500 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#166534] shrink-0 mt-0.5" />
              <span>
                Each department can only access its own assigned Excel form and records. All actions are audit-logged.
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
