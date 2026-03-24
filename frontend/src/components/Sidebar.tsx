import { Bell, Cpu, Settings2 } from "lucide-react";
import { NavLink } from "react-router-dom";
import type { NavLinkRenderProps } from "react-router-dom";

const sidebarItems = [
  { to: "/alarm", label: "Alarm", icon: Bell, description: "Alarm monitor" },
  { to: "/status", label: "Current Status", icon: Cpu, description: "Machine runtime" },
  { to: "/settings", label: "Settings", icon: Settings2, description: "System options" },
];

export default function Sidebar() {
  return (
    <aside className="app-sidebar">
      <div className="app-sidebar-card">
        <div className="app-sidebar-head">
          <p className="app-sidebar-eyebrow">Workspace</p>
          <h2 className="app-sidebar-title">Operations</h2>
        </div>

        <nav className="app-sidebar-nav">
          {sidebarItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }: NavLinkRenderProps) =>
                  `app-sidebar-link ${isActive ? "app-sidebar-link-active" : ""}`
                }
              >
                <span className="app-sidebar-link-icon">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="app-sidebar-link-title">{item.label}</span>
                  <span className="app-sidebar-link-copy">{item.description}</span>
                </span>
              </NavLink>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
