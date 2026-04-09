
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useFoodItem } from '../ContextAPI';
//import './Bakery.css';

const Bakery = () => {
  const { setFoodItemData, foodItem , quantities,setItemAdded } = useFoodItem();
  const [bakeryData, setBakeryData] = useState([]);
  const [expanded, setExpanded] = useState({});

  // Fetch bakery data based on category when the component mounts
  useEffect(() => {
    const fetchBakeryData = async () => {
      try {
        // Fetch bakery category items from the backend
        const response = await axios.get('http://localhost:4001/api/food/category', {
          params: {
            category: 'Bakery' // Pass category as query parameter
          },
        });

        // Set bakery items to the state
        console.log(response.data.data);
        setBakeryData(response.data.data);
      } catch (error) {
        console.error('Error fetching bakery data:', error);
      }
    };

    fetchBakeryData();
  }, []); // Empty dependency array makes this effect run only once when the component mounts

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
    console.log("shjvk",food._id)
    const token = localStorage.getItem('token')
    const isDuplicate = foodItem.find((item) => item.name === food.name || item.id===food._id);
    if (isDuplicate) {
      alert(food.name + ' is already in your cart!');
    } else {
      setFoodItemData(food);
      console.log('---------------------food-------------------',food.name);

      
      axios.post('http://localhost:4001/api/cart/add',
        {
          itemName: food.name,
          itemId:food._id
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log('Added item through button click: ' + food.name);
      console.log("added food Item Id",food._id)
      //setItemAdded(prev=>!prev)
    }
  };

  return (
    <div className="fruitSection">
      {bakeryData.length > 0 ? (
        bakeryData.map((item, index) => (
          <div className="fruitCard" key={item._id}> {/* Using _id as the key */}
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
        <p>No bakery items found.</p> // Show this if no items are found
      )}
    </div>
  );
};

export default Bakery;
