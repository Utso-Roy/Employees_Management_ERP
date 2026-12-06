// src/layouts/DashboardLayout.jsx
import { useContext, useEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router";
import { LogOut, Menu, PanelLeftClose, PanelLeftOpen, UserRound, X } from "lucide-react";
import { toast } from "react-toastify";
import WorkspaceProvider from './WorkspaceProvider';
import Sidebar, { Brand } from "../Components/Sidebar/Sidebar";
import menu from '../config/menu';
import { AuthContext } from "../context/AuthContext";

const noResources = [];

export default function DashboardLayout() {
  const { logOut, setUser, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const resources = menu.find(({ path }) => path === pathname.toLowerCase().replace(/\/+$/, ''))?.resources ?? noResources;
  const drawer = useRef(null);
  const menuTrigger = useRef(null);
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeAtDesktop = (event) => {
      if (event.matches) drawer.current?.close();
    };
    desktop.addEventListener("change", closeAtDesktop);
    return () => desktop.removeEventListener("change", closeAtDesktop);
  }, []);

  useEffect(() => {
    drawer.current?.close();
  }, [pathname]);

  async function handleLogout() {
    try {
      await logOut();
      setUser(null);
      toast.success("Logged out successfully");
      navigate("/login");
    } catch (error) {
      toast.error("Logout failed: " + error.message);
    }
  }

  return (
    <div className={collapsed ? "dashboard-shell is-collapsed" : "dashboard-shell"}>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <aside id="desktop-navigation" className="desktop-sidebar">
        <Brand to="/dashboard" />
        <Sidebar />
      </aside>

      <div className="dashboard-workspace">
        <header className="workspace-header">
          <div className="flex min-w-0 items-center gap-2">
            <button
              ref={menuTrigger}
              type="button"
              className="icon-button mobile-menu"
              aria-label="Open navigation"
              aria-haspopup="dialog"
              aria-controls="mobile-navigation"
              aria-expanded={drawerOpen}
              onClick={() => {
                drawer.current.showModal();
                setDrawerOpen(true);
              }}
            >
              <Menu size={22} aria-hidden="true" />
            </button>
            <button type="button" className="icon-button desktop-menu" aria-expanded={!collapsed} aria-controls="desktop-navigation"
              aria-label={collapsed ? "Expand navigation" : "Collapse navigation"} onClick={() => setCollapsed(!collapsed)}>
              {collapsed ? <PanelLeftOpen size={19} /> : <PanelLeftClose size={19} />}
            </button>
            <span className="workspace-name">HR workspace</span>
            <span className="mobile-brand"><Brand to="/dashboard" /></span>
          </div>
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <Link className="icon-button" to="/dashboard/profile" aria-label="Profile" title="Profile">
              <UserRound size={19} aria-hidden="true" />
            </Link>
            <button type="button" className="icon-button" onClick={handleLogout} aria-label="Log out" title="Log out">
              <LogOut size={19} aria-hidden="true" />
            </button>
          </div>
        </header>
        <main id="main-content" tabIndex={-1} className="dashboard-content">
          <WorkspaceProvider key={user.uid} accountId={user.uid} resources={resources}><Outlet /></WorkspaceProvider>
        </main>
      </div>

      <dialog
        id="mobile-navigation"
        ref={drawer}
        className="nav-drawer"
        aria-label="HR navigation"
        onClose={() => {
          setDrawerOpen(false);
          if (menuTrigger.current?.offsetWidth) menuTrigger.current.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) drawer.current.close();
        }}
      >
        <div className="drawer-content">
          <div className="flex items-center justify-between gap-2">
            <Brand to="/dashboard" onClick={() => drawer.current.close()} />
            <button type="button" className="icon-button" aria-label="Close navigation" onClick={() => drawer.current.close()}>
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <Sidebar onNavigate={() => drawer.current.close()} />
        </div>
      </dialog>
    </div>
  );
}
