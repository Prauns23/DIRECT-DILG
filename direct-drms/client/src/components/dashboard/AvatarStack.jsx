import { initials } from "../../lib/taskUtils";

export default function AvatarStack({ people, max = 3 }) {
  const shown = people.slice(0, max);
  const extra = people.length - shown.length;

  return (
    <div
      className="flex -space-x-3"
      aria-label={`Assigned to ${people.map((p) => p.name).join(", ")}`}
    >
      {shown.map((p) => (
        <span
          key={p.id}
          title={p.name}
          className="flex size-8 items-center justify-center rounded-full border-2 border-field bg-navy-card text-[11px] font-bold text-white"
        >
          {initials(p.name)}
        </span>
      ))}
      {extra > 0 && (
        <span className="flex size-8 items-center justify-center rounded-full border-2 border-field bg-card-head text-[11px] font-bold text-navy-section">
          +{extra}
        </span>
      )}
    </div>
  );
}
