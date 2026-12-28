
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import API from "../services/api";// Use your actual API.js import path

function ProtectedRoute({ children }) {

  const [isValid, setIsValid] = useState(null);

  useEffect(() => {

    const checkToken = async () => {

      const token = localStorage.getItem("token");

      if (!token) {
        setIsValid(false);
        return;
      }

      try {
        await API.get("/auth/profile");
        setIsValid(true);

      } catch (error) {

        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          setIsValid(false);
        } else {
          setIsValid("error");
        }
      }
    };

    checkToken();

  }, []);

  if (isValid === null) {
    return <p>Loading...</p>;
  }

  if (isValid === "error") {
    return <p>Unable to verify session. Please try again.</p>;
  }

  return isValid ? children : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
