import { NavLink } from "react-router-dom";
import {
  PiSquaresFourDuotone, PiPackageDuotone, PiStackDuotone, PiWarehouseDuotone,
  PiTruckDuotone, PiUsersThreeDuotone, PiCashRegisterDuotone, PiReceiptDuotone,
  PiClipboardTextDuotone, PiChartBarDuotone, PiUserGearDuotone, PiBellDuotone,
  PiGearDuotone, PiSignOutBold, PiXBold, PiStorefrontDuotone,
} from "react-icons/pi";
import { useAuth } from "../context/AuthContext";

// Menu & rute sama seperti sebelumnya, hanya dikelompokkan supaya lebih rapi.
const groups = [
  {
    items: [{ to: "/dashboard", label: "Dashboard", icon: PiSquaresFourDuotone }],
  },
  {
    label: "Inventory",
    items: [
      { to: "/products", label: "Products", icon: PiPackageDuotone },
      { to: "/categories", label: "Categories", icon: PiStackDuotone },
      { to: "/inventory", label: "Inventory", icon: PiWarehouseDuotone },
      { to: "/suppliers", label: "Suppliers", icon: PiTruckDuotone },
    ],
  },
  {
    label: "Sales",
    items: [
      { to: "/pos", label: "POS", icon: PiCashRegisterDuotone },
      { to: "/sales", label: "Sales", icon: PiReceiptDuotone },
      { to: "/purchases", label: "Purchases", icon: PiClipboardTextDuotone },
      { to: "/customers", label: "Customers", icon: PiUsersThreeDuotone },
    ],
  },
  {
    label: "Management",
    items: [
      { to: "/reports", label: "Reports", icon: PiChartBarDuotone },
      { to: "/employees", label: "Employees", icon: PiUserGearDuotone, adminOnly: true },
      { to: "/notifications", label: "Notifications", icon: PiBellDuotone },
      { to: "/settings", label: "Settings", icon: PiGearDuotone, adminOnly: true },
    ],
  },
];

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-[17.5rem] lg:w-[17rem] shrink-0 z-40 p-3 transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="sidebar-surface h-full rounded-3xl flex flex-col overflow-hidden">
          {/* Brand */}
          <div className="flex items-center justify-between px-4 pt-4 pb-3">
            <div className="flex items-center gap-3">
              <div className="brand-mark w-10 h-10 rounded-2xl flex items-center justify-center">
                <PiStorefrontDuotone size={22} />
              </div>
              <div>
                <p className="font-display font-semibold text-[15px] leading-tight text-white">Mart Manager</p>
                <p className="text-xs text-[color:var(--sb-label)]">Retail Suite</p>
              </div>
            </div>
            <button
              className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center text-[color:var(--sb-text)] hover:bg-white/10 hover:text-white transition-colors"
              onClick={onClose}
              aria-label="Close menu"
            >
              <PiXBold size={16} />
            </button>
          </div>

          {/* Menu */}
          <nav className="flex-1 overflow-y-auto scroll-thin px-3 pb-3">
            {groups.map((group, gi) => {
              const items = group.items.filter((m) => !m.adminOnly || user?.role === "Admin");
              if (items.length === 0) return null;
              return (
                <div key={gi} className={group.label ? "" : "pt-1"}>
                  {group.label && <p className="nav-label">{group.label}</p>}
                  <div className="space-y-0.5">
                    {items.map(({ to, label, icon: Icon }) => (
                      <NavLink
                        key={to}
                        to={to}
                        onClick={onClose}
                        className={({ isActive }) => `nav-item ${isActive ? "is-active" : ""}`}
                      >
                        <Icon size={19} className="shrink-0" />
                        <span className="truncate">{label}</span>
                      </NavLink>
                    ))}
                  </div>
                </div>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="px-3 py-3 border-t border-[color:var(--sb-border)]">
            <button onClick={logout} className="nav-item nav-item-danger w-full">
              <PiSignOutBold size={18} className="shrink-0" />
              Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}