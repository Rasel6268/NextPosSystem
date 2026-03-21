import React from "react";

export default function AdminLogin() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-md p-8">
        <h1 className="text-center text-2xl font-bold text-gray-600">
          Admin login
        </h1>
        <form className="space-y-2">
          <div>
            <label className="block font-medium mb-1">Email</label>
            <input className="w-full border border-gray-300 shadow-md rounded-md px-3 py-2 focus: outline-none focus:ring-1 focus:ring-blue-300" type="email" placeholder="Enter Your Email" />
          </div>
          <div>
            <label className="block font-medium mb-1">Password</label>
            <input className="w-full border border-gray-300 shadow-md rounded-md px-3 py-2 focus: outline-none focus:ring-1 focus:ring-blue-300" type="email" placeholder="Enter Your Email" />
          </div>
          <button type="submit" className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50">
           Sing in
          </button>
        </form>
      </div>
    </div>
  );
}
