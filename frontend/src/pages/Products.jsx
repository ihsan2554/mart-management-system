import { useEffect, useId, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import {
  LuPlus, LuSearch, LuPencil, LuTrash2, LuX, LuBarcode,
  LuPackage, LuChevronDown, LuLoaderCircle,
} from "react-icons/lu";
import Layout from "../components/Layout";
import Table, { StatusBadge } from "../components/Tables";
import Loader from "../components/Loader";
import { API } from "../services/api";
import { printBarcode } from "../utils/barcode";

const emptyForm = {
  id: null, product_name: "", sku: "", barcode: "", category_id: "", supplier_id: "",
  brand: "", cost_price: "", selling_price: "", quantity: "", minimum_stock: 5,
  unit: "pcs", manufacturing_date: "", expiry_date: "", description: "",
};

// ---------------------------------------------------------------------
// Shared styles (all colors use the theme variables in index.css,
// so they automatically match the dashboard and follow light/dark mode)
// ---------------------------------------------------------------------
const fieldBase = [
  "w-full rounded-xl border border-[color:var(--border-strong)] px-3.5 py-2.5 text-sm text-ink outline-none transition",
  "placeholder:text-[color:var(--mute)] hover:border-[color:var(--mute)]",
  "focus:border-[color:var(--primary)] focus:ring-4 focus:ring-[color:var(--primary-soft)]",
].join(" ");
const fieldCls = `${fieldBase} bg-[color:var(--surface-2)]`;
const searchCls = `${fieldBase} bg-[color:var(--surface)] pl-10 pr-10`;

// Small action buttons in the table: colors follow .tone-chip (teal / red)
const actionBtn =
  "w-8 h-8 rounded-lg tone-chip flex items-center justify-center transition hover:[background:color-mix(in_srgb,var(--tone)_24%,transparent)]";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    Promise.all([API.getProducts({ search }), API.getCategories(), API.getSuppliers()])
      .then(([p, c, s]) => {
        setProducts(p.data.data);
        setCategories(c.data.data);
        setSuppliers(s.data.data);
      })
      .catch(() => toast.error("Failed to load products."))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);
  useEffect(() => {
    const t = setTimeout(load, 350);
    return () => clearTimeout(t);
  }, [search]);

  const openAdd = () => { setForm(emptyForm); setImageFile(null); setModalOpen(true); };
  const openEdit = (p) => {
    setForm({
      ...p,
      category_id: p.category_id || "",
      supplier_id: p.supplier_id || "",
      manufacturing_date: p.manufacturing_date || "",
      expiry_date: p.expiry_date || "",
    });
    setImageFile(null);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) return;
    try {
      await API.deleteProduct(id);
      toast.success("Product deleted.");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => {
      if (k !== "id" && v !== null) fd.append(k, v);
    });
    if (imageFile) fd.append("image", imageFile);

    try {
      if (form.id) {
        fd.append("id", form.id);
        await API.updateProduct(fd);
        toast.success("Product updated.");
      } else {
        await API.addProduct(fd);
        toast.success("Product added.");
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
    <Layout title="Products">
      {/* ===== Toolbar: search + add button ===== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="group relative w-full sm:w-80">
            <LuSearch
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mute pointer-events-none transition-colors group-focus-within:text-[color:var(--primary)]"
              size={16}
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, SKU, barcode..."
              aria-label="Search products"
              className={searchCls}
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg flex items-center justify-center text-mute hover:text-ink hover:bg-[color:var(--surface-3)] transition"
              >
                <LuX size={15} />
              </button>
            )}
          </div>
          {!loading && (
            <span className="hidden md:inline whitespace-nowrap text-sm text-mute tabular-nums">
              {products.length} {products.length === 1 ? "product" : "products"}
            </span>
          )}
        </div>

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={openAdd}
          className="flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-[0_8px_20px_-8px_rgba(15,118,110,0.65),inset_0_1px_0_rgba(255,255,255,0.2)] transition"
        >
          <LuPlus size={16} /> Add Product
        </motion.button>
      </div>

      {/* ===== Products table ===== */}
      {loading ? (
        <Loader label="Loading products" />
      ) : (
        <Table columns={["Product", "SKU", "Category", "Price", "Qty", "Status", "Actions"]}>
          {products.map((p) => (
            <tr key={p.id} className="hover:bg-[color:var(--row-hover)] transition-colors">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3 max-w-[18rem]">
                  <span className="tone-chip tone-primary w-9 h-9 shrink-0 rounded-xl flex items-center justify-center">
                    <LuPackage size={17} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium text-ink truncate" title={p.product_name}>{p.product_name}</p>
                    {p.brand && <p className="text-xs text-mute truncate">{p.brand}</p>}
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">
                <span className="inline-block rounded-md bg-[color:var(--surface-3)] px-2 py-0.5 text-xs text-sub tabular-nums">
                  {p.sku}
                </span>
              </td>
              <td className="px-4 py-3 text-sub">{p.category_name || "—"}</td>
              <td className="px-4 py-3 font-semibold text-ink tabular-nums">
                ${Number(p.selling_price).toFixed(2)}
              </td>
              <td className="px-4 py-3 whitespace-nowrap">
                <span className="font-medium text-ink tabular-nums">{p.quantity}</span>{" "}
                <span className="text-xs text-mute">{p.unit}</span>
              </td>
              <td className="px-4 py-3"><StatusBadge status={p.stock_status} /></td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => printBarcode(p)}
                    className={`${actionBtn} tone-primary`}
                    title="Print barcode"
                    aria-label={`Print barcode for ${p.product_name}`}
                  >
                    <LuBarcode size={14} />
                  </button>
                  <button
                    onClick={() => openEdit(p)}
                    className={`${actionBtn} tone-primary`}
                    title="Edit product"
                    aria-label={`Edit ${p.product_name}`}
                  >
                    <LuPencil size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className={`${actionBtn} tone-danger`}
                    title="Delete product"
                    aria-label={`Delete ${p.product_name}`}
                  >
                    <LuTrash2 size={14} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {products.length === 0 && (
            <tr>
              <td colSpan={7} className="px-4 py-14">
                <div className="flex flex-col items-center gap-3 text-mute text-sm">
                  <span className="tone-chip tone-primary w-12 h-12 rounded-2xl flex items-center justify-center">
                    <LuPackage size={22} />
                  </span>
                  No products found.
                </div>
              </td>
            </tr>
          )}
        </Table>
      )}

      {/* ===== Add / edit product modal ===== */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={form.id ? "Edit Product" : "Add Product"}
              className="glass w-full max-w-2xl rounded-3xl max-h-[90vh] flex flex-col overflow-hidden"
              style={{ boxShadow: "var(--elev-2)" }}
            >
              {/* Header */}
              <div className="shrink-0 flex items-center justify-between gap-3 px-6 py-4 border-b border-[color:var(--border)]">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="tone-chip tone-primary w-10 h-10 shrink-0 rounded-xl flex items-center justify-center">
                    <LuPackage size={20} />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-display text-lg font-semibold text-ink leading-tight">
                      {form.id ? "Edit Product" : "Add Product"}
                    </h2>
                    <p className="text-xs text-mute mt-0.5">
                      {form.id ? "Update the product details below." : "Fill in the product details below."}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close"
                  className="icon-btn shrink-0"
                >
                  <LuX size={18} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col min-h-0 flex-1">
                {/* Form body (scrollable) */}
                <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
                  <Section title="Basic information">
                    <Field label="Product Name" required value={form.product_name} onChange={(v) => setForm({ ...form, product_name: v })} />
                    <Field label="SKU" required value={form.sku} onChange={(v) => setForm({ ...form, sku: v })} />
                    <Field label="Barcode" required value={form.barcode} onChange={(v) => setForm({ ...form, barcode: v })} />
                    <Field label="Brand" value={form.brand} onChange={(v) => setForm({ ...form, brand: v })} />

                    <SelectField label="Category" value={form.category_id} onChange={(v) => setForm({ ...form, category_id: v })}
                      options={categories.map((c) => ({ value: c.id, label: c.category_name }))} />
                    <SelectField label="Supplier" value={form.supplier_id} onChange={(v) => setForm({ ...form, supplier_id: v })}
                      options={suppliers.map((s) => ({ value: s.id, label: s.supplier_name }))} />
                  </Section>

                  <Section title="Pricing">
                    <Field label="Cost Price" type="number" step="0.01" required value={form.cost_price} onChange={(v) => setForm({ ...form, cost_price: v })} />
                    <Field label="Selling Price" type="number" step="0.01" required value={form.selling_price} onChange={(v) => setForm({ ...form, selling_price: v })} />
                  </Section>

                  <Section title="Stock" cols="sm:grid-cols-3">
                    <Field label="Quantity" type="number" required value={form.quantity} onChange={(v) => setForm({ ...form, quantity: v })} />
                    <Field label="Minimum Stock" type="number" value={form.minimum_stock} onChange={(v) => setForm({ ...form, minimum_stock: v })} />
                    <Field label="Unit" value={form.unit} onChange={(v) => setForm({ ...form, unit: v })} />
                  </Section>

                  <Section title="Dates">
                    <Field label="Manufacturing Date" type="date" value={form.manufacturing_date} onChange={(v) => setForm({ ...form, manufacturing_date: v })} />
                    <Field label="Expiry Date" type="date" value={form.expiry_date} onChange={(v) => setForm({ ...form, expiry_date: v })} />
                  </Section>

                  <Section title="Image and description" cols="sm:grid-cols-1">
                    <div>
                      <label htmlFor="product-image" className="text-xs font-medium text-sub mb-1.5 block">Product Image</label>
                      <div className="rounded-xl border border-dashed border-[color:var(--border-strong)] bg-[color:var(--surface-2)] p-3">
                        <input
                          id="product-image"
                          type="file"
                          accept="image/*"
                          onChange={(e) => setImageFile(e.target.files[0])}
                          className="w-full text-sm text-sub file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-teal-50 file:text-teal-600 file:text-xs file:font-medium hover:file:bg-teal-100 file:cursor-pointer file:transition"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="product-description" className="text-xs font-medium text-sub mb-1.5 block">Description</label>
                      <textarea
                        id="product-description"
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                        rows={3}
                        className={`${fieldCls} resize-y`}
                      />
                    </div>
                  </Section>
                </div>

                {/* Action buttons (always visible at the bottom of the modal) */}
                <div className="shrink-0 flex justify-end gap-3 px-6 py-4 border-t border-[color:var(--border)] bg-[color:var(--surface-2)]">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium text-sub hover:bg-[color:var(--surface-3)] hover:text-ink transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-teal-600 hover:bg-teal-700 text-white shadow-[0_8px_20px_-8px_rgba(15,118,110,0.65),inset_0_1px_0_rgba(255,255,255,0.2)] transition disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {saving && <LuLoaderCircle className="animate-spin" size={15} />}
                    {saving ? "Saving..." : "Save Product"}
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

// Group of fields inside the form (title + divider line)
function Section({ title, cols = "sm:grid-cols-2", children }) {
  return (
    <section>
      <h3 className="flex items-center gap-3 text-xs font-semibold text-mute mb-3">
        {title}
        <span className="h-px flex-1 bg-[color:var(--border)]" />
      </h3>
      <div className={`grid grid-cols-1 gap-4 ${cols}`}>{children}</div>
    </section>
  );
}

function Field({ label, required, ...props }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-xs font-medium text-sub mb-1.5 block">{label}{required && " *"}</label>
      <input
        {...props}
        id={id}
        required={required}
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        className={fieldCls}
      />
    </div>
  );
}

function SelectField({ label, value, onChange, options }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-xs font-medium text-sub mb-1.5 block">{label}</label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${fieldCls} appearance-none pr-10`}
        >
          <option value="">Select {label}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <LuChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-mute pointer-events-none" size={16} />
      </div>
    </div>
  );
}