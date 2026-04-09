import { useState, useEffect } from 'react';
import axios from 'axios';
import { useFoodItem } from '../ContextAPI';
//import './Medicine.css';

const Medicine = () => {
  const { setFoodItemData, foodItem } = useFoodItem();
  const [medData, setMedData] = useState([]);
  const [expanded, setExpanded] = useState({});

  
  useEffect(() => {
    const fetchMedData = async () => {
      try {
        
        const response = await axios.get('http://localhost:4001/api/food/category', {
          params: {
            category: 'Medicine' 
          },
        });

      
        console.log(response.data.data);
        setMedData(response.data.data);
      } catch (error) {
        console.error('Error fetching bakery data:', error);
      }
    };

    fetchMedData();
  }, []); 

  const handleToggleDescription = (index) => {
    setExpanded((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const truncateDescription = (description, index) => {
    if (expanded[index]) {
      return description;
    }
    return description.length > 100 ? description.slice(0, 100) + '...' : description;
  };

  const handleClick = (food) => {
    console.log('handle click food',food.name);
    console.log("clicked food item",food._id)
    const token =localStorage.getItem('token')
    const isDuplicate = foodItem.find((item) => item.name === food.name||item.id===food._id);
    if (isDuplicate) {
      alert(food.name + ' is already in your cart!');
    } else {
      setFoodItemData(food);
      console.log('Added item: ' + food.name);
      axios.post('http://localhost:4001/api/cart/add',
        {
        itemName:food.name,
        itemId:food._id
       },{
        headers :{Authorization: `Bearer ${token}`}
       }
      )

      console.log("added Item",food.name);
      console.log("added item id",food._id)
    }
  };

  return (
    <div className="fruitSection">
      {medData.length > 0 ? (
        medData.map((item, index) => (
          <div className="fruitCard" key={item._id}> 
            <div className="imgBox">
              <img className="proImage" src={`http://localhost:4001/images/${item.image}`} alt={item.name} />
            </div>
            <div className="textBox">
              <h2>{item.name}</h2>
              <p>{truncateDescription(item.description, index)}</p>
              <button className="readMoreBtn" onClick={() => handleToggleDescription(index)}>
                {expanded[index] ? 'Show less' : 'Read more'}
              </button>
              <h1>{item.price}</h1>
              <button className="btn" onClick={() => handleClick(item)}>
                Add To Cart
              </button>
            </div>
          </div>
        ))
      ) : (
        <p>No bakery items found.</p> 
      )}
    </div>
  );
};

export default Medicine;
