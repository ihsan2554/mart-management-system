import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  PiPackageDuotone, PiStackDuotone, PiUsersThreeDuotone, PiTruckDuotone, PiUserGearDuotone,
  PiTrendUpDuotone, PiWarningDuotone, PiXCircleDuotone, PiCalendarXDuotone,
  PiCalendarBlankDuotone, PiChartBarDuotone, PiWalletDuotone, PiChartLineUpDuotone,
  PiCashRegisterBold, PiCaretRightBold,
} from "react-icons/pi";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell,
} from "recharts";
import Layout from "../components/Layout";
import Loader from "../components/Loader";
import { API } from "../services/api";

// Donut colors are taken from the CSS variables (--chart-1 .. --chart-10) in index.css,
// so they automatically switch between light/dark to follow the theme.
const PIE_COLORS = Array.from({ length: 10 }, (_, i) => `var(--chart-${i + 1})`);
const AXIS = { fontSize: 11, fill: "var(--mute)" };
const TOOLTIP = {
  borderRadius: 12,
  border: "1px solid var(--border-strong)",
  background: "var(--surface)",
  fontSize: 12,
  color: "var(--ink)",
  boxShadow: "var(--elev-2)",
};
const TOOLTIP_LABEL = { color: "var(--sub)", fontWeight: 600 };
const TOOLTIP_ITEM = { color: "var(--ink)" };
const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

const statusColor = (key) => {
  if (/out/i.test(key)) return "#DC2626";
  if (/low/i.test(key)) return "#D97706";
  if (/expir/i.test(key)) return "#E11D48";
  return "#16A34A";
};

function Panel({ title, hint, className = "", children }) {
  return (
    <section className={`glass rounded-2xl p-5 min-w-0 ${className}`}>
      <div className="flex items-baseline justify-between gap-3 mb-4">
        <h3 className="text-sm font-semibold text-ink">{title}</h3>
        {hint && <span className="text-xs text-mute tabular-nums">{hint}</span>}
      </div>
      {children}
    </section>
  );
}

