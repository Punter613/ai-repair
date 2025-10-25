import React, { useRef, useState, useEffect } from "react";
import Webcam from "react-webcam";
import { analyzeImage } from "./services/aiService";
import { saveJob, fetchJobs } from "./services/dbService";
import JobHistory from "./components/JobHistory";

export default function App() {
  const webcamRef = useRef(null);
  const [imgSrc, setImgSrc] = useState(null);
  const [result, setResult] = useState(null);
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchJobs().then(setJobs);
  }, []);

  const capture = async () => {
    const imageSrc = webcamRef.current.getScreenshot();
    setImgSrc(imageSrc);

    const analysis = await analyzeImage(imageSrc);
    setResult(analysis);

    const saved = await saveJob(analysis, imageSrc);
    if (saved) setJobs((prev) => [saved, ...prev]);
  };

  return (
    <div className="min-h-screen p-5">
      <h1 className="text-3xl font-bold text-center text-red-600">
        Punter613 Repair AI
      </h1>

      <div className="flex flex-col items-center mt-4">
        <Webcam
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          className="border-4 border-red-600 rounded-xl w-80"
        />
        <button
          onClick={capture}
          className="mt-4 bg-red-600 text-black px-4 py-2 rounded-lg hover:bg-red-700"
        >
          Analyze Repair
        </button>
      </div>

      {result && (
        <div className="bg-gray-900 text-white mt-5 p-4 rounded-lg">
          <h2 className="text-xl font-bold text-red-400">
            Detected Issue: {result.issue}
          </h2>
          <p>Materials: {result.materials.join(", ")}</p>
          <p>Estimated Cost: ${result.cost}</p>
          <p>Estimated Time: {result.time}</p>
        </div>
      )}

      <JobHistory jobs={jobs} />
    </div>
  );
}