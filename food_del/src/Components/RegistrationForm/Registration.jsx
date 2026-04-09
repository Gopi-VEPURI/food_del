
// import './Registration.css';
// import { useState } from 'react';
// import LogIn from '../LogInForm/LogIn';
// const Registration = () => {
//     const [app,setApp]=useState(false);
//         const handleRegister=()=>{
//             setApp(true);
//         }

//   const handleSubmit = (event) => {
//     event.preventDefault()
//     const name = event.target.name.value;
//     const dob = event.target.dob.value;
//     const address = event.target.address.value;
//     const email = event.target.email.value;
//     const password = event.target.password.value;
//     const confirmPassword = event.target.confirmPassword.value;

//     if (password !== confirmPassword) {
//       alert("Passwords do not match!");
//     } else {
//       console.log("Registration data:", { name, dob, address, email, password });
//       alert("Registration successful!");
//     }
//   };

//   return (
//     <>
    
//     <div className="container">
//       <form onSubmit={handleSubmit}>
//         <h1>Register Here</h1>
//         <div className="field">
//           <label htmlFor='name'>Name :</label>
//           <input type="text" id='name' name='name' placeholder='Enter Your Name' required />
//         </div>

//         <div className="field">
//           <label htmlFor="dob">Date Of Birth :</label>
//           <input type='date' id='dob' name='dob' required />
//         </div>

//         <div className="field">
//           <label htmlFor="address">Address :</label>
//           <textarea id='address' name='address' placeholder='Enter Your Address' required />
//         </div>

//         <div className="field">
//           <label htmlFor="email">Email :</label>
//           <input type='email' id='email' name='email' placeholder='Enter Your email-id' required />
//         </div>

//         <div className="field">
//           <label htmlFor='password'>Password :</label>
//           <input type="password" id='password' name='password' placeholder='Create A Strong Password' required />
//         </div>

//         <div className="field">
//           <label htmlFor='confirmPassword'>Confirm Password :</label>
//           <input type='password' id='confirmPassword' name='confirmPassword' placeholder='Confirm Password Here' required />
//         </div>

//         <div className="field">
//           <button type="submit" id='submit' onClick={handleRegister}>Register
        

//           </button>
          
          
//         </div>
//       </form>
      
     

//     </div>
//     <div>
//     {app?<LogIn/> : ""}
//     </div>
    
//     </>
    
//   );
// };

// export default Registration;


import './Registration.css';
import { useState } from 'react';
import axios from 'axios';  // Import Axios
import LogIn from '../LogInForm/LogIn';

const Registration = () => {
    const [app, setApp] = useState(false);

    const handleRegister = () => {
        setApp(true);
    }

    const handleSubmit = async (event) => {
        event.preventDefault();
        
        // Collecting form data
        const name = event.target.name.value;
        const dob = event.target.dob.value;
        const address = event.target.address.value;
        const email = event.target.email.value;
        const password = event.target.password.value;
        const confirmPassword = event.target.confirmPassword.value;

        // Check if passwords match
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        // Prepare the data to be sent
        const userData = {
            name,
            dob,
            address,
            email,
            password
        };

        try {
            // Sending registration data to the backend API
            const response = await axios.post('http://localhost:4001/api/user/register', userData);
            
            if (response.data.success) {
                alert("Registration successful!");
                setApp(true);  // Switch to the login form after successful registration
            } else {
                alert("Registration failed: " + response.data.message);
            }
        } catch (error) {
            console.error("Error during registration:", error);
            alert("An error occurred while registering. Please try again.");
        }
    };

    return (
        <>
            <div className="container">
                <form onSubmit={handleSubmit}>
                    <h1>Register Here</h1>
                    <div className="field">
                        <label htmlFor='name'>Name :</label>
                        <input type="text" id='name' name='name' placeholder='Enter Your Name' required />
                    </div>

                    <div className="field">
                        <label htmlFor="dob">Date Of Birth :</label>
                        <input type='date' id='dob' name='dob' required />
                    </div>

                    <div className="field">
                        <label htmlFor="address">Address :</label>
                        <textarea id='address' name='address' placeholder='Enter Your Address' required />
                    </div>

                    <div className="field">
                        <label htmlFor="email">Email :</label>
                        <input type='email' id='email' name='email' placeholder='Enter Your email-id' required />
                    </div>

                    <div className="field">
                        <label htmlFor='password'>Password :</label>
                        <input type="password" id='password' name='password' placeholder='Create A Strong Password' required />
                    </div>

                    <div className="field">
                        <label htmlFor='confirmPassword'>Confirm Password :</label>
                        <input type='password' id='confirmPassword' name='confirmPassword' placeholder='Confirm Password Here' required />
                    </div>

                    <div className="field">
                        <button type="submit" id='submit' onClick={handleRegister}>Register</button>
                    </div>
                </form>
            </div>

            {/* Show login form after successful registration */}
            <div>
                {app ? <LogIn /> : ""}
            </div>
        </>
    );
};

export default Registration;
