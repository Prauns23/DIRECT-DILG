import { useEffect, useRef, useState } from "react";
import {
  ArrowUpDown,
  Check,
  ChevronDown,
  EllipsisVertical,
  LayoutGrid,
  Menu,
  Search,
} from "lucide-react";
import { FILTERS, SORTS } from "../../lib/taskUtils";

const iconButton =
  "flex size-[38px] items-center justify-center rounded-md bg-field text-navy-section transition hover:bg-brand-blue-200/50";

const viewButton = (active) =>
  `flex h-[38px] w-10 items-center justify-center rounded-md border-[0.8px] text-navy-section transition ${
    active
      ? "border-brand-blue-600 bg-brand-blue-200/50"
      : "border-transparent hover:bg-brand-blue-200/30"
  }`;

function SortMenu({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Close on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label="Sort tasks"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={iconButton}
      >
        <ArrowUpDown size={22} />
      </button>

      {open && (
        <ul
          role="menu"
          className="absolute right-0 z-20 mt-2 w-48 rounded-md border border-toolbar-border bg-field py-1 shadow-lg"
        >
          {SORTS.map((s) => (
            <li key={s.value} role="none">
              <button
                type="button"
                role="menuitemradio"
                aria-checked={value === s.value}
                onClick={() => {
                  onChange(s.value);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between px-3 py-2 text-left text-base font-medium text-navy-section hover:bg-card-head/40"
              >
                {s.label}
                {value === s.value && <Check size={16} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Toolbar({
  view,
  onViewChange,
  query,
  onQueryChange,
  filter,
  onFilterChange,
  sort,
  onSortChange,
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <div
        role="group"
        aria-label="Task view"
        className="flex rounded-md bg-field"
      >
        <button
          type="button"
          aria-label="List view"
          aria-pressed={view === "list"}
          onClick={() => onViewChange("list")}
          className={viewButton(view === "list")}
        >
          <Menu size={24} />
        </button>
        <button
          type="button"
          aria-label="Grid view"
          aria-pressed={view === "grid"}
          onClick={() => onViewChange("grid")}
          className={viewButton(view === "grid")}
        >
          <LayoutGrid size={24} />
        </button>
      </div>

      <div className="ml-auto flex flex-wrap items-center gap-x-5 gap-y-3">
        <label className="relative block w-[197px]">
          <span className="sr-only">Search tasks</span>
          <Search
            size={20}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-navy-section"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search task"
            className="h-[39px] w-full rounded-md border border-toolbar-border/70 bg-sky pr-3 pl-[45px] text-base font-medium text-navy-section outline-none placeholder:text-navy-section/70 focus:border-field-focus"
          />
        </label>

        <label className="relative block">
          <span className="sr-only">Filter tasks</span>
          <select
            value={filter}
            onChange={(e) => onFilterChange(e.target.value)}
            className="h-[39px] cursor-pointer appearance-none rounded-md border border-toolbar-border bg-field pr-10 pl-[17px] text-base font-medium text-navy-section outline-none focus:border-field-focus"
          >
            {FILTERS.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={16}
            className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-navy-section"
            aria-hidden="true"
          />
        </label>

        <div className="flex items-center gap-1.5">
          <SortMenu value={sort} onChange={onSortChange} />
          {/* TODO: the ellipsis menu has no actions yet */}
          <button
            type="button"
            aria-label="More options"
            className={iconButton}
          >
            <EllipsisVertical size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}
