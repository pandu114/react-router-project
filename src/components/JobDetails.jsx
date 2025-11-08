import React from "react";
import { useLoaderData } from "react-router-dom";

const JobDetails = () => {
  const jebDetails = useLoaderData();
  return (
    <div className="job-details">
      <h2>Job Details</h2>
      <p>
        <b>id</b>: {jebDetails.id}
      </p>
      <p>
        <b>title</b>: {jebDetails.title}
      </p>
      <p>
        <b>location</b>: {jebDetails.location}
      </p>
      <p>
        <b>Salary</b>: {jebDetails.salary}
      </p>
    </div>
  );
};

export default JobDetails;

export const jobDetailsLoader = async ({ params }) => {
  const { id } = params;
  const res = await fetch("http://localhost:5000/jobs/" + id);
  if(!res.ok){
    throw Error('Could not found job details');
  }
  return res.json();
};
