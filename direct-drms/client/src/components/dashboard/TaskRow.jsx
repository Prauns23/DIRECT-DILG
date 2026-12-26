import {
  CalendarDaysIcon,
  DocumentIcon,
  EllipsisHorizontalIcon,
} from "@heroicons/react/24/solid";
import AvatarStack from "./AvatarStack";
import { formatDate } from "../../lib/taskUtils";

export default function TaskRow({ task, users }) {
  const assignees = task.assignees.map((id) => users[id]).filter(Boolean);

  return (
    <article className="grid items-center gap-x-6 gap-y-2 rounded-xl border border-card-border bg-field px-5 py-3 md:grid-cols-[minmax(0,1fr)_130px_120px_140px_auto]">
      <div className="min-w-0">
        <h3 className="truncate text-lg font-semibold text-ink">
          {task.title}
        </h3>
        <p className="truncate text-sm font-medium text-desc">
          {task.description || "No description yet."}
        </p>
      </div>
      <span className="flex items-center gap-2 text-base font-semibold text-navy-button/80">
        <CalendarDaysIcon className="size-5" aria-hidden="true" />
        {formatDate(task.dueDate)}
      </span>
      <div>
        {assignees.length > 0 ? (
          <AvatarStack people={assignees} />
        ) : (
          <span className="text-sm font-medium text-nav-muted">
            Not assigned
          </span>
        )}
      </div>
      <span className="flex items-center gap-2 text-base font-semibold text-navy-button/80">
        <DocumentIcon className="size-5" aria-hidden="true" />
        {task.attachments}{" "}
        {task.attachments === 1 ? "Attachment" : "Attachments"}
      </span>
      <button
        type="button"
        aria-label={`Options for ${task.title}`}
        className="justify-self-end text-ink"
      >
        <EllipsisHorizontalIcon className="size-5" />
      </button>
    </article>
  );
}
