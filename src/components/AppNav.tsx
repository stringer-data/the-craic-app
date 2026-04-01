"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/app/home", label: "Home" },
  { href: "/app/archive", label: "Archive" },
  { href: "/app/settings", label: "Settings" },
];

export function AppNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 inset-x-0 border-t border-zinc-800 bg-black/90 backdrop-blur flex justify-around py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] z-50">
      {links.map((l) => {
        const active = pathname === l.href || pathname.startsWith(l.href + "/");
        return (
          <Link
            key={l.href}
            href={l.href}
            className={`text-sm font-medium ${active ? "text-white" : "text-zinc-500"}`}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
