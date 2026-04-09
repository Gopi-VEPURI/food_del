import {useState} from 'react'
import './Navbar.css'
import Home from '../Home/Home'
import Category from '../Category'
import Cart from '../Cart/Cart'
import Account from '../Account/Account'


const Navbar = () => {

    const [activeSection, setActiveSection] = useState('home'); 
    const handleSectionChange = (section) => {
      setActiveSection(section);
    };
  
    return (
      <> 
      <div>
        <header className="header">
          <div className="navImage">
            <img src="/src/assets/navbarhome.jpeg"/>
          <button onClick={() => handleSectionChange('home')}>Home</button>
          </div>
          <div className="navImage">
          <img src="/src/assets/navbarcategory.png"/>
          <button onClick={() => handleSectionChange('category')}>Category</button>
          </div>
          <div className="navImage">
          <img src="/src/assets/navbarcart.png"/>
          <button onClick={() => handleSectionChange('cart')}>Cart</button>
          </div>
          <div className="navImage">
          <img src="/src/assets/navbaraccount.png"/>
          <button onClick={() => handleSectionChange('account')}>Account</button>
          </div>
        </header>
  
        <div className="content">
          {activeSection === 'home' && <Home />}
          {activeSection === 'category' && <Category />}
          {activeSection === 'cart' && <Cart />}
          {activeSection === 'account' && <Account />}
        </div>
      </div>
      </>
    );
  };
  
  export default Navbar;
  