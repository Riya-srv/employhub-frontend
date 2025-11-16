import { useParams } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";

const JobDetails = () => {
  const { jobId } = useParams();
  const [jobs, setJobs] = useState([]);

  async function fetchJobs() {
    try {
      const allJobs = await axios.get(
        `https://employhub-backend-xpvt.vercel.app/jobs/${jobId}`
      );
      console.log(allJobs.data);
      setJobs(allJobs.data);
    } catch (error) {
      console.log(error, "error");
    }
  }

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <main className="container py-3">
      <h1>{jobs.title}</h1>
      <div className="card p-3 my-2">
        <p>
          <strong>Company Name: </strong> {jobs.companyName}
        </p>
        <p>
          <strong>Location: </strong> {jobs.location}
        </p>
        <p>
          <strong>Salary: </strong> {jobs.salary}
        </p>
        <p>
          <strong>Job Type: </strong>
          {jobs.jobType}
        </p>
        <p>
          <strong>Description: </strong> {jobs.jobDescription}
        </p>
        <p>
          <strong>Qualifications: </strong>
           <ol>
            {(jobs.qualifications || "")
            .split(/(?:\d+\.\s*|\n|;|•|,)/)
            .map(item => item.trim())
            .filter(item => item.length > 0)
            .map((item, idx) => (
                <li key={idx}>{item}</li>
            ))}
        </ol>
        </p>
      </div>
    </main>
  );
};

export default JobDetails;