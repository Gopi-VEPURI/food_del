
import { homeData } from '../../Data/home';
//import './Home.css';
import { useFoodItem } from '../ContextAPI';
import { useState } from 'react';
import axios from 'axios';



const Home = () => {
  const { setFoodItemData,foodItem,setItemAdded} = useFoodItem();
 const [transcript, setTranscript] = useState('');
const [listening, setListening] = useState(false);
const token = localStorage.getItem('token');

const speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

const startListening = () => {
  if (!speechRecognition) {
    alert("Your browser does not support Speech Recognition");
    return;
  }

  
  if (listening) {
    console.log("Already listening...");
    return; 
  }

  const recognition = new speechRecognition();
  recognition.continuous = false;  
  recognition.interimResults = false; 
  recognition.lang = 'en-US';
  setListening(true);  
  recognition.start();

  recognition.onresult = async (event) => {
    const speech = event.results[0][0].transcript.toLowerCase();
    setTranscript(speech);
    setListening(false);  
    console.log('You said:', speech);

    const ignoreWords = ['add', 'to', 'the', 'basket'];
    const words = speech.split(' ');

    const filteredWords = words.filter(word => !ignoreWords.includes(word));
    const itemName = filteredWords.join(' ').trim();

    console.log('Extracted food name:', itemName);

    try {
      const res = await axios.get(`http://localhost:4001/api/food/itemByName?name=${itemName}`);
      console.log("Sending itemName to backend:", itemName);
      const data = res.data;
      console.log("Data received from backend:", data);

      if (data.data) {
        await Promise.all(
          data.data.map(item =>
            axios.post(
              'http://localhost:4001/api/cart/add',
              {
                itemName: item.name,
                itemId: item._id,
              },
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            )
          )
        );
        alert(`Items are added to your cart`);
       // setItemAdded(prev=>!prev);
        console.log("added through Voice",itemName);
        
      } else {
        alert(`No matches found for "${speech}"`);
      }
    } catch (error) {
      console.error('Speech error', error);
      setListening(false); 
    }
  };

  recognition.onerror = (event) => {
    console.error('Recognition error:', event.error);
    setListening(false); // Reset listening state on error
  };
};

const handleVoiceClick = () => {
  startListening();
};


  const handleClick=(food)=>{
    console.log(food)
    const isDuplicate= foodItem.find((item)=>item.name===food.name);
    //console.log("isDup",isDuplicate)
      if (isDuplicate){
        alert(food.name  +" Is Already in Your Cart!!!!")
      }else{
        setFoodItemData(food);
        console.log("added item  :"+foodItem);
      }
    }
  

  return (
    <div className="homeSection">
      <div>
        <p className="paraTex" style={{"color":"gray","fontSize":"80px" ,"justifySelf":"center"}}>It is Our App and Products are Ours. Happy to See You Here. Stay Connected.</p>
        <h1 style={{"color":"black","fontSize":"80px"}}>Enjoy Your Shop</h1>
        <h1 style={{"color":"black","fontSize":"80px"}}>Explore More Items In The Category</h1>
        <button onClick={handleVoiceClick}>speak</button>
        <p>{transcript}</p>
      </div>
       <div className="slideBar">
        <img src="/src/assets/slide10.jpeg" alt="" />
        <img src="/src/assets/slide5.jpeg" alt="" />
        <img src="/src/assets/slide3.jpeg" alt="" />
        <img src="/src/assets/slide1.jpeg" alt="" />
        <img src="/src/assets/slide9.jpeg" alt="" />
        <img src="/src/assets/slide4.jpeg" alt="" />
        <img src="/src/assets/slide2.jpeg" alt="" />
        <img src="/src/assets/slide8.jpeg" alt="" />
        <img src="/src/assets/slide7.jpeg" alt="" />
        <img src="/src/assets/slide6.jpeg" alt="" />
       </div>
       <div className="note" >
       <h1 style={{"color":"slategrey","padding":"15px","fontSize":"80px","fontStyle":"italic"}}>Take A Look</h1>
       </div>
       
      
      {homeData.map((item) => {
       
        return (
          <>
          <div className="homeContainer" style={{"display":"flex"}} >
          < div key={item.id}> 

            <div className="homeCart" >
              <img className="HomeproImage"  src={item.image} alt="" />
              </div>
            
            <div>
            <h1 className="HomeNameBox">{item.name}</h1>
            <h2 className="prize">{item.prize}</h2>
            <button className="Addbtn" onClick={()=>handleClick(item)}>Add To Cart</button>
            </div>
            
          </div>
          </div>
          
          </>
        );
      })}

      <footer className="footer">
        <div className="footer-content">
          <p style={{"fontSize":"25px","color":"slategrey"}}>&copy; 2025 Your Company. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
