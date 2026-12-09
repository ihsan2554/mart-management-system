import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import {
  LuSearch, LuPlus, LuMinus, LuTrash2, LuShoppingCart, LuPrinter, LuFileDown,
  LuPackage, LuBanknote, LuCreditCard, LuGlobe, LuCircleCheck,
} from "react-icons/lu";
import Layout from "../components/Layout";
import Loader from "../components/Loader";
import { API } from "../services/api";
import { exportInvoicePDF } from "../utils/exportPdf";

const payments = [
  { key: "Cash", icon: LuBanknote },
  { key: "Card", icon: LuCreditCard },
  { key: "Online", icon: LuGlobe },
];
const labelClass = "text-xs font-medium text-slate-600 mb-1 block";
const fieldClass = "w-full px-3 py-2 rounded-lg bg-white/70 border border-slate-200 outline-none text-sm focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20";
const qtyClass = "w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center";
const money = (v) => `$${Number(v).toFixed(2)}`;

export default function POS() {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [customerId, setCustomerId] = useState("");
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [processing, setProcessing] = useState(false);
  const [invoice, setInvoice] = useState(null);

  const search = (q) => {
    API.posSearchProducts(q).then((res) => setProducts(res.data.data)).finally(() => setLoading(false));
  };

  useEffect(() => {
    search("");
    API.getCustomers().then((res) => setCustomers(res.data.data));
  }, []);

  useEffect(() => {
    const t = setTimeout(() => search(query), 300);
    return () => clearTimeout(t);
  }, [query]);

  const addToCart = (p) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === p.id);
      if (existing) {
        if (existing.quantity + 1 > p.quantity) {
          toast.error("Insufficient stock available.");
          return prev;
        }
        return prev.map((c) => c.id === p.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { ...p, quantity: 1 }];
    });
  };

  const changeQty = (id, delta) => {
    setCart((prev) => prev.map((c) => {
      if (c.id !== id) return c;
      const newQty = c.quantity + delta;
      return newQty < 1 ? c : { ...c, quantity: newQty };
    }));
  };

  const removeItem = (id) => setCart((prev) => prev.filter((c) => c.id !== id));
  const clearCart = () => { setCart([]); setDiscount(0); };

  const subtotal = cart.reduce((sum, c) => sum + c.selling_price * c.quantity, 0);
  const grandTotal = Math.max(subtotal - Number(discount || 0), 0);

  const completeSale = async () => {
    if (cart.length === 0) { toast.error("Cart is empty."); return; }
    setProcessing(true);
    try {
      const res = await API.createSale({
        items: cart.map((c) => ({ product_id: c.id, quantity: c.quantity })),
        customer_id: customerId || null,
        discount: Number(discount || 0),
        payment_method: paymentMethod,
      });
      toast.success("Sale completed successfully.");
      setInvoice({ ...res.data.data, items: cart.map((c) => ({ product_name: c.product_name, quantity: c.quantity, price: c.selling_price, total: c.selling_price * c.quantity })) });
      clearCart();
      search(query);
    } catch (err) {
      toast.error(err.response?.data?.message || "Sale failed.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <Layout title="Point of Sale">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left: product search */}
        <div className="lg:col-span-2">
          <div className="relative mb-4">
            <LuSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, SKU, or barcode..."
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/70 border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none text-sm" />
          </div>

          {loading ? <Loader label="Loading products" /> : (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
              {products.map((p) => {
                const inCart = cart.find((c) => c.id === p.id);
                const low = Number(p.quantity) <= 10;
                return (
                  <motion.button key={p.id} whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} onClick={() => addToCart(p)}
                    className="glass rounded-2xl p-3 text-left flex flex-col">
                    <div className="relative w-full h-24 rounded-xl bg-teal-50 mb-3 flex items-center justify-center text-teal-600">
                      <LuPackage size={28} />
                      {inCart && (
                        <span className="absolute top-2 right-2 min-w-6 h-6 px-1.5 rounded-full bg-teal-600 text-white text-xs font-semibold flex items-center justify-center">
                          {inCart.quantity}
                        </span>
                      )}
                    </div>
                    <p className="flex-1 text-xs font-semibold text-slate-700 line-clamp-2 leading-tight">{p.product_name}</p>
                    <span className={`self-start mt-2 text-[10px] font-medium px-2 py-0.5 rounded-full ${low ? "bg-red-50 text-red-600" : "bg-slate-100 text-slate-500"}`}>
                      {p.quantity} left
                    </span>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm font-bold text-teal-600">{money(p.selling_price)}</span>
                      <span className="w-7 h-7 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center"><LuPlus size={14} /></span>
                    </div>
                  </motion.button>
                );
              })}
              {products.length === 0 && (
                <div className="col-span-full text-center text-sm text-slate-400 py-10">
                  <LuSearch size={24} className="mx-auto mb-2" />
                  No matching products.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: cart */}
        <div className="glass rounded-2xl p-5 flex flex-col h-fit lg:sticky lg:top-24">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
            <h3 className="text-sm font-semibold text-slate-700 flex items-center gap-2"><LuShoppingCart size={16} /> Cart</h3>
            <span className="text-xs font-medium bg-teal-50 text-teal-600 px-2.5 py-1 rounded-full">
              {cart.length} {cart.length === 1 ? "item" : "items"}
            </span>
          </div>

          <div className="flex-1 max-h-64 overflow-y-auto space-y-2 mb-4">
            <AnimatePresence>
              {cart.map((c) => (
                <motion.div key={c.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
                  className="bg-white/60 border border-slate-200 rounded-xl p-3">
                  <div className="flex justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-700 truncate">{c.product_name}</p>
                      <p className="text-[11px] text-slate-400">{money(c.selling_price)} each</p>
                    </div>
                    <span className="text-xs font-bold text-slate-700 whitespace-nowrap">{money(c.selling_price * c.quantity)}</span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-2">
                    <button onClick={() => changeQty(c.id, -1)} aria-label="Decrease quantity" className={qtyClass}><LuMinus size={12} /></button>
                    <span className="text-xs font-semibold w-6 text-center">{c.quantity}</span>
                    <button onClick={() => changeQty(c.id, 1)} aria-label="Increase quantity" className={qtyClass}><LuPlus size={12} /></button>
                    <button onClick={() => removeItem(c.id)} aria-label="Remove item"
                      className="ml-auto w-7 h-7 rounded-lg bg-red-50 text-red-500 flex items-center justify-center"><LuTrash2 size={12} /></button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {cart.length === 0 && (
              <div className="text-center text-xs text-slate-400 py-6">
                <LuShoppingCart size={26} className="mx-auto mb-2" />
                Cart is empty.
              </div>
            )}
          </div>

          <div className="space-y-3 border-t border-slate-200 pt-4">
            <div>
              <label className={labelClass}>Customer</label>
              <select value={customerId} onChange={(e) => setCustomerId(e.target.value)} className={fieldClass}>
                <option value="">Walk-in Customer</option>
                {customers.filter(c => c.customer_name !== "Walk-in Customer").map((c) => (
                  <option key={c.id} value={c.id}>{c.customer_name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Discount ($)</label>
              <input type="number" min="0" value={discount} onChange={(e) => setDiscount(e.target.value)} className={fieldClass} />
            </div>

            <div>
              <label className={labelClass}>Payment</label>
              <div className="grid grid-cols-3 gap-2">
                {payments.map(({ key, icon: Icon }) => (
                  <button key={key} type="button" onClick={() => setPaymentMethod(key)} aria-pressed={paymentMethod === key}
                    className={`flex flex-col items-center gap-1 py-2 rounded-xl text-xs font-medium transition ${
                      paymentMethod === key ? "bg-teal-600 text-white" : "bg-slate-100 text-slate-600"
                    }`}>
                    <Icon size={15} /> {key}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-sm space-y-1 bg-white/60 border border-slate-200 rounded-xl p-3">
              <div className="flex justify-between text-slate-500"><span>Subtotal</span><span>{money(subtotal)}</span></div>
              <div className="flex justify-between text-slate-500"><span>Discount</span><span>-{money(discount || 0)}</span></div>
              <div className="flex justify-between font-bold text-slate-800 text-lg pt-2 border-t border-slate-200"><span>Total</span><span>{money(grandTotal)}</span></div>
            </div>
            <p className="text-[10px] text-slate-400">Tax is calculated automatically at checkout using store settings.</p>

            <motion.button whileTap={{ scale: 0.98 }} onClick={completeSale} disabled={processing || cart.length === 0}
              className="w-full flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-medium py-3 rounded-xl shadow-md shadow-teal-600/20 transition disabled:opacity-60">
              <LuCircleCheck size={17} /> {processing ? "Processing..." : "Complete Sale"}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Invoice modal */}
      <AnimatePresence>
        {invoice && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setInvoice(null)}>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()} className="glass w-full max-w-sm rounded-2xl p-6 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-3">
                <LuCircleCheck size={28} />
              </div>
              <h2 className="text-lg font-semibold text-slate-800">Sale Completed</h2>
              <p className="text-sm text-slate-500 mt-1">Invoice: {invoice.invoice_number}</p>
              <div className="text-sm text-left mt-4 space-y-1 bg-white/60 border border-slate-200 rounded-xl p-4">
                <div className="flex justify-between"><span className="text-slate-500">Subtotal</span><span>{money(invoice.subtotal)}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Discount</span><span>-{money(invoice.discount)}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Tax</span><span>{money(invoice.tax)}</span></div>
                <div className="flex justify-between font-bold pt-2 border-t border-slate-200 mt-1"><span>Grand Total</span><span>{money(invoice.grand_total)}</span></div>
              </div>
              <div className="flex gap-3 mt-5">
                <button onClick={() => setInvoice(null)} className="flex-1 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100">Close</button>
                <button onClick={() => exportInvoicePDF(invoice)} className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-white/70 border border-slate-200 text-slate-700 hover:bg-white flex items-center justify-center gap-2">
                  <LuFileDown size={14} /> PDF
                </button>
                <button onClick={() => window.print()} className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-teal-600 hover:bg-teal-700 text-white flex items-center justify-center gap-2">
                  <LuPrinter size={14} /> Print
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}