"use client";

import { usePathname } from "next/navigation";
import UserHeader from "@/components/ui/UserHeader";

const excludedRoutePrefixes = ["/admin", "/user", "/register", "/forget"];

export default function CustomerHeader() {
  const pathname = usePathname();

  if (
    !pathname ||
    excludedRoutePrefixes.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
    )
  ) {
    return null;
  }

  return (
    <UserHeader
      homeHref="/home"
      searchAction={null}
      inboxHref="/indox"
      profileHref="/profile"
    />
  );
}
