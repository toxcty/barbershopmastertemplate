import { createClient } from "@/lib/supabase/server";

export default async function TestDB() {
  const supabase = await createClient();
  const { data: profiles, error } = await supabase.from("profiles").select("*");

  if (error) {
    return <pre>{JSON.stringify(error, null, 2)}</pre>;
  }

  return <pre>{JSON.stringify(profiles, null, 2)}</pre>;
}
