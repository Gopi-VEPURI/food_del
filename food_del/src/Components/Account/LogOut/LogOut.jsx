
import { useFoodItem } from "../../ContextAPI";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const LogOut = () => {
  const { setToken } = useFoodItem();  
  const navigate = useNavigate();  
  const [logOut, setLogOut] = useState(false);  

  const handleLogOut = () => {
    localStorage.removeItem("token");  // Remove token from localStorage
    setToken(null);  // Clear token from context
    console.log("Logged out");
    setLogOut(true);  // Set logOut state to true
  };

  useEffect(() => {
    // Logout immediately when the component is mounted
    handleLogOut();
    navigate("/");  // Redirect to home or login page
  }, [navigate, setToken]);

  return (
    <div>
      {logOut && <h1>You have been logged out</h1>}
      <p>Hope, you will be here soon!</p>
      {/* The button is optional if you still want the user to manually logout */}
      {/* Remove the immediate invocation of handleLogOut */}
      <button onClick={handleLogOut}>Log Out</button>
    </div>
  );
};

export default LogOut;


