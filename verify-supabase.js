const { createClient } = require("@supabase/supabase-js");
const fs = require("fs");

// Read Env file
const envFile = fs.readFileSync(".env.local", "utf8");
const env = {};
envFile.split("\n").forEach((line) => {
  const parts = line.split("=");
  if (parts.length === 2 && parts[0].trim() && parts[1].trim()) {
    env[parts[0].trim()] = parts[1].trim();
  }
});

const url = env.NEXT_PUBLIC_SUPABASE_URL;
const key = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !key) {
  console.error("Supabase URL or Key not found in .env.local");
  process.exit(1);
}

const supabase = createClient(url, key);

async function verify() {
  console.log(`Connecting to ${url}...`);
  const { data, error } = await supabase.from("profiles").select("*").limit(1);

  if (error) {
    console.error("Connection failed:", error.message);
  } else {
    console.log("Connection successful!");
    console.log("Profiles returned:", data.length);
  }
}

verify();
