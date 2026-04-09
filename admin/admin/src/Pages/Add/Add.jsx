import React, { useState } from 'react'
import './add.css'
import { assets } from '../../assets/assets'
import axios from 'axios'
import { toast } from 'react-toastify'

const Add = ({url}) => {
   
    //const url ="http://localhost:4001";
    const [image,setImage]=useState(false);
    const [data,setData]=useState({
        name:"",
        price:"",
        category:"Fruits",
        description:""
    })
    const onChangeHandler=(event)=>{
        const name=event.target.name;
        const value=event.target.value;
        setData(data=>({...data,[name]:value}))
    }
     const onSubmitHandler=async (event) => {
            event.preventDefault();
            
            const formData=new FormData();
            formData.append("image",image);
            formData.append("name",data.name);
            formData.append("price",data.price);
            formData.append("description",data.description);
            formData.append("category",data.category);   
            
            const response=await axios.post(`${url}/api/food/add`,formData)
            if(response.data.success){
                  setData({
                    name:"",
                    price:"",
                    category:"Fruits",
                    description:""
                  })
                  setImage(false);
                  toast.success(response.data.message)
            }else{
               // console.log("error");
               toast.error(response.data.message)
                

            }
     }

  return (
    <div className='add' style={{"marginTop":"100px"}}>
        <form className='flex-col' onSubmit={onSubmitHandler}>
            <div className="add-img-upload flex-col">
              <p>Upload Image</p>
              <label htmlFor="image">
                <img src={image?URL.createObjectURL(image):assets.upload_area} alt="" />
              </label>
              <input onChange={(e)=>setImage(e.target.files[0])} type="file"  id="image" hidden required/>
            </div>
            <div className="add-product-name  flex-col">
                <p>Product Name</p>
                <input onChange={onChangeHandler} value={data.name} type="text" name="name" placeholder='Type Here' />
            </div>
            <div className="add-product-description flex-col">
                <p>Product Description</p>
                <textarea onChange={onChangeHandler} value={data.description} name="description" rows="10" placeholder='Write description ' required></textarea>
            </div>
            <div className="add-category flex-col">
                <p>Product Category</p>
                <select onChange={onChangeHandler} name="category">
                    <option value="Fruits">Fruits</option>
                    <option value="Vegitables">Vegitables</option>
                    <option value="Grocery">Grocery</option>
                    <option value="Medicine">Medicine</option>
                    <option value="Bakery">Bakery</option>
                    <option value="Dairy Products">Dairy Products</option>
                    <option value="Non-Veg">Non-Veg</option>
                </select>
            </div>
            <div className="add-price flex-col">
                <p>Product Price</p>
                <input onChange={onChangeHandler} value={data.price} type="number" name="price" id="" placeholder='$20' />
            </div>
            <button className='add-btn' type="submit">ADD</button>
        </form>
    </div>
  )
}

export default Add