function Empty({ children = "No data yet" }) {
  return (
    <div className="empty-state min-h-[260px] flex flex-col items-center justify-center gap-3 rounded-xl text-sm">
      <PiChartLineUpDuotone size={30} />
      {children}
    </div>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [charts, setCharts] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([API.getStats(), API.getCharts()])
      .then(([s, c]) => {
        setStats(s.data.data);
        setCharts(c.data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <Layout title="Dashboard">
        <Loader label="Loading dashboard" />
      </Layout>
    );
  }

  const money = (v) => {
    const n = Number(v || 0);
    return `$${n.toLocaleString("en-US", {
      minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
      maximumFractionDigits: 2,
    })}`;
  };
  const toNumber = (list, key) => (list || []).map((item) => ({ ...item, [key]: Number(item[key]) }));

  const sales = toNumber(charts.sales_last_7_days, "total");
  const categories = toNumber(charts.category_distribution, "product_count");
  const topProducts = toNumber(charts.top_products, "total_sold");
  const maxSold = Math.max(1, ...topProducts.map((p) => p.total_sold));
  const categoryTotal = categories.reduce((sum, c) => sum + c.product_count, 0);
  const salesTotal = sales.reduce((sum, d) => sum + d.total, 0);
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  const finance = [
    { label: "Monthly Sales", value: money(stats.monthly_sales), icon: PiChartBarDuotone },
    { label: "Total Profit", value: money(stats.total_profit), icon: PiTrendUpDuotone },
    { label: "Stock Value", value: money(stats.stock_value), icon: PiWalletDuotone },
  ];
  const master = [
    { label: "Total Products", value: stats.total_products, icon: PiPackageDuotone, color: "var(--primary)" },
    { label: "Total Categories", value: stats.total_categories, icon: PiStackDuotone, color: "var(--primary)" },
    { label: "Total Customers", value: stats.total_customers, icon: PiUsersThreeDuotone, color: "var(--primary)" },
    { label: "Total Suppliers", value: stats.total_suppliers, icon: PiTruckDuotone, color: "var(--primary)" },
    { label: "Total Employees", value: stats.total_employees, icon: PiUserGearDuotone, color: "var(--primary)" },
  ];
  const alerts = [
    { label: "Low Stock Items", value: stats.low_stock_count, icon: PiWarningDuotone, color: "#D97706" },
    { label: "Out Of Stock", value: stats.out_of_stock_count, icon: PiXCircleDuotone, color: "#DC2626" },
    { label: "Expiring Soon", value: stats.expiring_count, icon: PiCalendarXDuotone, color: "#E11D48" },
  ];

  return (
    <Layout title="Dashboard">
      {/* Sales summary */}
      <section className="hero-card rounded-3xl p-6 sm:p-7 mb-5 text-white">
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 items-center">
          <div className="xl:col-span-2">
            <p className="inline-flex items-center gap-2 text-xs font-medium text-teal-50/90 bg-white/10 border border-white/10 rounded-full px-3 py-1">
              <PiCalendarBlankDuotone size={14} /> {today}
            </p>
            <p className="text-sm text-teal-100/90 mt-5">Today's Sales</p>
            <p className="font-display text-4xl sm:text-5xl font-bold mt-1 tabular-nums">{money(stats.today_sales)}</p>
            <Link
              to="/pos"
              className="inline-flex items-center gap-2 mt-6 rounded-xl bg-white text-teal-900 text-sm font-semibold px-4 py-2.5 shadow-lg shadow-black/20 hover:bg-teal-50 transition-colors"
            >
              <PiCashRegisterBold size={17} /> Open POS
            </Link>
          </div>
          <div className="xl:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {finance.map(({ label, value, icon: Icon }) => (
              <div key={label} className="hero-stat rounded-2xl p-4 min-w-0">
                <span className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-teal-200">
                  <Icon size={20} />
                </span>
                <p className="text-xs text-teal-100/80 mt-4">{label}</p>
                <p className="font-display text-xl font-semibold mt-1 tabular-nums break-words">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Master data */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 mb-5">
        {master.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="glass rounded-2xl p-4" style={{ "--tone": color }}>
            <span className="tone-chip w-10 h-10 rounded-xl flex items-center justify-center">
              <Icon size={21} />
            </span>
            <p className="font-display text-2xl font-bold text-ink tabular-nums mt-3">{value}</p>
            <p className="text-xs text-mute mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Sales chart + stock alerts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-5">
        <Panel title="Sales — Last 7 Days" hint={sales.length ? `Total ${money(salesTotal)}` : undefined} className="xl:col-span-2">
          {sales.length === 0 ? (
            <Empty>
              No sales in this period
              <Link to="/pos" className="font-semibold text-[color:var(--primary)] hover:underline">Make a sale in POS</Link>
            </Empty>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={sales} margin={{ top: 6, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.32} />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--chart-grid)" vertical={false} />
                <XAxis dataKey="day" tick={AXIS} axisLine={false} tickLine={false} />
                <YAxis tick={AXIS} axisLine={false} tickLine={false} width={44} tickFormatter={(v) => compact.format(v)} />
                <Tooltip
                  contentStyle={TOOLTIP}
                  labelStyle={TOOLTIP_LABEL}
                  itemStyle={TOOLTIP_ITEM}
                  cursor={{ stroke: "var(--primary)", strokeDasharray: "4 4", strokeOpacity: 0.5 }}
                  formatter={(v) => [money(v), "Sales"]}
                />
                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="var(--primary)"
                  strokeWidth={3}
                  fill="url(#salesGrad)"
                  activeDot={{ r: 5, fill: "var(--primary)", stroke: "var(--surface)", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </Panel>

        <Panel title="Needs Attention" className="flex flex-col">
          <div className="flex-1 flex flex-col gap-3">
            {alerts.map(({ label, value, icon: Icon, color }) => (
              <Link
                key={label}
                to="/inventory"
                className="row-link flex-1 flex items-center gap-3 rounded-xl p-3.5"
                style={{ "--tone": color }}
              >
                <span className="tone-chip w-10 h-10 rounded-xl flex items-center justify-center">
                  <Icon size={20} />
                </span>
                <span className="flex-1 text-sm text-sub">{label}</span>
                <span className="tone-text font-display text-xl font-bold tabular-nums">{value}</span>
                <PiCaretRightBold size={14} className="text-mute" />
              </Link>
            ))}
          </div>
        </Panel>
      </div>

      {/* Top-selling products + categories */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-5">
        <Panel title="Top Selling Products" className="xl:col-span-2">
          {topProducts.length === 0 ? <Empty /> : (
            <ol className="space-y-4">
              {topProducts.map((p, i) => (
                <li key={p.product_name} className="flex items-center gap-3">
                  <span className={`rank ${i === 0 ? "rank-top" : ""}`}>{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-3 text-sm mb-1.5">
                      <span className="text-ink font-medium truncate" title={p.product_name}>{p.product_name}</span>
                      <span className="text-xs font-semibold text-sub tabular-nums shrink-0">{p.total_sold} sold</span>
                    </div>
                    <div className="progress-track h-2 rounded-full overflow-hidden">
                      <motion.div
                        className="progress-bar h-full rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${(p.total_sold / maxSold) * 100}%` }}
                        transition={{ duration: 0.7, delay: 0.1 + i * 0.06, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </Panel>

        <Panel title="Category Distribution">
          {categories.length === 0 ? <Empty /> : (
            <>
              <div className="relative">
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <p className="font-display text-2xl font-bold text-ink">{categoryTotal}</p>
                  <p className="text-xs text-mute">products</p>
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={categories} dataKey="product_count" nameKey="category_name" innerRadius={64} outerRadius={88} paddingAngle={3} cornerRadius={5} stroke="none">
                      {categories.map((_, i) => (
                        <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={TOOLTIP} labelStyle={TOOLTIP_LABEL} itemStyle={TOOLTIP_ITEM} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <ul className="mt-4 space-y-2.5">
                {categories.map((c, i) => (
                  <li key={c.category_name} className="flex items-center gap-2.5 text-xs text-sub">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                    <span className="truncate">{c.category_name}</span>
                    <span className="ml-auto font-semibold text-ink tabular-nums">{c.product_count}</span>
                    <span className="w-9 text-right text-mute tabular-nums">
                      {categoryTotal ? Math.round((c.product_count / categoryTotal) * 100) : 0}%
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </Panel>
      </div>

      <Panel title="Inventory Status">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.entries(charts.inventory_status || {}).map(([key, val]) => (
            <div key={key} className="status-tile rounded-xl p-4" style={{ "--tone": statusColor(key) }}>
              <p className="tone-text font-display text-3xl font-bold tabular-nums">{val}</p>
              <p className="text-xs text-sub mt-1 capitalize">{key.replace(/_/g, " ")}</p>
            </div>
          ))}
        </div>
      </Panel>
    </Layout>
  );
}