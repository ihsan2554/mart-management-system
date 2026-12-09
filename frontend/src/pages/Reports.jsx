import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import {
  LuDownload, LuChartBar, LuFileDown, LuReceipt, LuPackage, LuBoxes, LuUsers, LuTruck,
  LuWallet, LuTrendingUp, LuCalculator,
} from "react-icons/lu";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import Layout from "../components/Layout";
import Table, { StatusBadge } from "../components/Tables";
import Loader from "../components/Loader";
import { API } from "../services/api";
import { exportToCSV } from "../utils/exportCsv";
import { exportTablePDF } from "../utils/exportPdf";

const tabs = [
  { key: "sales", label: "Sales", icon: LuReceipt },
  { key: "products", label: "Products", icon: LuPackage },
  { key: "inventory", label: "Inventory", icon: LuBoxes },
  { key: "customers", label: "Customers", icon: LuUsers },
  { key: "suppliers", label: "Suppliers", icon: LuTruck },
];

const money = (v) => `$${Number(v).toFixed(2)}`;
const day = (v) => (v ? new Date(v).toLocaleDateString() : "—");
const main = "px-4 py-3 font-medium text-slate-700";
const sub = "px-4 py-3 text-slate-500";
const strong = "px-4 py-3 font-semibold text-slate-700 whitespace-nowrap";
const row = "hover:bg-white/50 transition";
const exportClass = "flex items-center gap-2 text-sm font-medium bg-white/70 border border-slate-200 px-4 py-2.5 rounded-xl hover:bg-white disabled:opacity-50 transition";
const dateClass = "px-3 py-2 rounded-lg bg-white/70 border border-slate-200 outline-none text-sm focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20";

