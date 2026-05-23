"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BookOpenIcon,
  ListIcon,
  SignInIcon,
  UserPlusIcon,
  XIcon,
} from "@phosphor-icons/react";
import type { SessionUser } from "@/lib/auth";
import { cn } from "@/lib/utils";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "./container";

const publicLinks = [
  { href: "/courses", label: "Courses" },
  { href: "/about", label: "About" },
];

const authLinks = [
  { href: "/dashboard/purchases", label: "My Purchases" },
  { href: "/dashboard/creations", label: "My Creations", creator: true },
];

export function SiteHeader({ user }: { user: SessionUser | null }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    ...publicLinks,
    ...authLinks.filter((l) => {
      if (!user) return false;
      if (l.creator && user.role !== "CREATOR") return false;
      return true;
    }),
  ];

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/";
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 font-display font-semibold">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <BookOpenIcon className="size-5" weight="fill" />
            </span>
            <span>CourseVault</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {navLinks.map((link) => {
              const active =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            {user ? (
              <>
                {user.role === "NORMAL" && (
                  <ButtonLink href="/dashboard/upgrade" variant="ghost" size="sm">
                    Become a creator
                  </ButtonLink>
                )}
                <span className="max-w-[120px] truncate text-sm text-muted-foreground">
                  {user.name}
                </span>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  Log out
                </Button>
              </>
            ) : (
              <>
                <ButtonLink href="/login" variant="ghost" size="sm">
                  <SignInIcon className="size-4" />
                  Log in
                </ButtonLink>
                <ButtonLink href="/register" size="sm">
                  <UserPlusIcon className="size-4" />
                  Sign up
                </ButtonLink>
              </>
            )}
          </div>

          <Button
            variant="outline"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <XIcon className="size-5" /> : <ListIcon className="size-5" />}
          </Button>
        </div>

        {mobileOpen && (
          <nav
            className="border-t border-border py-4 md:hidden"
            aria-label="Mobile"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium hover:bg-muted"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
                {user ? (
                  <Button variant="outline" onClick={handleLogout}>
                    Log out
                  </Button>
                ) : (
                  <>
                    <ButtonLink href="/login" variant="outline">
                      Log in
                    </ButtonLink>
                    <ButtonLink href="/register">Sign up</ButtonLink>
                  </>
                )}
              </div>
            </div>
          </nav>
        )}
      </Container>
    </header>
  );
}
