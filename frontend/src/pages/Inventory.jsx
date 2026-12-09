import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { LuTriangleAlert, LuCircleX, LuCalendarClock, LuSend, LuPackage } from "react-icons/lu";
import Layout from "../components/Layout";
import Table, { StatusBadge } from "../components/Tables";
import Loader from "../components/Loader";
import { API } from "../services/api";

const tabs = [
  { key: "low", label: "Low Stock", icon: LuTriangleAlert },
  { key: "out", label: "Out of Stock", icon: LuCircleX },
  { key: "expiry", label: "Expiry Center", icon: LuCalendarClock },
];

// Product cell: box icon + name + brand, same as the Products page
function ProductCell({ product }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-9 h-9 shrink-0 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
        <LuPackage size={16} />
      </div>
      <div className="leading-tight">
        <p className="font-medium text-slate-700">{product.product_name}</p>
        {product.brand && <p className="text-xs text-slate-400 mt-0.5">{product.brand}</p>}
      </div>
    </div>
  );
}

// Bold stock number with a small unit
function Quantity({ value, unit }) {
  return (
    <span className="whitespace-nowrap">
      <span className="font-semibold text-slate-700">{value}</span>{" "}
      <span className="text-xs text-slate-400">{unit}</span>
    </span>
  );
}

// Small label, like the SKU column
function Chip({ children }) {
  return (
    <span className="inline-block whitespace-nowrap text-xs bg-slate-100 text-slate-500 px-2 py-1 rounded-md">
      {children}
    </span>
  );
}

function EmptyRow({ colSpan, message }) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-4 py-10 text-center text-slate-400 text-sm">
        <LuPackage size={24} className="mx-auto mb-2" />
        {message}
      </td>
    </tr>
  );
}

export default function Inventory() {
  const [tab, setTab] = useState("low");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    const call = tab === "low" ? API.getLowStock() : tab === "out" ? API.getOutOfStock() : API.getExpiryCenter();
    call.then((res) => setRows(res.data.data)).finally(() => setLoading(false));
  };
  useEffect(load, [tab]);

  const handleReorder = async (productId) => {
    try {
      const res = await API.sendReorder(productId);
      toast.success(`Reorder sent — ${res.data.data.requested_quantity} units requested.`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Reorder failed.");
    }
  };

  return (
    <Layout title="Inventory">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                tab === t.key ? "bg-teal-600 text-white shadow-md shadow-teal-600/20" : "glass text-slate-600"
              }`}
            >
              <t.icon size={15} /> {t.label}
            </button>
          ))}
        </div>
        {!loading && (
          <span className="text-sm text-slate-400">
            {rows.length} {rows.length === 1 ? "product" : "products"}
          </span>
        )}
      </div>

      {loading ? <Loader label="Loading" /> : (
        <>
          {tab === "expiry" ? (
            <Table columns={["Product", "Quantity", "Expiry Date", "Estimated Loss", "Status"]}>
              {rows.map((p) => (
                <tr key={p.id} className="hover:bg-white/50 transition">
                  <td className="px-4 py-3"><ProductCell product={p} /></td>
                  <td className="px-4 py-3"><Quantity value={p.quantity} unit={p.unit} /></td>
                  <td className="px-4 py-3"><Chip>{p.expiry_date}</Chip></td>
                  <td className="px-4 py-3 text-red-600 font-semibold whitespace-nowrap">${Number(p.estimated_loss).toFixed(2)}</td>
                  <td className="px-4 py-3"><StatusBadge status={p.expiry_status} /></td>
                </tr>
              ))}
              {rows.length === 0 && <EmptyRow colSpan={5} message="Nothing expiring soon." />}
            </Table>
          ) : (
            <Table columns={["Product", "Supplier", "Current Stock", "Minimum", "Suggested Reorder", "Action"]}>
              {rows.map((p) => (
                <tr key={p.id} className="hover:bg-white/50 transition">
                  <td className="px-4 py-3"><ProductCell product={p} /></td>
                  <td className="px-4 py-3 text-slate-500">{p.supplier_name || "—"}</td>
                  <td className="px-4 py-3"><Quantity value={p.quantity} unit={p.unit} /></td>
                  <td className="px-4 py-3"><Chip>{p.minimum_stock}</Chip></td>
                  <td className="px-4 py-3 font-semibold text-slate-700">
                    {p.suggested_reorder_qty || Math.max(p.minimum_stock * 2 - p.quantity, p.minimum_stock)}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleReorder(p.id)}
                      className="inline-flex items-center gap-1.5 h-8 px-3 whitespace-nowrap text-xs font-medium bg-teal-50 text-teal-600 rounded-lg hover:bg-teal-100 transition"
                    >
                      <LuSend size={13} /> Send Order
                    </button>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && <EmptyRow colSpan={6} message="All good here." />}
            </Table>
          )}
        </>
      )}
    </Layout>
  );
}