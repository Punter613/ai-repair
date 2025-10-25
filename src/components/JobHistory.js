import React from "react";

export default function JobHistory({ jobs }) {
  return (
    <div className="mt-8">
      <h2 className="text-2xl text-red-500 font-bold">Repair History</h2>
      {jobs.map((job) => (
        <div key={job.id} className="bg-gray-800 text-white mt-3 p-3 rounded-lg">
          <img src={job.image_url} alt="job" className="w-32 rounded" />
          <p className="text-red-400 font-bold">{job.issue}</p>
          <p>Materials: {job.materials.join(", ")}</p>
          <p>Cost: ${job.cost}</p>
          <p>Time: {job.time}</p>
          <p className="text-gray-400 text-sm">
            {new Date(job.created_at).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}