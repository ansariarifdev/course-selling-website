import Link from "next/link";
import { BookOpenIcon } from "@phosphor-icons/react/dist/ssr";
import { Container } from "./container";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  Product: [
    { href: "/courses", label: "Browse courses" },
    { href: "/dashboard/upgrade", label: "Become a creator" },
  ],
  Company: [
    { href: "/about", label: "About us" },
    { href: "/about#how-it-works", label: "How it works" },
  ],
  Account: [
    { href: "/login", label: "Log in" },
    { href: "/register", label: "Create account" },
  ],
};

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-muted/30">
      <Container className="py-12 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-display text-lg font-semibold">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <BookOpenIcon className="size-4" weight="fill" />
              </span>
              CourseVault
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              A modern marketplace for expert-led courses. Buy once, learn forever.
              Payments on this demo are simulated — no real charges.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold">{title}</h3>
              <ul className="mt-4 space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} CourseVault. All rights reserved.</p>
          <p>Built with Next.js, Prisma & PostgreSQL</p>
        </div>
      </Container>
    </footer>
  );
}
