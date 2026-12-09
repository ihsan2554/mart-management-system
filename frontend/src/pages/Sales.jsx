import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { LuTrash2, LuEye, LuReceipt, LuBanknote, LuCreditCard, LuGlobe, LuWallet } from "react-icons/lu";
import Layout from "../components/Layout";
import Table from "../components/Tables";
import Loader from "../components/Loader";
import { useAuth } from "../context/AuthContext";
import { API } from "../services/api";

const paymentIcons = { cash: LuBanknote, card: LuCreditCard, online: LuGlobe };

// Payment method label with icon
function PaymentBadge({ method }) {
  const Icon = paymentIcons[String(method || "").toLowerCase()] || LuWallet;
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium bg-slate-100 text-slate-500 px-2.5 py-1 rounded-lg">
      <Icon size={13} /> {method || "—"}
    </span>
  );
}

export default function Sales() {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    API.getSales().then((res) => setRows(res.data.data)).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this sale record?")) return;
    try { await API.deleteSale(id); toast.success("Sale deleted."); load(); }
    catch (err) { toast.error(err.response?.data?.message || "Delete failed."); }
  };

  return (
    <Layout title="Sales">
      {loading ? <Loader label="Loading sales" /> : (
        <>
          <div className="mb-5 text-sm text-slate-400">
            {rows.length} {rows.length === 1 ? "transaction" : "transactions"}
          </div>

          <Table columns={["Invoice #", "Customer", "Employee", "Total", "Payment", "Date", "Actions"]}>
            {rows.map((s) => {
              const date = new Date(s.sale_date);
              return (
                <tr key={s.id} className="hover:bg-white/50 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 shrink-0 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                        <LuReceipt size={16} />
                      </div>
                      <span className="font-medium text-slate-700 whitespace-nowrap">{s.invoice_number}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{s.customer_name || "Walk-in"}</td>
                  <td className="px-4 py-3 text-slate-500">{s.employee_name || "—"}</td>
                  <td className="px-4 py-3 font-semibold text-slate-700 whitespace-nowrap">${Number(s.grand_total).toFixed(2)}</td>
                  <td className="px-4 py-3"><PaymentBadge method={s.payment_method} /></td>
                  <td className="px-4 py-3 whitespace-nowrap leading-tight">
                    <p className="text-slate-700">{date.toLocaleDateString()}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{date.toLocaleTimeString()}</p>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button title="View" aria-label="View sale"
                        className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 hover:bg-teal-100 flex items-center justify-center transition">
                        <LuEye size={14} />
                      </button>
                      {user?.role === "Admin" && (
                        <button onClick={() => handleDelete(s.id)} title="Delete" aria-label="Delete sale"
                          className="w-8 h-8 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 flex items-center justify-center transition">
                          <LuTrash2 size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-slate-400 text-sm">
                  <LuReceipt size={24} className="mx-auto mb-2" />
                  No sales recorded yet.
                </td>
              </tr>
            )}
          </Table>
        </>
      )}
    </Layout>
  );
}