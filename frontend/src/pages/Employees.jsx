import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import { LuPlus, LuTrash2, LuX, LuUsers, LuUser, LuShieldCheck } from "react-icons/lu";
import Layout from "../components/Layout";
import Table, { StatusBadge } from "../components/Tables";
import Loader from "../components/Loader";
import { API } from "../services/api";

const empty = { full_name: "", email: "", password: "", phone: "", address: "", salary: "", joining_date: "", role: "Employee" };

const fields = [
  ["full_name", "Full Name", "text"], ["email", "Login Email", "email"], ["password", "Password", "password"],
  ["phone", "Phone", "text"], ["salary", "Salary", "number"], ["joining_date", "Joining Date", "date"],
];

const labelClass = "text-xs font-medium text-slate-600 mb-1.5 block";
const inputClass =
  "w-full px-3.5 py-2.5 rounded-xl bg-white/70 border border-slate-200 outline-none text-sm transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20";

// Inisial dari dua kata pertama, contoh: "John Cashier" -> "JC"
const getInitials = (name) =>
  String(name || "").trim().split(/\s+/).slice(0, 2).map((word) => word[0]).join("").toUpperCase();

// Label peran dengan ikon
function RoleBadge({ role }) {
  const isAdmin = role === "Admin";
  const Icon = isAdmin ? LuShieldCheck : LuUser;
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg ${
      isAdmin ? "bg-teal-50 text-teal-600" : "bg-slate-100 text-slate-500"
    }`}>
      <Icon size={13} /> {role}
    </span>
  );
}

export default function Employees() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    API.getEmployees().then((res) => setRows(res.data.data)).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this employee? Their login will be removed.")) return;
    try { await API.deleteEmployee(id); toast.success("Employee deleted."); load(); }
    catch (err) { toast.error(err.response?.data?.message || "Delete failed."); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await API.addEmployee(form);
      toast.success("Employee added.");
      setModalOpen(false); load();
    } catch (err) { toast.error(err.response?.data?.message || "Save failed."); }
    finally { setSaving(false); }
  };

  return (
    <Layout title="Employees">
      <div className="flex flex-wrap items-center gap-3 mb-5">
        {!loading && (
          <span className="text-sm text-slate-400">
            {rows.length} {rows.length === 1 ? "employee" : "employees"}
          </span>
        )}
        <motion.button whileTap={{ scale: 0.97 }} onClick={() => { setForm(empty); setModalOpen(true); }}
          className="ml-auto flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium px-4 py-2.5 rounded-xl shadow-md shadow-teal-600/20 transition">
          <LuPlus size={16} /> Add Employee
        </motion.button>
      </div>

      {loading ? <Loader label="Loading employees" /> : (
        <Table columns={["Code", "Name", "Email", "Phone", "Role", "Status", "Actions"]}>
          {rows.map((e) => (
            <tr key={e.id} className="hover:bg-white/50 transition">
              <td className="px-4 py-3">
                <span className="inline-block whitespace-nowrap text-xs bg-slate-100 text-slate-500 px-2 py-1 rounded-md">{e.employee_code}</span>
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 shrink-0 rounded-full bg-teal-50 text-teal-600 text-xs font-semibold flex items-center justify-center">
                    {getInitials(e.full_name)}
                  </div>
                  <span className="font-medium text-slate-700">{e.full_name}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-slate-500">{e.login_email}</td>
              <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{e.phone || "—"}</td>
              <td className="px-4 py-3"><RoleBadge role={e.role} /></td>
              <td className="px-4 py-3"><StatusBadge status={e.status} /></td>
              <td className="px-4 py-3">
                <button onClick={() => handleDelete(e.id)} title="Delete" aria-label="Delete employee"
                  className="w-8 h-8 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 flex items-center justify-center transition">
                  <LuTrash2 size={14} />
                </button>
              </td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={7} className="px-4 py-10 text-center text-slate-400 text-sm">
                <LuUsers size={24} className="mx-auto mb-2" />
                No employees yet.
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
              onClick={(e) => e.stopPropagation()} className="glass w-full max-w-lg rounded-2xl p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                    <LuUsers size={18} />
                  </div>
                  <h2 className="text-lg font-semibold text-slate-800">Add Employee</h2>
                </div>
                <button onClick={() => setModalOpen(false)} aria-label="Close"
                  className="w-8 h-8 rounded-lg text-slate-400 hover:bg-slate-100 flex items-center justify-center transition">
                  <LuX size={20} />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {fields.map(([key, label, type]) => (
                  <div key={key}>
                    <label className={labelClass}>{label} *</label>
                    <input required type={type} value={form[key]} autoComplete={key === "password" ? "new-password" : "off"}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })} className={inputClass} />
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label className={labelClass}>Role</label>
                  <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className={inputClass}>
                    <option>Employee</option><option>Admin</option>
                  </select>
                </div>
                <div className="sm:col-span-2 flex justify-end gap-3 pt-4 border-t border-slate-200">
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