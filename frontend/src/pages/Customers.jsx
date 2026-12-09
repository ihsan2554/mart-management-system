import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import { LuPlus, LuPencil, LuTrash2, LuX, LuUsers, LuShoppingBag } from "react-icons/lu";
import Layout from "../components/Layout";
import Table from "../components/Tables";
import Loader from "../components/Loader";
import { API } from "../services/api";

const empty = { id: null, customer_name: "", phone: "", email: "", address: "", city: "", notes: "" };

const fields = [["customer_name", "Full Name *", true], ["phone", "Phone"], ["email", "Email"], ["city", "City"]];

// Initials from the first two words, e.g. "Ali Raza" -> "AR"
const getInitials = (name) =>
  String(name || "").trim().split(/\s+/).slice(0, 2).map((word) => word[0]).join("").toUpperCase();

export default function Customers() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    API.getCustomers().then((res) => setRows(res.data.data)).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this customer?")) return;
    try { await API.deleteCustomer(id); toast.success("Customer deleted."); load(); }
    catch (err) { toast.error(err.response?.data?.message || "Delete failed."); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (form.id) { await API.updateCustomer(form); toast.success("Customer updated."); }
      else { await API.addCustomer(form); toast.success("Customer added."); }
      setModalOpen(false); load();
    } catch (err) { toast.error(err.response?.data?.message || "Save failed."); }
    finally { setSaving(false); }
  };

  return (
    <Layout title="Customers">
      <div className="flex flex-wrap items-center gap-3 mb-5">
        {!loading && (
          <span className="text-sm text-slate-400">
            {rows.length} {rows.length === 1 ? "customer" : "customers"}
          </span>
        )}
        <motion.button whileTap={{ scale: 0.97 }} onClick={() => { setForm(empty); setModalOpen(true); }}
          className="ml-auto flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium px-4 py-2.5 rounded-xl shadow-md shadow-teal-600/20 transition">
          <LuPlus size={16} /> Add Customer
        </motion.button>
      </div>

      {loading ? <Loader label="Loading customers" /> : (
        <Table columns={["Name", "Phone", "Email", "Total Purchases", "Total Spending", "Last Purchase", "Actions"]}>
          {rows.map((c) => (
            <tr key={c.id} className="hover:bg-white/50 transition">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 shrink-0 rounded-full bg-teal-50 text-teal-600 text-xs font-semibold flex items-center justify-center">
                    {getInitials(c.customer_name)}
                  </div>
                  <span className="font-medium text-slate-700">{c.customer_name}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{c.phone || "—"}</td>
              <td className="px-4 py-3 text-slate-500">{c.email || "—"}</td>
              <td className="px-4 py-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-slate-100 text-slate-500 px-2.5 py-1 rounded-lg">
                  <LuShoppingBag size={12} /> {c.total_purchases}
                </span>
              </td>
              <td className="px-4 py-3 font-semibold text-slate-700 whitespace-nowrap">${Number(c.total_spending).toFixed(2)}</td>
              <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{c.last_purchase_date ? new Date(c.last_purchase_date).toLocaleDateString() : "—"}</td>
              <td className="px-4 py-3">
                <div className="flex gap-2">
                  <button onClick={() => { setForm(c); setModalOpen(true); }} title="Edit" aria-label="Edit customer"
                    className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 hover:bg-teal-100 flex items-center justify-center transition">
                    <LuPencil size={14} />
                  </button>
                  <button onClick={() => handleDelete(c.id)} title="Delete" aria-label="Delete customer"
                    className="w-8 h-8 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 flex items-center justify-center transition">
                    <LuTrash2 size={14} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={7} className="px-4 py-10 text-center text-slate-400 text-sm">
                <LuUsers size={24} className="mx-auto mb-2" />
                No customers found.
              </td>
            </tr>
          )}
        </Table>
      )}

      <AnimatePresence>
        {modalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setModalOpen(false)}>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()} className="glass w-full max-w-md rounded-2xl p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                    <LuUsers size={18} />
                  </div>
                  <h2 className="text-lg font-semibold text-slate-800">{form.id ? "Edit Customer" : "Add Customer"}</h2>
                </div>
                <button onClick={() => setModalOpen(false)} aria-label="Close"
                  className="w-8 h-8 rounded-lg text-slate-400 hover:bg-slate-100 flex items-center justify-center transition">
                  <LuX size={20} />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                {fields.map(([key, label, req]) => (
                  <div key={key}>
                    <label className="text-xs font-medium text-slate-600 mb-1.5 block">{label}</label>
                    <input required={req} value={form[key] || ""} onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/70 border border-slate-200 outline-none text-sm transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20" />
                  </div>
                ))}
                <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                  <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition">Cancel</button>
                  <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl text-sm font-medium bg-teal-600 hover:bg-teal-700 text-white shadow-md shadow-teal-600/20 disabled:opacity-70 transition">
                    {saving ? "Saving..." : "Save"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}