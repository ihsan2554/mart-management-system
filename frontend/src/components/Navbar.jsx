import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PiListBold, PiBellDuotone, PiSunDuotone, PiMoonStarsDuotone } from "react-icons/pi";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { API } from "../services/api";

const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join("") || "U";

export default function Navbar({ onMenuClick, title }) {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    API.getNotifications()
      .then((res) => setUnread(res.data.data.unread_count))
      .catch(() => {});
  }, []);

  return (
    <header className="topbar sticky top-3 z-20 mt-3 mb-6 h-16 rounded-2xl px-3 sm:px-4 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <button onClick={onMenuClick} aria-label="Open menu" className="icon-btn lg:hidden shrink-0">
          <PiListBold size={19} />
        </button>
        <div className="min-w-0">
          <h1 className="font-display text-lg font-semibold text-ink truncate leading-tight">{title}</h1>
          <p className="text-xs text-mute truncate">Welcome back, {user?.name?.split(" ")[0]}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        <button onClick={toggleTheme} className="icon-btn" title="Toggle dark mode" aria-label="Toggle dark mode">
          <motion.span
            key={theme}
            className="flex"
            initial={{ rotate: -50, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.25 }}
          >
            {theme === "Dark" ? <PiSunDuotone size={19} /> : <PiMoonStarsDuotone size={19} />}
          </motion.span>
        </button>

        <Link to="/notifications" aria-label="Notifications" className="icon-btn relative">
          <PiBellDuotone size={19} />
          {unread > 0 && (
            <span className="count-badge absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center">
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </Link>

        <Link
          to="/change-password"
          className="flex items-center gap-2.5 ml-1 pl-3 border-l border-[color:var(--border)] hover:opacity-85 transition-opacity"
        >
          <div className="avatar w-9 h-9 rounded-full flex items-center justify-center text-xs">
            {initials(user?.name)}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-ink leading-tight">{user?.name}</p>
            <p className="text-[11px] text-mute">{user?.role}</p>
          </div>
        </Link>
      </div>
    </header>
  );
}