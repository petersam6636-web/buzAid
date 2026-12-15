import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import UserNavigation from "@/components/UserNavigation";
import { createClient } from "@/lib/supabase/server";

export default async function UserLayout({
  children,
}: {
  children: ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError && authError.name !== "AuthSessionMissingError") {
    throw authError;
  }

  if (!user) {
    redirect("/");
  }

  const { data: role, error: roleError } = await supabase
    .from("roles")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (roleError) {
    throw roleError;
  }

  if (role?.role !== "user") {
    redirect("/");
  }

  return (
    <div className="min-h-screen md:pl-64">
      <UserNavigation />
      {children}
    </div>
  );
}
