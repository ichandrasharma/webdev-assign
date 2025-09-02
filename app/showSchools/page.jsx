"use client";
import { useEffect, useState } from "react";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    const fetchSchools = async () => {
      const res = await fetch("/api/getSchools");
      const data = await res.json();
      setSchools(data);
    };
    fetchSchools();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">All Schools</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {schools.map((school) => (
          <div key={school.id} className="border p-4 rounded">
            <img src={school.image} alt={school.name} className="w-full h-40 object-cover mb-2" />
            <h2 className="text-lg font-semibold">{school.name}</h2>
            <p>{school.address}, {school.city}, {school.state}</p>
            <p>📞 {school.contact}</p>
            <p>✉️ {school.email_id}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
