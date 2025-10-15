import React, { useState } from "react";

export default function JobForm() {
  const [form, setForm] = useState({ name: "", email: "", role: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let errs = {};
    if (!form.name) errs.name = "Name required";
    if (!form.email.match(/^[^@]+@[^@]+\.[^@]+$/)) errs.email = "Invalid email";
    if (!form.role) errs.role = "Select a role";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      setErrors({});
    } else {
      setErrors(errs);
    }
  };

  return (
    <div>
      <h2>Job Application</h2>
      {submitted ? (
        <p>Form Submitted Successfully ✅</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
            />
            {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
          </div>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
          </div>
          <div>
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="">--Select Role--</option>
              <option value="frontend">Frontend Developer</option>
              <option value="backend">Backend Developer</option>
            </select>
            {errors.role && <p style={{ color: "red" }}>{errors.role}</p>}
          </div>
          <button type="submit">Apply</button>
        </form>
      )}
    </div>
  );
}