
import './Account.css';
import Address from './Address/Address';
import LogOut from './LogOut/LogOut';
import MyProfile from './MyProfile/MyProfile';
import PrevOrders from './PrevOrders/PrevOrders';
import  {useState} from 'react';

const Account = () => {
  const [activeSection, setActiveSection] = useState('Profile'); 
  const handleSectionChange = (section) => {
    setActiveSection(section);
  };
   
    return (
      <div className="accountContainer" style={{"display":"flex"}}>
    <div className="accountPage">
      <div className="profile" style={{"marginLeft":"10px"}}>
        <img style={{"width":"420px","height":"350px","borderRadius":"50%","cursor":"pointer","marginLeft":"20px","marginTop":"10px"}} className="accIcon" src="/src/assets/accountProfile.jpeg" alt="Profile" />
        <button style={{"display":"block","borderRadius":"50px","font-size":"60px","padding": "18px 100px","margin-top":" 25px"," border-radius":" 50px","background-color":" green","margin-left":" 35px","cursor":"pointer"}} className="accBtn" onClick={()=>handleSectionChange('Profile')}>Profile</button>
      </div>
      <div className="manageAddress">
        <img style={{"width":"420px","height":"350px","borderRadius":"50%","cursor":"pointer","marginLeft":"20px","marginTop":"10px"}}className="accIcon" src="/src/assets/addressIconAcc.png" alt="Manage Address" />
        <button className="accBtn" style={{"display":"block","borderRadius":"50px","font-size":"60px","padding": "18px 100px","margin-top":" 25px"," border-radius":" 50px","background-color":" green","margin-left":" 35px","cursor":"pointer"}} onClick={()=>handleSectionChange('Manage Address')}>Manage Address</button>
      </div>
      <div className="previousOrders">
        <img style={{"width":"420px","height":"350px","borderRadius":"50%","cursor":"pointer","marginLeft":"20px","marginTop":"10px"}}className="accIcon" src="/src/assets/previousOrdersIconAcc.jpeg" alt="Previous Orders" />
        <button style={{"display":"block","borderRadius":"50px","font-size":"60px","padding": "18px 100px","margin-top":" 25px"," border-radius":" 50px","background-color":" green","margin-left":" 35px","cursor":"pointer"}} className="accBtn" onClick={()=>handleSectionChange('PrevOrders')}>Previous Orders</button>
      </div>
      <div className="logOut">
        <img style={{"width":"420px","height":"350px","borderRadius":"50%","cursor":"pointer","marginLeft":"20px","marginTop":"10px"}}
         className="accIcon" src="/src/assets/logOutIcon.jpeg" alt="Log Out" />
        <button style={{"font-size":"60px","padding": "18px 100px","margin-top":" 25px","background-color":" green","margin-left":" 35px","cursor":"pointer","display":"block","borderRadius":"50px"}} className="accBtn"  onClick={()=>handleSectionChange('Log Out')}>Log Out</button>
      </div> 
    </div>
      <div className="content" style={{"marginTop":"20px"}}>
          {activeSection === 'Profile' && <MyProfile />}
          {activeSection === 'Manage Address' && <Address />}
          {activeSection === 'PrevOrders' && <PrevOrders />}
          {activeSection === 'Log Out' && <LogOut />}
        </div>
    </div>
  );
};

export default Account;
