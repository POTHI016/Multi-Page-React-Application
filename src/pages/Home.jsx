import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="bg-white rounded-lg shadow p-6 mt-6">
      <h1 className="text-2xl font-bold mb-2">Welcome to Our Company</h1>
      <p className="mb-4">
        This Web interface used to you to find our employees Details
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link to="/about" className="px-4 py-2 rounded bg-blue-600 text-white w-full sm:w-auto text-center">About this App</Link>
        <Link to="/users" className="px-4 py-2 rounded border border-blue-600 text-blue-600 w-full sm:w-auto text-center">View Employee</Link>
      </div>
    </section>
  );
}
