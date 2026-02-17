import React, { useContext } from "react";
import { AuthContext } from "../Content/AuthProvider";

function Userprofile() {
  const { user } = useContext(AuthContext);
  console.log(user);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
      {user ? (
        <div className="bg-white shadow-xl rounded-2xl px-8 py-10 w-full max-w-md text-center space-y-6">
          <h2 className="text-3xl font-bold text-gray-800">User Profile</h2>
          <div className="space-y-2">
            <p className="text-lg text-gray-700">
              <span className="font-semibold text-gray-900">Name:</span> {user.name}
            </p>
            <p className="text-lg text-gray-700">
              <span className="font-semibold text-gray-900">Phone:</span> {user.phone || "N/A"}
            </p>
            <p className="text-lg text-gray-700">
              <span className="font-semibold text-gray-900">Email:</span> {user.email}
            </p>
          </div>
        </div>
      ) : (
        <div className="text-xl font-medium text-gray-500">User not found</div>
      )}
    </div>
  );
}

export default Userprofile;
