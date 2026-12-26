import {
  CalendarDaysIcon,
  DocumentIcon,
  EllipsisHorizontalIcon,
} from "@heroicons/react/24/solid";
import AvatarStack from "./AvatarStack";
import { formatDate } from "../../lib/taskUtils";

export default function TaskCard({ task, users }) {
  const assignees = task.assignees.map((id) => users[id]).filter(Boolean);

  return (
    <article className="flex h-full w-full min-w-0 min-h-[480px] flex-col overflow-hidden rounded-[14px] border border-card-border bg-field">
      <header className="flex h-32 items-start justify-between gap-3 bg-card-head px-5 pt-[24px]">
        <h3 className="line-clamp-2 text-[21px] leading-tight font-semibold text-ink">
          {task.title}
        </h3>
        <button
          type="button"
          aria-label={`Options for ${task.title}`}
          className="mt-px shrink-0 text-ink"
        >
          <EllipsisHorizontalIcon className="size-[19px]" />
        </button>
      </header>

      <p className="mt-6 line-clamp-3 px-6 text-base font-medium text-desc">
        {task.description ||
          "No description yet, edit the task and add your description."}
      </p>

      <div className="mt-auto space-y-3 px-6 pt-4 pb-6">
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2.5 text-lg font-semibold text-navy-button/80">
            <CalendarDaysIcon
              className="size-[26px]"
              aria-hidden="true"
            />
            {formatDate(task.dueDate)}
          </span>
          {assignees.length > 0 ? (
            <AvatarStack people={assignees} />
          ) : (
            <span className="text-[15px] font-medium text-nav-muted">
              Not assigned
            </span>
          )}
        </div>
        <p className="flex items-center gap-2.5 text-lg font-semibold text-navy-button/80">
          <DocumentIcon className="size-6" aria-hidden="true" />
          {task.attachments}{" "}
          {task.attachments === 1 ? "Attachment" : "Attachments"}
        </p>
      </div>
    </article>
  );
}
