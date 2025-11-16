import axios from "axios";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from "react-router-dom";

const JobListing = () => {
  const [loading, setLoading] = useState(true);
  const [jobs, setJobs] = useState([]);
  const [allJobs, setAllJobs] = useState([]);  
  const [searchInput, setSearchInput] = useState([]);

  async function fetchJobs() {
    try {
      const allJobsData = await axios.get(
        "https://employhub-backend-xpvt.vercel.app/jobs"
      );
      console.log(allJobsData.data);
      setJobs(allJobsData.data);
      setAllJobs(allJobsData.data)
    } catch (error) {
      console.log(error, "error");
    } finally {
    setLoading(false);
  }
  }

  useEffect(() => {
    fetchJobs();
  }, []);

  if (loading) {
  return (
    <div className="d-flex justify-content-center align-items-center" style={{height: "60vh"}}>
      <div className="text-center">
        <div className="spinner-border text-primary mb-3" role="status"></div>
        <div>Loading...</div>
      </div>
    </div>
  );
}


  function handleDelete(e) {
    const jobId = e.target.value;
    console.log(jobId, "checking deleteId");
    try {
      const delJob = axios.delete(
        `https://employhub-backend-xpvt.vercel.app/jobs/delete/${jobId}`
      );
      console.log(delJob);

      setJobs((prvJob) => prvJob.filter((job) => job._id !== jobId));
      toast.success("Job deleted successfully!", {
        autoClose: 3000,
      });
    } catch (error) {
      throw error;
    }
  }

  function handleSearch(value) {
    setSearchInput(value);
    console.log(searchInput, "value");
    // console.log()
    const filterJobs = allJobs.filter((item) =>
      item.title.toLowerCase().includes(searchInput.toLowerCase())
    );
    console.log(filterJobs, "filter");
    setJobs(filterJobs);
  }

  return (
    <main className="container">
      <div className="col-md-6 my-4">
        <input
          type="search"
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search by Job Title...."
          className="form-control py-2"
          value={searchInput}
        />
      </div>
      <h1 className="mt-2 mb-4">All Jobs</h1>
      <div className="row">
        {jobs.map((job) => (
          <div key={job._id} className="col-md-4 mb-4">
            <div className="card h-100">
              <div className="card-body d-flex flex-column">
                <h4 className="card-title">{job.title}</h4>
                <p className="card-text"><strong>Company Name:</strong> {job.companyName}</p>
                <p className="card-text"><strong>Location:</strong> {job.location}</p>
                <p className="card-text"><strong>Job Type:</strong> {job.jobType}</p>
                <div className="mt-auto">
                  <Link to={`/jobs/${job._id}`}>
                    <button className="btn btn-primary mx-2 px-4">See Details</button>
                  </Link>
                    <button className="btn btn-danger mx-2 px-4" value={job._id} onClick={handleDelete}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>

  );
};

export default JobListing;