export default function Reports() {
  const [tab, setTab] = useState("sales");
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [from, setFrom] = useState(new Date(new Date().setDate(1)).toISOString().slice(0, 10));
  const [to, setTo] = useState(new Date().toISOString().slice(0, 10));
  const requestId = useRef(0);

  const load = () => {
    const id = ++requestId.current;
    setLoading(true);
    let call;
    if (tab === "sales") call = API.getSalesReport(from, to);
    else if (tab === "products") call = API.getProductReport();
    else if (tab === "inventory") call = API.getInventoryReport();
    else if (tab === "customers") call = API.getCustomerReport();
    else call = API.getSupplierReport();

    // Ignore the old response if a newer request has already been made
    call.then((res) => id === requestId.current && setData(res.data.data))
      .catch(() => id === requestId.current && toast.error("Failed to load report."))
      .finally(() => id === requestId.current && setLoading(false));
  };

  useEffect(load, [tab]);

  // Clear the old data so the new tab's view does not read it
  const changeTab = (key) => {
    if (key === tab) return;
    setData(null);
    setLoading(true);
    setTab(key);
  };

  const handleExport = () => {
    if (!data) return;
    if (tab === "sales") exportToCSV("sales_report", data.sales);
    else if (tab === "products") exportToCSV("product_report", data.best_selling);
    else if (tab === "inventory") exportToCSV("inventory_report", data.products);
    else exportToCSV(`${tab}_report`, data);
  };

  const handleExportPdf = () => {
    if (!data) return;
    if (tab === "sales") {
      exportTablePDF("Sales Report", ["Invoice #", "Customer", "Employee", "Total", "Payment", "Date"],
        data.sales.map((s) => [s.invoice_number, s.customer_name || "Walk-in", s.employee_name || "—", money(s.grand_total), s.payment_method, new Date(s.sale_date).toLocaleDateString()]));
    } else if (tab === "products") {
      exportTablePDF("Best Selling Products", ["Product", "Units Sold", "Revenue", "Profit"],
        data.best_selling.map((p) => [p.product_name, p.units_sold, money(p.revenue), money(p.profit)]));
    } else if (tab === "inventory") {
      exportTablePDF("Inventory Report", ["Product", "SKU", "Category", "Qty", "Stock Value", "Status"],
        data.products.map((p) => [p.product_name, p.sku, p.category_name || "—", p.quantity, money(p.stock_value), p.status]));
    } else if (tab === "customers") {
      exportTablePDF("Customer Report", ["Customer", "Purchases", "Total Spent", "Last Purchase"],
        data.map((c) => [c.customer_name, c.purchase_count, money(c.total_spent), day(c.last_purchase)]));
    } else {
      exportTablePDF("Supplier Report", ["Supplier", "Total Orders", "Pending Orders", "Total Purchase Amount"],
        data.map((s) => [s.company_name || s.supplier_name, s.total_orders, s.pending_orders, money(s.total_purchase_amount)]));
    }
  };

  return (
    <Layout title="Reports">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex gap-2 flex-wrap">
          {tabs.map((t) => (
            <button key={t.key} onClick={() => changeTab(t.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                tab === t.key ? "bg-teal-700 text-white shadow-md shadow-teal-700/20" : "glass text-slate-600"
              }`}>
              <t.icon size={15} /> {t.label}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={handleExport} disabled={!data} className={exportClass}><LuDownload size={15} /> CSV</button>
          <button onClick={handleExportPdf} disabled={!data} className={exportClass}><LuFileDown size={15} /> PDF</button>
        </div>
      </div>

      {tab === "sales" && (
        <div className="glass rounded-2xl p-4 mb-5 flex flex-wrap items-end gap-3">
          <div>
            <label className="text-xs font-medium text-slate-600 mb-1 block">From</label>
            <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className={dateClass} />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600 mb-1 block">To</label>
            <input type="date" value={to} onChange={(e) => setTo(e.target.value)} className={dateClass} />
          </div>
          <button onClick={load} className="px-5 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium shadow-md shadow-teal-700/20 transition">Apply</button>
        </div>
      )}

      {loading ? <Loader label="Generating report" /> : (
        <>
          {tab === "sales" && data && (
            <>
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-5">
                <SummaryBox icon={LuReceipt} label="Invoices" value={data.summary.invoice_count} />
                <SummaryBox icon={LuWallet} label="Revenue" value={money(data.summary.revenue)} />
                <SummaryBox icon={LuTrendingUp} label="Profit" value={money(data.summary.profit)} />
                <SummaryBox icon={LuCalculator} label="Avg. Invoice" value={money(data.summary.avg_invoice)} />
              </div>
              <Table columns={["Invoice #", "Customer", "Employee", "Total", "Payment", "Date"]}>
                {data.sales.map((s) => (
                  <tr key={s.id} className={row}>
                    <td className={main}>{s.invoice_number}</td>
                    <td className={sub}>{s.customer_name || "Walk-in"}</td>
                    <td className={sub}>{s.employee_name || "—"}</td>
                    <td className={strong}>{money(s.grand_total)}</td>
                    <td className={sub}><Chip>{s.payment_method}</Chip></td>
                    <td className={sub}>{new Date(s.sale_date).toLocaleDateString()}</td>
                  </tr>
                ))}
                {data.sales.length === 0 && <Empty colSpan={6} text="No sales in this range." />}
              </Table>
            </>
          )}

          {tab === "products" && data && (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              <div className="glass rounded-2xl p-5">
                <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2"><LuChartBar size={15} /> Best Selling Products</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={data.best_selling} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 11 }} />
                    <YAxis dataKey="product_name" type="category" width={110} tick={{ fontSize: 11 }} />
                    <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E2E8F0", fontSize: 12 }} />
                    <Bar dataKey="units_sold" fill="#0F766E" radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="glass rounded-2xl p-5 overflow-x-auto">
                <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2"><LuPackage size={15} /> Slow Moving Products</h3>
                <table className="w-full text-sm">
                  <thead><tr className="text-left text-xs text-slate-500 border-b border-slate-200"><th className="py-2">Product</th><th className="py-2">Stock</th><th className="py-2">Sold</th></tr></thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.slow_moving.map((p) => (
                      <tr key={p.id} className={row}>
                        <td className="py-2.5 font-medium text-slate-700">{p.product_name}</td>
                        <td className="py-2.5 text-slate-500">{p.quantity}</td>
                        <td className="py-2.5"><Chip>{p.units_sold}</Chip></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === "inventory" && data && (
            <>
              <div className="mb-5 max-w-sm"><SummaryBox icon={LuWallet} label="Total Stock Value" value={money(data.total_stock_value)} /></div>
              <Table columns={["Product", "SKU", "Category", "Qty", "Stock Value", "Status"]}>
                {data.products.map((p) => (
                  <tr key={p.id} className={row}>
                    <td className={main}>{p.product_name}</td>
                    <td className={sub}><Chip>{p.sku}</Chip></td>
                    <td className={sub}>{p.category_name || "—"}</td>
                    <td className={strong}>{p.quantity}</td>
                    <td className={strong}>{money(p.stock_value)}</td>
                    <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                  </tr>
                ))}
                {data.products.length === 0 && <Empty colSpan={6} text="No data found." />}
              </Table>
            </>
          )}

          {tab === "customers" && data && (
            <Table columns={["Customer", "Purchases", "Total Spent", "Last Purchase"]}>
              {data.map((c) => (
                <tr key={c.id} className={row}>
                  <td className={main}>{c.customer_name}</td>
                  <td className={sub}><Chip>{c.purchase_count}</Chip></td>
                  <td className={strong}>{money(c.total_spent)}</td>
                  <td className={sub}>{day(c.last_purchase)}</td>
                </tr>
              ))}
              {data.length === 0 && <Empty colSpan={4} text="No data found." />}
            </Table>
          )}

          {tab === "suppliers" && data && (
            <Table columns={["Supplier", "Total Orders", "Pending Orders", "Total Purchase Amount"]}>
              {data.map((s) => (
                <tr key={s.id} className={row}>
                  <td className={main}>{s.company_name || s.supplier_name}</td>
                  <td className={sub}>{s.total_orders}</td>
                  <td className={sub}><Chip>{s.pending_orders}</Chip></td>
                  <td className={strong}>{money(s.total_purchase_amount)}</td>
                </tr>
              ))}
              {data.length === 0 && <Empty colSpan={4} text="No data found." />}
            </Table>
          )}
        </>
      )}
    </Layout>
  );
}

function SummaryBox({ icon: Icon, label, value }) {
  return (
    <div className="glass rounded-2xl p-4 flex items-center gap-3">
      <div className="w-11 h-11 shrink-0 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
        <Icon size={18} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-slate-500">{label}</p>
        <p className="text-xl font-bold text-slate-800 break-words">{value}</p>
      </div>
    </div>
  );
}

function Chip({ children }) {
  return <span className="inline-block whitespace-nowrap text-xs font-medium bg-slate-100 text-slate-500 px-2.5 py-1 rounded-lg">{children}</span>;
}

function Empty({ colSpan, text }) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-4 py-10 text-center text-slate-400 text-sm">
        <LuChartBar size={24} className="mx-auto mb-2" />
        {text}
      </td>
    </tr>
  );
}