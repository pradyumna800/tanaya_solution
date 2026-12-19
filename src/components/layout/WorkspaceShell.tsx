"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import {
  Activity,
  CheckSquare2,
  ChevronDown,
  ChevronRight,
  FolderKanban,
  LayoutDashboard,
  Menu,
  X,
} from "lucide-react";
import { roles, type Role } from "@/features/dashboard/roles";

const navigation = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "tasks", label: "Tasks", icon: CheckSquare2 },
  { id: "activity", label: "Activity", icon: Activity },
];

export function WorkspaceShell({ role, children }: { role: Role; children: ReactNode }) {
  const [active, setActive] = useState("overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [rolesOpen, setRolesOpen] = useState(false);
  return (
    <div className="app-shell">
      {menuOpen && (
        <button
          className="nav-backdrop"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <aside className={`app-sidebar ${menuOpen ? "is-open" : ""}`}>
        <div className="brand-row">
          <Link className="app-brand" href="/" onClick={() => setActive("overview")}>
            <span className="brand-mark" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            WorkSphere
          </Link>
          <button
            className="mobile-close icon-button"
            aria-label="Close navigation"
            onClick={() => setMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <div className="workspace-switch">
          <span className="workspace-avatar">S</span>
          <span>
            <strong>Studio Workspace</strong>
            <small>Demo organization</small>
          </span>
        </div>
        <div className="nav-label">MENU</div>
        <nav className="side-nav" aria-label="Workspace navigation">
          {navigation.map(({ id, label, icon: Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? "selected" : ""}
              aria-current={active === id ? "location" : undefined}
              onClick={() => {
                setActive(id);
                setMenuOpen(false);
              }}
            >
              <Icon size={19} strokeWidth={1.8} />
              {label}
            </a>
          ))}
        </nav>
        <div className="side-bottom">
          <button
            className="role-toggle"
            aria-expanded={rolesOpen}
            onClick={() => setRolesOpen(!rolesOpen)}
          >
            <span className="profile-avatar">{roles[role].title.charAt(0)}</span>
            <span className="profile-text">
              <strong>{roles[role].title}</strong>
              <small>Switch preview role</small>
            </span>
            <ChevronDown size={16} />
          </button>
          {rolesOpen && (
            <nav className="role-menu" aria-label="Preview roles">
              {(Object.keys(roles) as Role[]).map((item) => (
                <Link
                  key={item}
                  href={`/workspace/${item}`}
                  onClick={() => {
                    setRolesOpen(false);
                    setMenuOpen(false);
                    setActive("overview");
                  }}
                >
                  {roles[item].title}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </aside>
      <div className="app-content">
        <header className="topbar">
          <button
            className="mobile-menu icon-button"
            aria-label="Open navigation"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={21} />
          </button>
          <div className="breadcrumb">
            <span>Workspace</span>
            <ChevronRight size={15} />
            <strong>Overview</strong>
          </div>
          <span className="demo-badge">
            <span /> Demo workspace
          </span>
        </header>
        <main className="dashboard-main">{children}</main>
      </div>
    </div>
  );
}
