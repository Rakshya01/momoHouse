import { createContext, useEffect, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const getUser = async () => {
    try {
      let userInfo = await fetch("http://localhost:9000/api/user/getUser", {
        method: "GET",
        credentials: "include",
      });

      if (userInfo.ok) {
        userInfo = await userInfo.json();
        console.log("Fetched user:", userInfo.user);
        setUser(userInfo.user);
      } else {
        console.warn("User not authenticated");
        setUser(null);
      }
    } catch (error) {
      console.error("Error fetching user:", error);
      setUser(null);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, getUser, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
