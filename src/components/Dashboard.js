import React from "react";

function Progress({ percentage }) {
  return <div>Progress: {percentage}%</div>;
}

function Course({ name, progress }) {
  return (
    <div>
      <h3>{name}</h3>
      <Progress percentage={progress} />
    </div>
  );
}

export default function Dashboard({ student, courses }) {
  return (
    <div>
      <h1>Welcome, {student}</h1>
      {courses.map((c, i) => (
        <Course key={i} name={c.name} progress={c.progress} />
      ))}
    </div>
  );
}