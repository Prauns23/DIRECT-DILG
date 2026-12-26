export const FILTERS = [
  { value: "all", label: "All tasks" },
  { value: "mine", label: "Your tasks" },
  { value: "opened", label: "Opened by me" },
  { value: "modified", label: "Modified by others" },
];

export const SORTS = [
  { value: "activity", label: "Latest activity" },
  { value: "due", label: "Due date" },
  { value: "title", label: "Title (A-Z)" },
];

export const PERIODS = {
  week: { label: "This week", phrase: "this week", days: 7 },
  month: { label: "This month", phrase: "this month", days: 30 },
};

const time = (iso) => new Date(iso).getTime();

// Latest of: when anyone changed the tasks, or when this user opened it

export const recencyOf = (task, userId) =>
  Math.max(
    time(task.lastActivityAt),
    task.lastOpened?.[userId] ? time(task.lastOpened[userId]) : 0,
  );

export function filterTasks(tasks, { query, filter, userId }) {
  const q = query.trim().toLowerCase();
  return tasks.filter((t) => {
    if (q && !t.title.toLowerCase().includes(q)) return false;
    if (filter === "mine") return t.assignees.includes(userId);
    if (filter === "opened") return Boolean(t.lastOpened?.[userId]);
    if (filter === "modified") return t.lastActivityBy !== userId;
    return true;
  });
}

export function sortTasks(tasks, sortBy, userId) {
  const list = [...tasks];
  if (sortBy === "due")
    return list.sort((a, b) => time(a.dueDate) - time(b.dueDate));
  if (sortBy === "title")
    return list.sort((a, b) => a.title.localeCompare(b.title));
  return list.sort((a, b) => recencyOf(b, userId) - recencyOf(a, userId));
}

// A contribution = one saved action by this user inside the period
export function countContributions(activity, userId, period) {
  const since = Date.now() - PERIODS[period].days * 86_400_000;
  return activity.filter((e) => e.userId === userId && time(e.at) >= since)
    .length;
}

export const formatDate = (iso) => new Date(iso).toLocaleDateString("en-GB"); // 09/11/2026
export const formatTime = (iso) =>
  new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

export function initials(name = "") {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice (0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}
