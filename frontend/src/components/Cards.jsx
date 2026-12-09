import { motion } from "framer-motion";
import { PiTrendUpBold, PiTrendDownBold } from "react-icons/pi";

const toneClass = {
  primary: "tone-primary",
  success: "tone-success",
  warning: "tone-warning",
  danger: "tone-danger",
  dark: "tone-neutral",
};

export default function StatCard({ icon: Icon, label, value, trend, tone = "primary", delay = 0 }) {
  const up = trend >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      className={`glass rounded-2xl p-4 flex items-center gap-3.5 min-w-0 ${toneClass[tone] || toneClass.primary}`}
    >
      <div className="tone-chip w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center">
        {Icon && <Icon size={22} />}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-mute truncate">{label}</p>
        <p className="font-display text-xl font-bold text-ink leading-tight mt-0.5 truncate" title={String(value)}>
          {value}
        </p>
      </div>
      {trend !== undefined && (
        <span className={`badge badge-nodot gap-1 ${up ? "badge-success" : "badge-danger"}`}>
          {up ? <PiTrendUpBold size={12} /> : <PiTrendDownBold size={12} />}
          {up ? "+" : ""}
          {trend}%
        </span>
      )}
    </motion.div>
  );
}