import React, { useEffect, useState } from 'react'
import './list.css'
import axios from 'axios'
import {toast} from 'react-toastify'

const List = ({url}) => {
 // const url="http://localhost:4001";
  const [list,setList]=useState([]);
  const feachList=async () => {
    const response=await axios.get(`${url}/api/food/list`);
    //console.log(response.data);
    
    if(response.data.success){
      setList(response.data.data)
    }else{
      toast.error("Error");
    }
  }
    
  const removeFood=async (foodId) => {
    //console.log(foodId);
    const response= axios.post(`${url}/api/food/remove`,{id:foodId})
    await feachList();
    if((await response).data.success){
      toast.success((await response).data.message);
    }else{
      toast.error("Error")
    }
    
  }

  useEffect(()=>{
 feachList();
  },[])
  return (
    <div className='list'>
      <p>All Food Items List</p>
      <div className="list-table">
        <div className="list-table-format">
          <b>Image</b>
          <b>Name</b>
          <b>Price</b>
          <b>Category</b>
          <b>Action</b>
        </div>
        {list.map((item,index)=>{
          return (
            <div key={index} className="list-table-format">
              <img src={`${url}/images/`+item.image} alt="" />
              <p>{item.name}</p>
              <p>{item.price}</p>
              <p>{item.category}</p>
              <p onClick={()=>removeFood(item._id)}>X</p>
            </div>
          )
        })}
      </div>



    </div>
  )
}

export default List