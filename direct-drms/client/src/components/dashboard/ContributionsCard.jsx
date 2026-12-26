import {
  CalendarDaysIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/solid";
import { PERIODS } from "../../lib/taskUtils";

export default function ContributionsCard({ count, period, onPeriodChange }) {
  const { phrase } = PERIODS[period];

  return (
    <section
      aria-labelledby="contributions-title"
      className="flex min-h-[320px] flex-col rounded-[14px] border border-card-border bg-field p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          id="contributions-title"
          className="text-xl font-semibold tracking-[-0.01em] text-navy-section/75"
        >
          Contributions
        </h2>

        <label className="relative flex h-[34px] items-center rounded-md bg-card-head text-xs font-semibold text-navy-section">
          <CalendarDaysIcon
            className="pointer-events-none absolute left-1.5 size-[17px]"
            aria-hidden="true"
          />
          <select
            aria-label="Contribution period"
            value={period}
            onChange={(e) => onPeriodChange(e.target.value)}
            className="h-full cursor-pointer appearance-none rounded-md bg-transparent pr-7 pl-[30px] outline-none focus-visible:ring-2 focus-visible:ring-navy-card"
          >
            {Object.entries(PERIODS).map(([value, p]) => (
              <option key={value} value={value}>
                {p.label}
              </option>
            ))}
          </select>
          <ChevronDownIcon
            className="pointer-events-none absolute right-1.5 size-[18px]"
            aria-hidden="true"
          />
        </label>
      </div>

      <div className="my-auto flex flex-col items-center gap-12">
        <p className="text-center text-[64px] leading-none font-bold tracking-[-0.04em] text-navy-section">
          {count}
        </p>

        <p className="text-center text-[16px] font-medium text-caption">
          {count === 0 ? (
            `No contributions yet ${phrase}.`
          ) : (
            <>
              <strong className="font-bold">
                {count === 1 ? "contribution" : "Contributions"}
              </strong>{" "}
              {count === 1 ? "was" : "were"} made {phrase}!
            </>
          )}
        </p>
      </div>
    </section>
  );
}
