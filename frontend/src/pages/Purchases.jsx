import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import { LuPlus, LuX, LuPackageCheck, LuBan, LuTrash2, LuClipboardList, LuCircleCheck, LuClock } from "react-icons/lu";
import Layout from "../components/Layout";
import Table, { StatusBadge } from "../components/Tables";
import Loader from "../components/Loader";
import { API } from "../services/api";

const labelClass = "text-xs font-medium text-slate-600 mb-1.5 block";
const fieldClass =
  "bg-white/70 border border-slate-200 outline-none text-sm transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20";

// Payment status label with icon
function PaymentBadge({ status }) {
  const paid = status === "Paid";
  const Icon = paid ? LuCircleCheck : LuClock;
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium px-2.5 py-1 rounded-lg ${
      paid ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"
    }`}>
      <Icon size={13} /> {status || "—"}
    </span>
  );
}

export default function Purchases() {
  const [rows, setRows] = useState([]);
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [supplierId, setSupplierId] = useState("");
  const [items, setItems] = useState([{ product_id: "", quantity: 1, purchase_price: "" }]);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    Promise.all([API.getPurchases(), API.getProducts({}), API.getSuppliers()])
      .then(([p, pr, s]) => {
        setRows(p.data.data);
        setProducts(pr.data.data);
        setSuppliers(s.data.data);
      })
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  const openAdd = () => {
    setSupplierId("");
    setItems([{ product_id: "", quantity: 1, purchase_price: "" }]);
    setModalOpen(true);
  };

  const updateItem = (i, key, val) => {
    setItems((prev) => prev.map((it, idx) => idx === i ? { ...it, [key]: val } : it));
  };
  const addItemRow = () => setItems((prev) => [...prev, { product_id: "", quantity: 1, purchase_price: "" }]);
  const removeItemRow = (i) => setItems((prev) => prev.filter((_, idx) => idx !== i));

  const total = items.reduce((sum, it) => sum + (Number(it.quantity) || 0) * (Number(it.purchase_price) || 0), 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!supplierId) { toast.error("Please select a supplier."); return; }
    const cleanItems = items.filter((it) => it.product_id && it.quantity > 0 && it.purchase_price !== "");
    if (cleanItems.length === 0) { toast.error("Add at least one valid item."); return; }

    setSaving(true);
    try {
      await API.createPurchase({ supplier_id: supplierId, items: cleanItems });
      toast.success("Purchase order created.");
      setModalOpen(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create purchase.");
    } finally {
      setSaving(false);
    }
  };

  const handleReceive = async (id) => {
    if (!confirm("Mark this purchase as received? Stock will be updated.")) return;
    try {
      await API.receivePurchase(id);
      toast.success("Purchase received and stock updated.");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to receive purchase.");
    }
  };

  const handleCancel = async (id) => {
    if (!confirm("Cancel this purchase order?")) return;
    try {
      await API.cancelPurchase(id);
      toast.success("Purchase cancelled.");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to cancel purchase.");
    }
  };

  return (
    <Layout title="Purchases">
      <div className="flex flex-wrap items-center gap-3 mb-5">
        {!loading && (
          <span className="text-sm text-slate-400">
            {rows.length} {rows.length === 1 ? "purchase order" : "purchase orders"}
          </span>
        )}
        <motion.button whileTap={{ scale: 0.97 }} onClick={openAdd}
          className="ml-auto flex items-center gap-2 bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium px-4 py-2.5 rounded-xl shadow-md shadow-teal-700/20 transition">
          <LuPlus size={16} /> Create Purchase
        </motion.button>
      </div>

      {loading ? <Loader label="Loading purchases" /> : (
        <Table columns={["PO Number", "Supplier", "Total", "Payment", "Status", "Date", "Actions"]}>
          {rows.map((p) => (
            <tr key={p.id} className="hover:bg-white/50 transition">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 shrink-0 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                    <LuClipboardList size={16} />
                  </div>
                  <span className="font-medium text-slate-700 whitespace-nowrap">{p.purchase_number}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-slate-700">{p.company_name || p.supplier_name || "—"}</td>
              <td className="px-4 py-3 text-slate-700 font-semibold whitespace-nowrap">${Number(p.total_amount).toFixed(2)}</td>
              <td className="px-4 py-3"><PaymentBadge status={p.payment_status} /></td>
              <td className="px-4 py-3"><StatusBadge status={p.order_status} /></td>
              <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{new Date(p.purchase_date).toLocaleDateString()}</td>
              <td className="px-4 py-3">
                {p.order_status === "Pending" ? (
                  <div className="flex gap-2">
                    <button onClick={() => handleReceive(p.id)}
                      className="inline-flex items-center gap-1 h-8 px-2.5 text-xs font-medium bg-emerald-50 text-emerald-700 rounded-lg hover:bg-emerald-100 transition">
                      <LuPackageCheck size={13} /> Receive
                    </button>
                    <button onClick={() => handleCancel(p.id)} title="Cancel order" aria-label="Cancel order"
                      className="w-8 h-8 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 flex items-center justify-center transition">
                      <LuBan size={14} />
                    </button>
                  </div>
                ) : <span className="text-xs text-slate-400">—</span>}
              </td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={7} className="px-4 py-10 text-center text-slate-400 text-sm">
                <LuClipboardList size={24} className="mx-auto mb-2" />
                No purchase orders yet.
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
              onClick={(e) => e.stopPropagation()} className="glass w-full max-w-2xl rounded-2xl p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                    <LuClipboardList size={18} />
                  </div>
                  <h2 className="text-lg font-semibold text-slate-800">Create Purchase Order</h2>
                </div>
                <button onClick={() => setModalOpen(false)} aria-label="Close"
                  className="w-8 h-8 rounded-lg text-slate-400 hover:bg-slate-100 flex items-center justify-center transition">
                  <LuX size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className={labelClass}>Supplier *</label>
                  <select required value={supplierId} onChange={(e) => setSupplierId(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl ${fieldClass}`}>
                    <option value="">Select supplier</option>
                    {suppliers.map((s) => <option key={s.id} value={s.id}>{s.company_name || s.supplier_name}</option>)}
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Items</label>
                  <div className="flex gap-2 mb-1 text-xs text-slate-400">
                    <span className="flex-1">Product</span>
                    <span className="w-20">Qty</span>
                    <span className="w-24">Cost</span>
                    <span className="w-8" />
                  </div>
                  <div className="space-y-2">
                    {items.map((it, i) => (
                      <div key={i} className="flex gap-2 items-center">
                        <select value={it.product_id} onChange={(e) => updateItem(i, "product_id", e.target.value)}
                          className={`flex-1 min-w-0 px-3 py-2 rounded-lg ${fieldClass}`}>
                          <option value="">Select product</option>
                          {products.map((p) => <option key={p.id} value={p.id}>{p.product_name}</option>)}
                        </select>
                        <input type="number" min="1" placeholder="Qty" value={it.quantity}
                          onChange={(e) => updateItem(i, "quantity", e.target.value)}
                          className={`w-20 px-3 py-2 rounded-lg ${fieldClass}`} />
                        <input type="number" min="0" step="0.01" placeholder="Cost" value={it.purchase_price}
                          onChange={(e) => updateItem(i, "purchase_price", e.target.value)}
                          className={`w-24 px-3 py-2 rounded-lg ${fieldClass}`} />
                        <button type="button" onClick={() => removeItemRow(i)} title="Remove item" aria-label="Remove item"
                          className="w-8 h-8 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 flex items-center justify-center shrink-0 transition">
                          <LuTrash2 size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                  <button type="button" onClick={addItemRow}
                    className="mt-3 w-full flex items-center justify-center gap-1.5 py-2 rounded-lg border border-dashed border-slate-300 text-xs font-medium text-teal-700 hover:text-teal-800 hover:bg-teal-50 transition">
                    <LuPlus size={13} /> Add another item
                  </button>
                </div>

                <div className="flex justify-between items-center bg-white/60 border border-slate-200 rounded-xl px-4 py-3">
                  <span className="text-sm text-slate-500">Order Total</span>
                  <span className="text-lg font-bold text-slate-800">${total.toFixed(2)}</span>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                  <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition">Cancel</button>
                  <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl text-sm font-medium bg-teal-700 hover:bg-teal-800 text-white shadow-md shadow-teal-700/20 disabled:opacity-70 transition">
                    {saving ? "Creating..." : "Create Purchase Order"}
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