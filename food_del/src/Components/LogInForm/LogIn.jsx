
import {  useState } from "react";
import Registration from "../RegistrationForm/Registration";
import './LogIn.css';
import { useFoodItem } from "../ContextAPI";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const LogIn = () => {

    const {setToken}=useFoodItem()
    const navigate=useNavigate();
    const [currentState, setCurrentState] = useState(false);
    const handleBtn = () => {
        setCurrentState(true);
    };
    
    const [data,setData]=useState({
        name:"",
        email:"",
        password:""
    })
     const onChangeHandler =(event)=>{
        const name= event.target.name;
        const value =event.target.value;
        setData(data=>({...data,[name]:value}))
     } 
      

   
       
    const onLogIn =async (event) => {
          event.preventDefault()
        console.log(data)
          
          const response = await axios.post('http://localhost:4001/api/user/login',data);
          if(response.data.success){
             setToken(response.data.token);
             console.log(response.data.token)
             localStorage.setItem("token",response.data.token)
             navigate("/nav");
            
          }
          else{
            alert(response.data.message);
          }
    };
    return (
        <>
            

            {currentState ? (
                <Registration />
            ) : (
                <>
                <div className="logInForm" style={{}}>
                <form onSubmit={onLogIn}>
                <div>
                        <label htmlFor="userName">Name: </label>
                        <input 
                            type="text" 
                            name="name" 
                            onChange={onChangeHandler}
                            value={data.name}
                            id="Name" 
                            placeholder="Enter Your Name" 
                            autoComplete="Name" 
                            required 
                        />
                    </div>
                    <div>
                        <label htmlFor="userName">UserName: </label>
                        <input 
                            type="text" 
                            name="email"
                            onChange={onChangeHandler}
                            value={data.email} 
                            id="userName" 
                            placeholder="User ID" 
                            autoComplete="username" 
                            required 
                        />
                    </div>
                    <div>
                        <label htmlFor="password">Password: </label>
                        <input 
                            type="password" 
                            name="password" 
                            onChange={onChangeHandler}
                            value={data.password}
                            id="password" 
                            placeholder="Password" 
                            autoComplete="current-password" 
                            required 
                        />
                    </div>
                    <div>
                        <input type="submit" value="Login" />
                    </div>
                </form>
            </div>
                <div className="registerClicks" style={{"justifySelf":"center"}}>
                    <p>Dont have an account?</p>
                    <button onClick={handleBtn}>Click to Register</button>
                </div>
                </>
            )}
        </>
    );
};

export default LogIn;

