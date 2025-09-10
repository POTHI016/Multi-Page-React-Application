import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { users } from "../data/users";

export default function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // id from params is string, convert to number for comparison
  const user = users.find(u => String(u.id) === String(id));

  if (!user) {
    return (
      <section className="bg-white rounded-lg shadow p-6 mt-6">
        <h2 className="text-xl font-semibold">User not found</h2>
        <button
          onClick={() => navigate("/users")}
          className="mt-4 px-4 py-2 rounded bg-gray-200"
        >
          Back to Users
        </button>
      </section>
    );
  }

  return (
    <section className="bg-white rounded-lg shadow p-6 mt-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-semibold">{user.name}</h2>
          <p className="text-sm text-gray-600">{user.email}</p>
          <p className="mt-3"><strong>Role:</strong> {user.role}</p>
          <p className="mt-2 text-gray-700">{user.bio}</p>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 rounded bg-gray-200"
        >
          Go Back
        </button>
        <button
          onClick={() => navigate("/users")}
          className="px-4 py-2 rounded border"
        >
          To Users List
        </button>
      </div>
    </section>
  );
}
