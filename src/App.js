import React from "react";
import Dashboard from "./components/Dashboard";
import ProductCard from "./components/ProductCard";
import JobForm from "./components/JobForm";

export default function App() {
  const courses = [
    { name: "React Basics", progress: 70 },
    { name: "Advanced JS", progress: 45 },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <Dashboard student="Alice" courses={courses} />
      <hr />
      <h2>Products</h2>
      <ProductCard name="Laptop" price={50000} discount={10} />
      <ProductCard name="Phone" price={20000} discount={0} />
      <hr />
      <JobForm />
    </div>
  );
}