import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import { LuPlus, LuPencil, LuTrash2, LuX, LuLayers, LuPackage } from "react-icons/lu";
import Layout from "../components/Layout";
import Loader from "../components/Loader";
import { API } from "../services/api";

const labelClass = "text-xs font-medium text-slate-600 mb-1.5 block";
const inputClass =
  "w-full px-3.5 py-2.5 rounded-xl bg-white/70 border border-slate-200 outline-none text-sm transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ id: null, category_name: "", description: "" });
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    API.getCategories().then((res) => setCategories(res.data.data)).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const openAdd = () => { setForm({ id: null, category_name: "", description: "" }); setModalOpen(true); };
  const openEdit = (c) => { setForm(c); setModalOpen(true); };

  const handleDelete = async (id) => {
    if (!confirm("Delete this category?")) return;
    try {
      await API.deleteCategory(id);
      toast.success("Category deleted.");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (form.id) {
        await API.updateCategory(form);
        toast.success("Category updated.");
      } else {
        await API.addCategory(form);
        toast.success("Category added.");
      }
      setModalOpen(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Save failed.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Layout title="Categories">
      <div className="flex flex-wrap items-center gap-3 mb-5">
        {!loading && (
          <span className="text-sm text-slate-400">
            {categories.length} {categories.length === 1 ? "category" : "categories"}
          </span>
        )}
        <motion.button whileTap={{ scale: 0.97 }} onClick={openAdd}
          className="ml-auto flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium px-4 py-2.5 rounded-xl shadow-md shadow-teal-600/20 transition">
          <LuPlus size={16} /> Add Category
        </motion.button>
      </div>

      {loading ? <Loader label="Loading categories" /> : categories.length === 0 ? (
        <div className="glass rounded-2xl py-12 text-center text-sm text-slate-400">
          <LuLayers size={26} className="mx-auto mb-2" />
          No categories found.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {categories.map((c, i) => (
            <motion.div key={c.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
              className="glass rounded-2xl p-5 flex flex-col outline outline-2 outline-transparent hover:outline-teal-600/30">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-teal-600 text-white shadow-md shadow-teal-600/20 flex items-center justify-center">
                  <LuLayers size={18} />
                </div>
                <h3 className="flex-1 min-w-0 break-words text-sm font-semibold text-slate-800">{c.category_name}</h3>
                <div className="flex gap-1.5 shrink-0">
                  <button onClick={() => openEdit(c)} title="Edit" aria-label="Edit category"
                    className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 hover:bg-teal-100 flex items-center justify-center transition">
                    <LuPencil size={13} />
                  </button>
                  <button onClick={() => handleDelete(c.id)} title="Delete" aria-label="Delete category"
                    className="w-8 h-8 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 flex items-center justify-center transition">
                    <LuTrash2 size={13} />
                  </button>
                </div>
              </div>

              <p className="flex-1 text-xs text-slate-500 mt-3 mb-4 line-clamp-2">{c.description || "No description"}</p>

              <div className="pt-3 border-t border-slate-200">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-teal-50 text-teal-600 px-2.5 py-1 rounded-lg">
                  <LuPackage size={12} /> {c.product_count} {Number(c.product_count) === 1 ? "product" : "products"}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {modalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setModalOpen(false)}>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()} className="glass w-full max-w-md rounded-2xl p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                    <LuLayers size={18} />
                  </div>
                  <h2 className="text-lg font-semibold text-slate-800">{form.id ? "Edit Category" : "Add Category"}</h2>
                </div>
                <button onClick={() => setModalOpen(false)} aria-label="Close"
                  className="w-8 h-8 rounded-lg text-slate-400 hover:bg-slate-100 flex items-center justify-center transition">
                  <LuX size={20} />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className={labelClass}>Category Name *</label>
                  <input required value={form.category_name} onChange={(e) => setForm({ ...form, category_name: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Description</label>
                  <textarea value={form.description || ""} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className={inputClass} />
                </div>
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