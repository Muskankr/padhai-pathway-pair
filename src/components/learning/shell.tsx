import { useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BookOpen,
  LayoutDashboard,
  WandSparkles,
  FolderOpen,
  CircleHelp,
  SlidersHorizontal,
  ArrowUpRight,
  ChevronRight,
  Menu,
  X,
  Wifi,
  Leaf,
  Globe,
  Heart,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLearning } from "./provider";
const navigation = [
  { to: "/" as const, label: "Overview", icon: LayoutDashboard },
  { to: "/transform" as const, label: "Transform Lesson", icon: WandSparkles },
  { to: "/packs" as const, label: "My Learning Packs", icon: FolderOpen },
  { to: "/practice" as const, label: "Practice", icon: CircleHelp },
  { to: "/accessibility" as const, label: "Accessibility Settings", icon: SlidersHorizontal },
];
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="PadhaiPath home">
      <span className="brand-symbol">
        <BookOpen strokeWidth={1.8} />
      </span>
      <span>
        Padhai<span className="text-primary">Path</span>
      </span>
    </Link>
  );
}
export function Shell({ children, title }: { children: ReactNode; title: string }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { online, storageError } = useLearning();
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      {open && <div className="menu-backdrop" onClick={() => setOpen(false)} />}
      <aside className={`app-sidebar ${open ? "open" : ""}`} aria-label="Primary navigation">
        <div className="flex items-center justify-between">
          <Brand />
          <Button
            className="mobile-menu"
            variant="ghost"
            size="icon"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X />
          </Button>
        </div>
        <p className="nav-label">YOUR LEARNING SPACE</p>
        <nav className="side-nav">
          {navigation.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={`nav-item ${pathname === n.to ? "active" : ""}`}
              aria-current={pathname === n.to ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <n.icon strokeWidth={1.7} />
              {n.label}
              {pathname === n.to && <span className="nav-dot" />}
            </Link>
          ))}
        </nav>
        <div className="sidebar-footer">
          <Link
            to="/about"
            className={`nav-item ${pathname === "/about" ? "active" : ""}`}
            onClick={() => setOpen(false)}
          >
            <CircleHelp />
            About PadhaiPath
            <ArrowUpRight className="ml-auto" />
          </Link>
          <div className="sidebar-note">
            <div className="flex items-center gap-2 text-primary">
              <Leaf size={15} />
              <strong>Little steps. Lasting learning.</strong>
            </div>
            <p>
              Your lesson. Your language.
              <br />
              Your learning pace.
            </p>
          </div>
          <Link to="/welcome" className="nav-item">
            <Globe />
            Explore PadhaiPath
            <ChevronRight className="ml-auto" />
          </Link>
        </div>
      </aside>
      <div className="app-main">
        <header className="topbar">
          <div className="flex items-center gap-3">
            <Button
              className="mobile-menu"
              variant="ghost"
              size="icon"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            >
              <Menu />
            </Button>
            <div className="breadcrumb">
              <span>My workspace</span>
              <ChevronRight size={12} />
              <strong>{title}</strong>
            </div>
          </div>
          <div className="topbar-actions">
            <span className={`status ${online ? "" : "offline"}`} role="status">
              <span className="status-dot" />
              {online ? "You’re online" : "You’re offline"}
            </span>
            <span className="top-divider" />
            <Button variant="ghost" size="icon" asChild title="Accessibility settings">
              <Link to="/accessibility" aria-label="Accessibility settings">
                <SlidersHorizontal size={17} />
              </Link>
            </Button>
            <span className="profile-icon" title="Guest learner">
              <UserRound size={16} />
            </span>
          </div>
        </header>
        <main className="content reveal" id="main">
          {storageError && (
            <p className="error-note" role="alert">
              {storageError}
            </p>
          )}
          {children}
          <footer className="footer">
            <span>
              <Heart size={12} /> Made for every kind of learner.
            </span>
            <span>
              <Link to="/about">Privacy & transparency</Link>
              <span>·</span>
              <Link to="/how-it-works">How it works</Link>
            </span>
          </footer>
        </main>
      </div>
    </>
  );
}
