import React from "react";
import { Link } from "react-router-dom";
import { users } from "../data/users";

export default function Users() {
  return (
    <section className="bg-white rounded-lg shadow p-6 mt-6">
      <h2 className="text-xl font-semibold mb-4">Users</h2>
      <ul className="space-y-3">
        {users.map((u) => (
          <li key={u.id} className="p-3 border rounded hover:shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">{u.name}</div>
                <div className="text-sm text-gray-600">{u.email}</div>
              </div>
              <Link to={`/users/${u.id}`} className="text-sm px-3 py-1 border rounded hover:bg-blue-50">View</Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
