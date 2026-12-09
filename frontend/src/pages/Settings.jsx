import { useEffect, useId, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import {
  LuStore, LuPhone, LuMail, LuBanknote, LuPercent, LuReceipt, LuMapPin,
  LuLoaderCircle, LuSave,
} from "react-icons/lu";
import Layout from "../components/Layout";
import Loader from "../components/Loader";
import { API } from "../services/api";
import { useTheme } from "../context/ThemeContext";

// Input styles (colors use the theme variables in index.css,
// so they match the dashboard and follow light/dark mode)
const fieldCls = [
  "w-full rounded-xl border border-[color:var(--border-strong)] bg-[color:var(--surface-2)]",
  "py-2.5 pl-10 pr-3.5 text-sm text-ink outline-none transition",
  "placeholder:text-[color:var(--mute)] hover:border-[color:var(--mute)]",
  "focus:border-[color:var(--primary)] focus:ring-4 focus:ring-[color:var(--primary-soft)]",
].join(" ");

export default function Settings() {
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    API.getSettings().then((res) => setForm({ ...res.data.data, theme }));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      // theme is still sent along (follows the currently active theme), as before
      await API.updateSettings({ ...form, theme });
      toast.success("Settings updated.");
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed.");
    } finally {
      setSaving(false);
    }
  };

  if (!form) return <Layout title="Settings"><Loader label="Loading settings" /></Layout>;

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <Layout title="Settings">
      <motion.form
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
        className="w-full grid grid-cols-1 xl:grid-cols-2 gap-5"
      >
        {/* Left: store details */}
        <Section icon={LuStore} title="Store information" description="Basic details about your store.">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Store Name" icon={LuStore} type="text" className="sm:col-span-2"
              value={form.store_name || ""} onChange={set("store_name")} placeholder="e.g. My Mart" />
            <Field label="Phone" icon={LuPhone} type="text"
              value={form.phone || ""} onChange={set("phone")} placeholder="e.g. +1 555 000 0000" />
            <Field label="Email" icon={LuMail} type="email"
              value={form.email || ""} onChange={set("email")} placeholder="e.g. store@example.com" />
            <Field label="Address" icon={LuMapPin} className="sm:col-span-2"
              value={form.address || ""} onChange={set("address")} placeholder="e.g. 123 Main Street, Anytown" />
          </div>
        </Section>

        {/* Right: billing (same height as the left card) */}
        <Section icon={LuReceipt} title="Billing" description="Currency, tax and invoice numbering.">
          <div className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-1 gap-4">
            <Field label="Currency" icon={LuBanknote} type="text"
              value={form.currency || ""} onChange={set("currency")} placeholder="e.g. USD" />
            <Field label="Tax Rate (%)" icon={LuPercent} type="number" step="0.01"
              value={form.tax_rate || ""} onChange={set("tax_rate")} placeholder="e.g. 5.00" />
            <Field label="Invoice Prefix" icon={LuReceipt} type="text"
              value={form.invoice_prefix || ""} onChange={set("invoice_prefix")} placeholder="e.g. INV-" />
          </div>
        </Section>

        {/* Save button, right-aligned with the card edge */}
        <div className="xl:col-span-2 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold bg-teal-600 hover:bg-teal-700 text-white shadow-[0_8px_20px_-8px_rgba(15,118,110,0.65),inset_0_1px_0_rgba(255,255,255,0.2)] transition disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {saving ? <LuLoaderCircle className="animate-spin" size={15} /> : <LuSave size={15} />}
            {saving ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </motion.form>
    </Layout>
  );
}

// Group card: icon + title + short description
function Section({ icon: Icon, title, description, children }) {
  return (
    <section className="glass rounded-2xl p-6 min-w-0 h-full">
      <div className="flex items-center gap-3 mb-5">
        <span className="tone-chip tone-primary w-10 h-10 shrink-0 rounded-xl flex items-center justify-center">
          <Icon size={19} />
        </span>
        <div className="min-w-0">
          <h2 className="font-display text-base font-semibold text-ink leading-tight">{title}</h2>
          <p className="text-xs text-mute mt-0.5">{description}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

// Input field with an icon on the left
function Field({ label, icon: Icon, className = "", ...props }) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="text-xs font-medium text-sub mb-1.5 block">{label}</label>
      <div className="group relative">
        <Icon
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mute pointer-events-none transition-colors group-focus-within:text-[color:var(--primary)]"
          size={16}
        />
        <input id={id} {...props} className={fieldCls} />
      </div>
    </div>
  );
}