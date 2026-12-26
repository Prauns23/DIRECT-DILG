import { formatTime } from "../../lib/taskUtils";

const COLUMNS =
  "grid grid-cols-[minmax(0,5fr)_minmax(0,2fr)_minmax(0,4fr)] gap-4";

export default function RecentActivity({ items, className = "" }) {
  return (
    <section
      aria-labelledby="recent-title"
      className={`min-h-[320px] rounded-[14px] border border-card-border bg-field px-7 py-5 pb-12 ${className}`}
    >
      <h2
        id="recent-title"
        className="text-2xl font-semibold tracking-[-0.01em] text-navy-section/75"
      >
        Recent Activity
      </h2>

      <div
        className={`${COLUMNS} mt-4 text-lg font-semibold tracking-[-0.01em] text-[#8a9cb8] pb-4`}
      >
        <span>File name</span>
        <span>Time</span>
        <span>User</span>
      </div>

      <ul className="mt-1 max-h-[210px] overflow-y-auto pr-3 [scrollbar-color:#2d3f5e_#dce0ea] [scrollbar-width:thin]">
        {items.length === 0 && (
          <li className="py-4 text-sm text-desc">No activity yet.</li>
        )}
        {items.map((item) => (
          <li
            key={item.id}
            className={`${COLUMNS} py-3 text-sm font-bold tracking-[-0.01em]`}
          >
            <span className="truncate text-navy-button">{item.title}</span>
            <span className="text-navy-button/80">{formatTime(item.at)}</span>
            <span className="truncate text-navy-button/80">
              {item.userName}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
