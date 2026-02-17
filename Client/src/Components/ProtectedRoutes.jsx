import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Content/AuthProvider";
import { useNavigate } from "react-router-dom";

function ProtectedRoutes({ component }) {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 100);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!user && !loading) {
      navigate("/login");
    }
  }, [user, loading, navigate]);

  if (loading) return null;

  return user ? component : null;
}

export default ProtectedRoutes;
