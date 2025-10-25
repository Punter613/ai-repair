import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  "YOUR_SUPABASE_URL",
  "YOUR_SUPABASE_ANON_KEY"
);

export async function saveJob(job, imgSrc) {
  const { data, error } = await supabase
    .from("jobs")
    .insert([
      {
        image_url: imgSrc,
        issue: job.issue,
        materials: job.materials,
        cost: job.cost,
        time: job.time,
      },
    ])
    .select();

  if (error) {
    console.error("Save job error", error);
    return null;
  }
  return data ? data[0] : null;
}

export async function fetchJobs() {
  const { data, error } = await supabase
    .from("jobs")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Fetch jobs error", error);
    return [];
  }
  return data || [];
}