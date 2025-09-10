import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="bg-white rounded-lg shadow p-6 mt-6">
      <h2 className="text-xl font-semibold mb-2">About</h2>
      <p className="mb-4">
        Our Company was founded with the vision of making technology simple, accessible, and impactful for everyone.

We specialize in AR/VR training, AI applications, and hands-on workshops to bridge the gap between learning and real-world application.

Our mission is to empower students, educators, and professionals with future-ready skills through practical and engaging sessions.

Over the years, we have conducted multiple successful workshops in Artificial Intelligence, Mixed Reality, Arduino & Raspberry Pi, and Infotainment Technologies.

With a passionate team and strong industry connections, we aim to create innovative solutions and inspiring learning experiences for all.
      </p>
      <Link to="/" className="inline-block px-4 py-2 rounded bg-gray-200 hover:bg-gray-300">Back to Home</Link>
    </section>
  );
}
