import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { LuStore, LuMail, LuLock, LuLoaderCircle, LuEye, LuEyeOff } from "react-icons/lu";
import { useAuth } from "../context/AuthContext";

// Kelas input dipakai bersama oleh Email & Password.
// Warna diambil dari variabel tema (index.css), jadi otomatis ikut mode terang/gelap.
// Tiga baris terakhir menetralkan warna biru bawaan Chrome saat autofill.
const inputCls = [
  "w-full rounded-xl border border-[color:var(--border-strong)] bg-[color:var(--surface-2)]",
  "py-3 pl-11 pr-4 text-sm text-ink outline-none transition",
  "placeholder:text-[color:var(--mute)]",
  "focus:border-[color:var(--primary)] focus:ring-4 focus:ring-[color:var(--primary-soft)]",
  "[&:-webkit-autofill]:[-webkit-text-fill-color:var(--ink)]",
  "[&:-webkit-autofill]:[box-shadow:inset_0_0_0_1000px_var(--surface-2)]",
  "[&:-webkit-autofill:focus]:[box-shadow:inset_0_0_0_1000px_var(--surface-2),0_0_0_4px_var(--primary-soft)]",
].join(" ");

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await login(email, password);
      toast.success("Welcome back!");
      navigate(res.data.role === "Admin" ? "/dashboard" : "/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 relative overflow-hidden">
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-teal-400/15 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-amber-400/15 rounded-full blur-3xl" />

      <div className="relative w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass w-full rounded-3xl p-8 sm:p-10"
          style={{ boxShadow: "var(--elev-2)" }}
        >
          {/* Header: logo, judul, subjudul */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-teal-600 flex items-center justify-center ring-8 ring-teal-500/10 shadow-[0_12px_28px_-8px_rgba(15,118,110,0.6),inset_0_1px_0_rgba(255,255,255,0.25)] mb-5">
              <LuStore size={28} className="text-white" />
            </div>
            <h1 className="font-display text-2xl font-bold text-ink">Mart Management System</h1>
            <p className="text-sm text-mute mt-1.5">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="text-sm font-medium text-sub mb-1.5 block">Email</label>
              <div className="relative">
                <LuMail className="absolute left-4 top-1/2 -translate-y-1/2 text-mute pointer-events-none" size={17} />
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputCls}
                  placeholder="you@mart.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="text-sm font-medium text-sub mb-1.5 block">Password</label>
              <div className="relative">
                <LuLock className="absolute left-4 top-1/2 -translate-y-1/2 text-mute pointer-events-none" size={17} />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`${inputCls} pr-12`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-mute hover:text-ink hover:bg-[color:var(--surface-3)] transition"
                >
                  {showPassword ? <LuEyeOff size={17} /> : <LuEye size={17} />}
                </button>
              </div>
            </div>

            <motion.button
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold py-3 mt-1 rounded-xl shadow-[0_10px_24px_-10px_rgba(15,118,110,0.65),inset_0_1px_0_rgba(255,255,255,0.2)] transition flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading && <LuLoaderCircle className="animate-spin" size={16} />}
              {loading ? "Signing in..." : "Sign In"}
            </motion.button>
          </form>
        </motion.div>

        <p className="text-xs text-mute text-center mt-6">
          © {new Date().getFullYear()} Mart Management System
        </p>
      </div>
    </div>
  );
}