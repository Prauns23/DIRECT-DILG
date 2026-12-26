import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-sky">
      <Sidebar />
      <main className="min-w-0 flex-1 px-6 pt-5 pb-10 lg:pr-[51px] lg:pl-[53px]">
        <Outlet />
      </main>
    </div>
  );
}
