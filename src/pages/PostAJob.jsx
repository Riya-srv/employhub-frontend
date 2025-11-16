import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import 'bootstrap/dist/css/bootstrap.min.css';

const PostAJob = () => {
  const [form, setForm] = useState({
    title: "",
    companyName: "",
    location: "",
    salary: "",
    jobType: "",
    jobDescription: "",
    qualifications: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await axios.post(
        "https://employhub-backend-xpvt.vercel.app/jobs",
        JSON.stringify(form),
        { headers: { "Content-Type": "application/json" } }
      );
      toast.success("Job added successfully!", { autoClose: 3000 });
      setForm({
        title: "",
        companyName: "",
        location: "",
        salary: "",
        jobType: "",
        jobDescription: "",
        qualifications: "",
      });
    } catch (error) {
      if (error.response) {
        console.error("Server error:", error.response.data);
      } else {
        alert(` Error: ${error.message}`);
      }
    }
  }

  return (
    <main className="container my-4">
      <h1 className="mb-4">Post a Job</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">Job Title:</label>
          <input type="text" id="title" name="title" className="form-control" value={form.title} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label htmlFor="companyName" className="form-label">Company Name:</label>
          <input type="text" id="companyName" name="companyName" className="form-control" value={form.companyName} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label htmlFor="location" className="form-label">Location:</label>
          <input type="text" id="location" name="location" className="form-control" value={form.location} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label htmlFor="salary" className="form-label">Salary:</label>
          <input type="number" id="salary" name="salary" className="form-control" value={form.salary} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label htmlFor="jobType" className="form-label">Job Type:</label>
          <select id="jobType" name="jobType" className="form-select" value={form.jobType} onChange={handleChange}>
            <option value="">Select job type</option>
            <option value="Full-time (On-site)">Full-time (On-site)</option>
            <option value="Part-time (On-site)">Part-time (On-site)</option>
            <option value="Full-time (Remote)">Full-time (Remote)</option>
            <option value="Part-time (Remote)">Part-time (Remote)</option>
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="jobDescription" className="form-label">Job Description:</label>
          <textarea id="jobDescription" name="jobDescription" className="form-control" rows={3} value={form.jobDescription} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label htmlFor="qualifications" className="form-label">Job Qualifications:</label>
          <textarea id="qualifications" name="qualifications" className="form-control" rows={3} value={form.qualifications} onChange={handleChange} />
        </div>
        <button type="submit" className="btn btn-primary">Post Job</button>
      </form>
    </main>
  );
};

export default PostAJob;
