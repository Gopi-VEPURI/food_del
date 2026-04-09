import {BrowserRouter,Link,Route,Routes} from "react-router-dom";
import './App.css'
import Navbar from './Components/Navbar/Navbar'
import LogIn from './Components/LogInForm/LogIn'
import Registration from './Components/RegistrationForm/Registration'
import Home from './Components/Home/Home';
import Category from './Components/Category';
import Cart from './Components/Cart/Cart';
import Account from './Components/Account/Account';
import MyProfile from './Components/Account/MyProfile/MyProfile';
import Address from './Components/Account/Address/Address';
import PrevOrders from './Components/Account/PrevOrders/PrevOrders';
import LogOut from './Components/Account/LogOut/LogOut';
import Fruits from './Components/Fruits/Fruits';
import Vegitables from './Components/Vegitables/Vegitables';
import Grocery from './Components/Grocery/Grocery';
import DairyProducts from './Components/DairyProducts/DairyProducts';
import NonVeg from './Components/NonVeg/NonVeg';
import Medicine from './Components/Medicine/Medicine';
import Bakery from './Components/Bakery/Bakery';
import ProtectedRoute from './Components/protectedRoute';
import PlaceOrder from './Components/PlaceOrder/PlaceOrder';




const App = () => {
  return (
    <BrowserRouter>
    <div>
    
      <Routes>
       <Route path="/" element ={<LogIn/>}  />
       <Route path="/register" element ={<Registration/>}  />
       <Route path="/nav" element ={<ProtectedRoute element={<Navbar/>}/>} />
       <Route path="/home" element ={<ProtectedRoute element={<Home/>}  />}/>
       <Route path="/category" element ={<ProtectedRoute element={<Category/>}  />}/>
       <Route path="/cart" element ={<ProtectedRoute element={<Cart/>}  />}/>
       <Route path="/account" element ={<ProtectedRoute element={<Account/>}  />}/>
       <Route path="/category/fruits" element ={<ProtectedRoute element={<Fruits/>}/>}  />
       <Route path="/category/vegitables" element ={<ProtectedRoute element={<Vegitables/>}/>}  />
       <Route path="/category/grocery" element={<ProtectedRoute element={<Grocery/>}/>}  />
       <Route path="/category/nonveg" element={<ProtectedRoute element={<NonVeg/>}/>}  />
       <Route path="category/bekary" element ={<ProtectedRoute element={<Bakery/>} />} />
       <Route path="/category/dairyproducts" element ={<ProtectedRoute element={<DairyProducts/>}/>}  />
       <Route path="/category/medicine" element ={<ProtectedRoute element={<Medicine/>}/>}  />
       <Route path="/account/profile" element={<ProtectedRoute element={<MyProfile/>}/>}  />
       <Route path="/account/address" element={<ProtectedRoute element={<Address/>}/>}  />
       <Route path="/account/orders" element ={<ProtectedRoute element={<PrevOrders/>}/>}  />
       <Route path="/placeOrders/orders" element={<ProtectedRoute element={<PlaceOrder/>}/>} />
       <Route path="account/logout" element ={<ProtectedRoute element={<LogOut/>}/>}  />    
      
      </Routes>
    </div>
    </BrowserRouter>
  )
}

export default App

