"use client";
import { useState } from "react";

export default function AddSchool() {
  const [form, setForm] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
    contact: "",
    email_id: "",
  });
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    Object.keys(form).forEach((k) => fd.append(k, form[k]));
    if (file) fd.append("image", file);

    const res = await fetch("/api/addSchool", { method: "POST", body: fd });
    const json = await res.json();
    if (res.ok) setMsg("✅ " + json.message);
    else setMsg("❌ " + json.error);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Enter school name"
        onChange={handleChange}
        required
      />
      <input
        name="address"
        placeholder="Enter address"
        onChange={handleChange}
        required
      />
      <input
        name="city"
        placeholder="Enter city"
        onChange={handleChange}
        required
      />
      <input
        name="state"
        placeholder="Enter state"
        onChange={handleChange}
        required
      />
      <input
        name="contact"
        placeholder="Enter contact number"
        onChange={handleChange}
        required
      />
      <input
        name="email_id"
        type="email"
        placeholder="Enter email"
        onChange={handleChange}
        required
      />
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files[0])}
        required
      />
      <button type="submit">Submit</button>
      {msg && <p>{msg}</p>}
    </form>
  );
}
