const badgeTone = {
  Healthy: "badge-success",
  Active: "badge-success",
  Received: "badge-success",
  "Low Stock": "badge-warning",
  Pending: "badge-warning",
  "Out Of Stock": "badge-danger",
  Cancelled: "badge-danger",
  Expired: "badge-idle",
  Inactive: "badge-idle",
};

export function StatusBadge({ status }) {
  return <span className={`badge ${badgeTone[status] || "badge-idle"}`}>{status}</span>;
}

export default function Table({ columns, children }) {
  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="data-table w-full text-sm">
          <thead>
            <tr className="table-head text-left text-xs font-semibold">
              {columns.map((c) => (
                <th key={c} className="px-4 py-3.5 whitespace-nowrap">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>{children}</tbody>
        </table>
      </div>
    </div>
  );
}