import React from 'react';
import axios from 'axios';

async function fetchJobs(searchParams: any) {
  const query = new URLSearchParams(searchParams).toString();
  const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/jobs?${query}`);
  return res.data;
}

export default async function JobsPage({ searchParams }: { searchParams: any }) {
  const { data: jobs } = await fetchJobs(searchParams);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Latest Job Openings</h1>
      
      {/* Search and Filter Component goes here */}
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {jobs.map((job: any) => (
          <div key={job.id} className="bg-white p-6 rounded-lg shadow-md border hover:shadow-lg transition">
            <div className="flex items-center gap-4 mb-4">
              {job.employer.logo && (
                <img src={job.employer.logo} alt="Logo" className="w-12 h-12 rounded-full" />
              )}
              <div>
                <h2 className="text-xl font-semibold">{job.title}</h2>
                <p className="text-gray-500">{job.employer.companyName}</p>
              </div>
            </div>
            
            <div className="mb-4">
              <span className="inline-block bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded mr-2">
                {job.location} {job.remoteOption ? '(Remote)' : ''}
              </span>
              <span className="inline-block bg-green-100 text-green-800 text-sm px-2 py-1 rounded">
                {job.employmentType}
              </span>
            </div>
            
            <p className="text-gray-700 line-clamp-3 mb-4">{job.description}</p>
            
            <button className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition">
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}