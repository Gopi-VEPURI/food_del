import  { useState, useEffect } from 'react';
import axios from 'axios';

const MyProfile = () => {
  const [user, setUser] = useState(null);  
  const [loading, setLoading] = useState(true);  
  const [error, setError] = useState(null);  

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token=localStorage.getItem('token')
        const response = await axios.get('http://localhost:4001/api/user/getdetails',{
          headers:{Authorization:`Bearer ${ token }`}
        });
        console.log("***",response.data.data);

        setUser(response.data.data);
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);  

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h1>My Profile</h1>
      <div>Name: {user.name}</div>
      <div>Email: {user.email}</div>
    </div>
  );
};

export default MyProfile;
