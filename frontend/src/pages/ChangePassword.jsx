import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { LuLock } from "react-icons/lu";
import Layout from "../components/Layout";
import { API } from "../services/api";

export default function ChangePassword() {
  const [form, setForm] = useState({ current_password: "", new_password: "", confirm_password: "" });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.new_password !== form.confirm_password) {
      toast.error("New password and confirmation do not match.");
      return;
    }
    setSaving(true);
    try {
      await API.changePassword(form);
      toast.success("Password changed successfully.");
      setForm({ current_password: "", new_password: "", confirm_password: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to change password.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Layout title="Change Password">
      <motion.form
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
        className="glass rounded-2xl p-6 max-w-md space-y-4"
      >
        <div className="flex items-center gap-2 mb-2">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
            <LuLock size={17} />
          </div>
          <p className="text-sm text-slate-500">Choose a strong password you don't use elsewhere.</p>
        </div>

        {[
          ["current_password", "Current Password"],
          ["new_password", "New Password"],
          ["confirm_password", "Confirm New Password"],
        ].map(([key, label]) => (
          <div key={key}>
            <label className="text-xs font-medium text-slate-600 mb-1.5 block">{label} *</label>
            <input
              required
              type="password"
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/70 border border-slate-200 focus:border-teal-600 outline-none text-sm"
            />
          </div>
        ))}

        <button type="submit" disabled={saving} className="w-full bg-teal-700 hover:bg-teal-800 text-white font-medium py-2.5 rounded-xl transition disabled:opacity-70">
          {saving ? "Updating..." : "Update Password"}
        </button>
      </motion.form>
    </Layout>
  );
}
