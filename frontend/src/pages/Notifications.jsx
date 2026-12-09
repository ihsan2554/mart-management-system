import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { LuBell, LuCheck, LuTrash2, LuClock } from "react-icons/lu";
import Layout from "../components/Layout";
import Loader from "../components/Loader";
import { API } from "../services/api";

export default function Notifications() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    API.getNotifications().then((res) => setItems(res.data.data.notifications)).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const markRead = async (id) => { await API.markNotificationRead(id); load(); };
  const remove = async (id) => { await API.deleteNotification(id); load(); };

  // Display only: number of unread notifications
  const unread = items.filter((n) => !n.is_read).length;

  return (
    <Layout title="Notifications">
      {loading ? <Loader label="Loading notifications" /> : (
        <>
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="text-sm text-slate-400">
              {items.length} {items.length === 1 ? "notification" : "notifications"}
            </span>
            {unread > 0 && (
              <span className="ml-auto text-xs font-medium bg-teal-50 text-teal-600 px-3 py-1.5 rounded-lg">
                {unread} unread
              </span>
            )}
          </div>

          <div className="space-y-3">
            {items.map((n, i) => {
              const isUnread = !n.is_read;
              return (
                <motion.div key={n.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                  className="glass relative overflow-hidden rounded-2xl p-4 pl-5 flex items-start gap-4">
                  {isUnread && <span className="absolute left-0 top-0 bottom-0 w-1 bg-teal-500" />}

                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                    isUnread ? "bg-teal-600 text-white shadow-md shadow-teal-600/20" : "bg-slate-100 text-slate-400"
                  }`}>
                    <LuBell size={18} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-slate-700">{n.title}</p>
                      {isUnread && (
                        <span className="text-[11px] font-medium bg-teal-50 text-teal-600 px-2 py-0.5 rounded-full">New</span>
                      )}
                    </div>
                    <p className="text-sm text-slate-500 mt-1">{n.message}</p>
                    <p className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-2">
                      <LuClock size={12} /> {new Date(n.created_at).toLocaleString("en-US")}
                    </p>
                  </div>

                  <div className="flex gap-2 shrink-0">
                    {isUnread && (
                      <button onClick={() => markRead(n.id)} title="Mark as read" aria-label="Mark as read"
                        className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 flex items-center justify-center transition">
                        <LuCheck size={14} />
                      </button>
                    )}
                    <button onClick={() => remove(n.id)} title="Delete" aria-label="Delete notification"
                      className="w-8 h-8 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 flex items-center justify-center transition">
                      <LuTrash2 size={14} />
                    </button>
                  </div>
                </motion.div>
              );
            })}

            {items.length === 0 && (
              <div className="glass rounded-2xl text-center text-slate-400 text-sm py-16">
                <LuBell size={28} className="mx-auto mb-3" />
                You're all caught up.
              </div>
            )}
          </div>
        </>
      )}
    </Layout>
  );
}