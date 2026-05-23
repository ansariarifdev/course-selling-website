"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  GraduationCapIcon,
  PackageIcon,
  RocketIcon,
  SquaresFourIcon,
} from "@phosphor-icons/react";
import type { SessionUser } from "@/lib/auth";
import { cn } from "@/lib/utils";
import { Container } from "./container";

const nav = [
  {
    href: "/dashboard/purchases",
    label: "My purchases",
    icon: PackageIcon,
  },
  {
    href: "/dashboard/creations",
    label: "My creations",
    icon: SquaresFourIcon,
    creator: true,
  },
  {
    href: "/dashboard/upgrade",
    label: "Upgrade",
    icon: RocketIcon,
    normalOnly: true,
  },
];

export function DashboardShell({
  user,
  children,
  title,
  description,
}: {
  user: SessionUser;
  children: React.ReactNode;
  title: string;
  description?: string;
}) {
  const pathname = usePathname();

  const links = nav.filter((item) => {
    if (item.creator && user.role !== "CREATOR") return false;
    if (item.normalOnly && user.role === "CREATOR") return false;
    return true;
  });

  return (
    <Container className="py-8 lg:py-10">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <GraduationCapIcon className="size-4" />
          Dashboard
        </div>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">{title}</h1>
        {description && (
          <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>
        )}
      </div>

      <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
        <aside className="lg:w-56 shrink-0">
          <nav className="flex flex-row gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
            {links.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  <Icon className="size-4 shrink-0" weight={active ? "fill" : "regular"} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </Container>
  );
}
