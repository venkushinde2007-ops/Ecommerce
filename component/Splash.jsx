import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/home");
    }, 2000);

    // Cleanup (important to avoid memory leaks)
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div>
      <h1>Welcome to My App 🚗</h1>
      <p>Redirecting to Home...</p>
    </div>
  );
}

export default Splash;