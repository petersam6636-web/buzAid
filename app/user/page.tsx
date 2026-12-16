import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function UserPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string | string[] }>;
}) {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error && error.name !== "AuthSessionMissingError") throw error;
  if (!user) redirect("/");

  const { id } = await searchParams;
  const requestedId = Array.isArray(id) ? id[0] : id;
  if (requestedId && requestedId !== user.id) {
    redirect(`/user?id=${encodeURIComponent(user.id)}`);
  }

  redirect("/user/queue");
}