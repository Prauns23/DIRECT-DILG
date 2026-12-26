import { NavLink } from "react-router-dom";
import {
  Bell,
  ChevronDown,
  Grip,
  House,
  LogOut,
  Settings,
  ShieldUser,
} from "lucide-react";
import logo from "../../assets/images/direct-logo-3.png";
import { useAuth } from "../../auth/useAuth";
import { initials } from "../../lib/taskUtils";

const ROLE_LABELS = { ADMIN: "Administrator", ENCODER: "Encoder" };

function NavItem({ to, icon: Icon, label, chevron = false }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `flex h-[37px] items-center gap-[18px] rounded-sm px-[7px] text-base tracking-[-0.04em] transition-colors ${
          isActive
            ? "bg-nav-active font-semibold text-navy-section"
            : "font-normal text-nav-muted hover:bg-nav-active/50"
        }`
      }
    >
      <Icon size={24} aria-hidden="true" />
      <span className="flex-1">{label}</span>
      {chevron && <ChevronDown size={16} className="mr-1" aria-hidden="true" />}
    </NavLink>
  );
}

export default function Sidebar() {
  const { user, signOut } = useAuth();

  return (
    <aside className="sticky top-1 m-1 hidden h-[calc(100vh-0.5rem)] w-[249px] shrink-0 flex-col rounded-[14px] bg-field px-2.5 py-4 lg:flex">
      <img src={logo} alt="DIRECT" className="ml-0.5 h-9 w-auto self-start" />

      <nav aria-label="Main" className="mt-9 flex flex-col gap-2.75">
        <NavItem to="/dashboard" icon={House} label="Homepage" />
        <NavItem to="/workspace" icon={Grip} label="Workspace" chevron />
        <NavItem to="/notifications" icon={Bell} label="Notifications" />
      </nav>

      <nav aria-label="Account" className="mt-auto flex flex-col gap-2.75">
        {user.role === "ADMIN" && (
          <NavItem
            to="/controls"
            icon={ShieldUser}
            label="User & Controls"
            chevron
          />
        )}
        <NavItem to="/settings" icon={Settings} label="Settings" />
      </nav>

      {/* Profile (the Figma "Log out" popup replaces the direct sign-out later) */}
      <div className="mt-4 flex items-center gap-2.5 rounded-[5px] bg-nav-active p-2">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-[5px] bg-navy-card text-[11px] font-bold text-white">
          {initials(user.fullName)}
        </span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate text-[13px] font-bold tracking-[-0.04em] text-navy-button">
            {user.fullName}
          </p>
          <p className="truncate text-[10px] text-navy-button">
            {ROLE_LABELS[user.role] ?? "Member"}
          </p>
        </div>
        <button
          type="button"
          onClick={signOut}
          aria-label="Log out"
          className="flex size-6 shrink-0 items-center justify-center rounded-[3px] bg-[#f6f6f7] text-navy-button transition hover:bg-white"
        >
          <LogOut size={18} />
        </button>
      </div>
    </aside>
  );
}
