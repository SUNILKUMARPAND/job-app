import React, { useState } from "react";

const JobForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    resume: null,
    coverLetter: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    setSubmitted(true);
    alert("Application Submitted Successfully!");
  };

  return (
    <div className="job-container">
      {!submitted ? (
        <form className="job-form" onSubmit={handleSubmit}>
          <h2>Job Application Form</h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            required
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
            onChange={handleChange}
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            required
            onChange={handleChange}
          />

          <select name="position" required onChange={handleChange}>
            <option value="">Select Position</option>
            <option>Frontend Developer</option>
            <option>Backend Developer</option>
            <option>Full Stack Developer</option>
          </select>

          <input
            type="file"
            name="resume"
            accept=".pdf,.doc,.docx"
            required
            onChange={handleChange}
          />

          <textarea
            name="coverLetter"
            placeholder="Cover Letter"
            rows="4"
            onChange={handleChange}
          ></textarea>

          <button type="submit">Apply Now</button>
        </form>
      ) : (
        <div className="success">
          <h2>Application Submitted!</h2>
          <p>We will contact you soon.</p>
        </div>
      )}
    </div>
  );
};

export default JobForm;
