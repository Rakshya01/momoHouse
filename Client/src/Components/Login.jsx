import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../Content/AuthProvider";
import { useAuth0 } from "@auth0/auth0-react";
import { FcGoogle } from "react-icons/fc";
const Login = () => {
  const { loginWithRedirect } = useAuth0();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
    const navigate=useNavigate();

    const {getUser}=useContext(AuthContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    console.log("Email:", email);
    console.log("Password:", password);
      try {
      let response = await fetch("http://localhost:9000/api/user/login", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        credentials:'include',
        body: JSON.stringify({email,password}),
      });

      if(response.ok){
      response = await response.json();
      console.log(response);
      alert(response.msg)
      getUser();
      navigate("/")

      }

      
    } catch (error) {
      console.error("Error while login:", error);
    }

  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block font-semibold">Email</label>
            <input
              type="email"
              value={email}
              required
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div>
            <label className="block font-semibold">Password</label>
            <input
              type="password"
              value={password}
              required
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Login
          </button>
          <button
            onClick={() => loginWithRedirect()}
            className="w-full flex items-center justify-center gap-x-3 py-2 px-4 border-2 border-gray-300 rounded-lg text-lg font-medium text-gray-700 hover:bg-gray-100 transition-all duration-200"
          >
            <FcGoogle size={22} />
            <span>Login with Google</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
