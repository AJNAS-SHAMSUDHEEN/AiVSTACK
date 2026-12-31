"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import {
  LayoutDashboard,
  Inbox,
  FolderGit2,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Shield,
  UserCheck,
  Sparkles,
  Building2,
} from "lucide-react";
import { auth } from "@/lib/firebase/config";
import { signOut, onAuthStateChanged } from "firebase/auth";

const NAV_ITEMS = [
  { name: "Dashboard Overview", href: "/admin", icon: LayoutDashboard },
  { name: "Enquiries & Pipeline", href: "/admin/enquiries", icon: Inbox },
  { name: "Resources", href: "/admin/resources", icon: Sparkles },
  { name: "Our Works", href: "/admin/projects", icon: FolderGit2 },
  { name: "Client Logos", href: "/admin/clients", icon: Building2 },
  { name: "Website Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [adminEmail, setAdminEmail] = useState<string>("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Skip auth check on login page
  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) return;

    // Track Firebase Auth user
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user?.email) {
        setAdminEmail(user.email);
      }
    });

    // Check server session cookie
    fetch("/api/admin/auth")
      .then((res) => res.json())
      .then((data) => {
        if (!data.authenticated) {
          router.push("/admin/login");
        } else {
          setAuthenticated(true);
          if (data.email) {
            setAdminEmail((prev) => prev || data.email);
          }
        }
      })
      .catch(() => router.push("/admin/login"));

    return () => unsubscribe();
  }, [pathname, isLoginPage, router]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.warn("Sign out notice:", err);
    }
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  };

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (authenticated === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--cloud)] text-[var(--ink)]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-[var(--indigo)] border-t-transparent" />
          <span className="text-xs font-semibold text-[var(--slate)]">Verifying Security Access...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[var(--cloud)] text-[var(--ink)]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col border-r border-[var(--ink)]/10 bg-white">
        <div className="p-6 border-b border-[var(--ink)]/8">
          <Logo variant="horizontal" size="sm" />
          <div className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-[var(--indigo)] bg-[var(--indigo)]/10 px-2.5 py-1 rounded-lg w-fit">
            <Shield className="h-3 w-3" />
            <span>Admin Console</span>
          </div>
          {adminEmail && (
            <div className="mt-2 flex items-center gap-1.5 text-[11px] text-[var(--slate)]" title={adminEmail}>
              <UserCheck className="h-3 w-3 text-emerald-600 shrink-0" />
              <span className="truncate">{adminEmail}</span>
            </div>
          )}
        </div>

        <nav className="flex-1 p-4 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[var(--ink)] text-white"
                    : "text-[var(--slate)] hover:bg-[var(--cloud)] hover:text-[var(--ink)]"
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? "text-[var(--cyan)]" : "text-[var(--slate)]"}`} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[var(--ink)]/8 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold text-[var(--slate)] hover:bg-[var(--cloud)] hover:text-[var(--ink)] transition-colors"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Public Website</span>
            </span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header Bar */}
        <header className="lg:hidden flex items-center justify-between border-b border-[var(--ink)]/10 bg-white px-4 py-3">
          <Logo variant="horizontal" size="sm" />
          <div className="flex items-center gap-2">
            {adminEmail && (
              <span className="text-[11px] text-[var(--slate)] max-w-[120px] truncate">{adminEmail}</span>
            )}
            <button
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="p-2 rounded-lg text-[var(--ink)] hover:bg-[var(--cloud)]"
            >
              {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </header>

        {mobileNavOpen && (
          <div className="lg:hidden bg-white border-b border-[var(--ink)]/10 p-4 space-y-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileNavOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold ${
                  pathname === item.href ? "bg-[var(--ink)] text-white" : "text-[var(--ink)]"
                }`}
              >
                <span>{item.name}</span>
              </Link>
            ))}
            <button
              onClick={handleLogout}
              className="w-full text-left text-xs font-semibold text-red-600 pt-2"
            >
              Sign Out
            </button>
          </div>
        )}

        {/* Child Pages */}
        <main className="flex-1 p-6 sm:p-8 lg:p-10 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
