// Fake AI until you plug in Replicate or HuggingFace
export async function analyzeImage(base64Image) {
  console.log("Analyzing image...");
  await new Promise((r) => setTimeout(r, 1500)); // simulate delay

  return {
    issue: "Cracked PVC pipe",
    materials: ["PVC glue", "3/4 in PVC pipe (2ft)"],
    cost: 12.5,
    time: "30 min",
  };
}