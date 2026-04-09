import { useState } from 'react'
import { catData } from '../Data/category'
import Fruits from './Fruits/Fruits'
import Vegitables from './Vegitables/Vegitables'
import Grocery from './Grocery/Grocery'
import DairyProducts from './DairyProducts/DairyProducts'
import Bakery from './Bakery/Bakery'
import Medicine from './Medicine/Medicine'
import NonVeg from './NonVeg/NonVeg'
import Home from './Home/Home'
//import './Category.css'



const Category = () => {
    const [selectedCategory, setselectedCategory] = useState(null)

    const handlecategory = (category) =>{
        console.log(category)
        setselectedCategory(category)
    }

    const renderCategoryComponent = (category)  =>{
        switch (category) {
            case "Fruits":
                return <Fruits /> 
            case "Vegitables":
                return <Vegitables />
            case "Grocery":
                return <Grocery/>
            case "DairyProducts":
                return <DairyProducts/>
            case "Bakery":
                return <Bakery/>
            case "Medicine" :
                return <Medicine/>
            case "NonVeg" :
                return <NonVeg/>
            case "Home" :
                return <Home/>

                
            default:
                return null
        }    
    }
  return (
    <div className='foodDisplaySection' style={{"display":"flex",}}> 
    <div className='catproSection' style={{}}>
        {
            catData.map((item)=>{
            
                return(
                    <>
                    <div className='catimgBox' onClick={()=> handlecategory(item.category)} style={{"display":"flex","padding":"20px","width":"100%","alignItems":"center","marginLeft":"10px","gap":"30px"}}>
                        <img className='catproImage' style={{"width" : "300px", "height":'300px' , "borderRadius": "40%","cursor":"pointer","gap":"40px"}} src={item.image} alt=''/>
                        <h2 style={{"cursor":"pointer","fontSize":"60px"}}>{item.name}</h2>    
                    </div>
                    </>

                )

            })
        }
    </div>

        <div className="categoryContent">
                {selectedCategory && renderCategoryComponent(selectedCategory)}
            </div>
    </div>
  )
}

export default Category

