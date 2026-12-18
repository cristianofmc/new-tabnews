"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ href, children }) {
  const pathname = usePathname();

  return (
    <Link aria-current={pathname === href ? "page" : undefined} href={href}>
      {children}
    </Link>
  );
}
