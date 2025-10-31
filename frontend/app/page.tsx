"use client";

import { useEffect, useState } from "react";

export default function Page() {
  const [experiences, setExperiences] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/api/experiences")
      .then((res) => res.json())
      .then(setExperiences)
      .catch(console.error);
  }, []);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">BookIt Experiences</h1>
      {experiences.map((exp: any) => (
        <div key={exp._id} className="p-4 border rounded mb-2">
          <h2 className="font-semibold">{exp.title}</h2>
          <p>{exp.description}</p>
        </div>
      ))}
    </main>
  );
}
