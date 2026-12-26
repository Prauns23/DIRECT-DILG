import { useMemo, useState } from "react";
import { useAuth } from "../auth/useAuth";
import { sampleActivity, sampleTasks, sampleUsers } from "../data/sample-tasks";
import { countContributions, filterTasks, sortTasks } from "../lib/taskUtils";
import Toolbar from "../components/dashboard/Toolbar";
import ContributionsCard from "../components/dashboard/ContributionsCard";
import RecentActivity from "../components/dashboard/RecentActivity";
import TaskCard from "../components/dashboard/TaskCard";
import TaskRow from "../components/dashboard/TaskRow";

const tasksById = Object.fromEntries(sampleTasks.map((t) => [t.id, t]));

export default function Homepage() {
  const { user } = useAuth();
  const [view, setView] = useState("grid");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("activity");
  const [period, setPeriod] = useState("week");

  const tasks = useMemo(
    () =>
      sortTasks(
        filterTasks(sampleTasks, { query, filter, userId: user.id }),
        sort,
        user.id,
      ),
    [query, filter, sort, user.id],
  );

  const contributions = useMemo(
    () => countContributions(sampleActivity, user.id, period),
    [period, user.id],
  );

  const recentItems = useMemo(
    () =>
      [...sampleActivity]
        .sort((a, b) => new Date(b.at) - new Date(a.at))
        .slice(0, 20)
        .map((e) => ({
          id: e.id,
          title: tasksById[e.taskId]?.title ?? "Deleted task",
          at: e.at,
          userName: sampleUsers[e.userId]?.name ?? "Unknown",
        })),
    [],
  );

  return (
    <>
      <h1 className="text-[32px] font-semibold tracking-[-0.04em] text-navy-section">
        Homepage
      </h1>

      <div className="mt-20">
        <Toolbar
          view={view}
          onViewChange={setView}
          query={query}
          onQueryChange={setQuery}
          filter={filter}
          onFilterChange={setFilter}
          sort={sort}
          onSortChange={setSort}
        />
      </div>

      <div className="mt-12.5 grid gap-5 lg:grid-cols-3">
        <ContributionsCard
          count={contributions}
          period={period}
          onPeriodChange={setPeriod}
        />
        <RecentActivity items={recentItems} className="lg:col-span-2" />
      </div>

      <section aria-label="Tasks" className="mt-12">
        {tasks.length === 0 ? (
          <p className="py-10 text-center text-lg text-desc">
            No tasks match your search or filter.
          </p>
        ) : view === "grid" ? (
          <ul className="grid grid-cols-1 gap-x-5 gap-y-12.5 sm:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => (
              <li key={task.id} className="min-w-0">
                <TaskCard task={task} users={sampleUsers} />
              </li>
            ))}
          </ul>
        ) : (
          <ul className="space-y-3">
            {tasks.map((task) => (
              <li key={task.id}>
                <TaskRow task={task} users={sampleUsers} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
