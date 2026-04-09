import axios from "axios";
import { useState } from "react";

const Address = () => {
  const [address, setAddress] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [geolocationAddress, setGeolocationAddress] = useState(null); 
  const [isLocationConfirmed, setIsLocationConfirmed] = useState(false); 

  const handleSubmit = async (event) => {
    event.preventDefault();

    const name = event.target.name.value;
    const fatherName = event.target.fatherName.value;
    const doorNo = event.target.doorNo.value;
    const landMark = event.target.landMark.value;
    const street = event.target.street.value;
    const city = event.target.city.value;
    const district = event.target.district.value;
    const state = event.target.state.value;
    const pincode = event.target.pincode.value;
    const mobileNo = event.target.mobileNo.value;

    const userAddress = {
      name,
      fatherName,
      doorNo,
      landMark,
      street,
      city,
      district,
      state,
      pincode,
      mobileNo,
    };

    setAddress(userAddress);  
    console.log(userAddress);
    
    const response = await axios.post("http://localhost:4001/api/address/address", userAddress);
    if (response.data.success) {
      console.log(response.data.userAddress);
      localStorage.setItem("address", JSON.stringify(userAddress));
    }
  };

  const handleCurrentLocation = async () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;
        console.log("Latitude: ", latitude, "Longitude: ", longitude);
        const apiKey = "31eb4f1a6609457b9e1333f09496ebfd"; // Replace with your actual Geoapify API key
        const geocodeUrl = `https://api.geoapify.com/v1/geocode/reverse?lat=${latitude}&lon=${longitude}&apiKey=${apiKey}`;

        try {
          const response = await axios.get(geocodeUrl);
          console.log(response.data.features[0].properties);

          if (response.data && response.data.features && response.data.features.length > 0) {
            const result = response.data.features[0].properties;

            const userLocation = {
              landMark: result.suburb || "", // 'suburb' or 'neighbourhood' as landMark
              street: result.address_line1 || "", // 'address_line1' is often used as the street
              city: result.city || "", // The city from the response
              district: result.district || "", // The district is available as 'district'
              state: result.state || "", // The state is available as 'state'
              pincode: result.postcode || "", // The postal code is available as 'postcode'
            };

            setGeolocationAddress(userLocation);
            console.log(userLocation);
          } else {
            console.log("No address found for the current location. You Need To Enter Manually!!!!");
          }
        } catch (error) {
          console.log("Error fetching geolocation:", error);
        }
      });
    } else {
      console.log("Geolocation is not supported by this browser.");
    }
  };

  const handleConfirmLocation = async () => {
    if (geolocationAddress) {
      setAddress((prevState) => ({
        ...prevState,
        ...geolocationAddress,
      }));
      setIsLocationConfirmed(true);
      console.log("Confirmed location:", geolocationAddress);

      const response = await axios.post("http://localhost:4001/api/address/address", geolocationAddress);
      if (response.data.success) {
        console.log(response.data.userAddress);
        localStorage.setItem("address", JSON.stringify(geolocationAddress));
      }
    }
  };

  return (
    <div className="address" style={{"alignItems":"center"}}>
      {address && (
        <div className="saved-address" style={{"alignItems":"center"}}>
          <h2 >Saved Address</h2>
          <p>
            <strong>Name: </strong> {address.name}
            <br />
            <strong>Father Name: </strong> {address.fatherName}
            <br />
            <strong>Door No: </strong> {address.doorNo}
            <br />
            <strong>LandMark: </strong> {address.landMark}
            <br />
            <strong>Street: </strong> {address.street}
            <br />
            <strong>City: </strong> {address.city}
            <br />
            <strong>District: </strong> {address.district}
            <br />
            <strong>State: </strong> {address.state}
            <br />
            <strong>Pin Code: </strong> {address.pincode}
            <br />
            <strong>Mobile No: </strong> {address.mobileNo}
          </p>
        </div>
      )}

      <button onClick={() => setIsFormVisible(!isFormVisible)}>
        {isFormVisible ? "Hide Form" : "Add Address Manually"}
      </button>
      <button onClick={handleCurrentLocation}>Use Current Location</button>

      {geolocationAddress && !isLocationConfirmed && (
        <div className="geolocation-display">
          <h3>Detected Location</h3>
          <p>
            <strong>Street: </strong> {geolocationAddress.street || "Not Available"}
            <br />
            <strong>City: </strong> {geolocationAddress.city || "Not Available"}
            <br />
            <strong>District: </strong> {geolocationAddress.district || "Not Available"}
            <br />
            <strong>State: </strong> {geolocationAddress.state || "Not Available"}
            <br />
            <strong>Pin Code: </strong> {geolocationAddress.pincode || "Not Available"}
          </p>
          <button onClick={handleConfirmLocation}>Confirm Location</button>
        </div>
      )}

      {isFormVisible && (
        <form onSubmit={handleSubmit}>
          <h1>Address</h1>
          <div className="field">
            <label htmlFor="name">Name: </label>
            <input type="text" placeholder="Enter Your Name" name="name" id="name" required />
          </div>
          <div className="field">
            <label htmlFor="fatherName">Father Name: </label>
            <input type="text" placeholder="Enter Your Father Name" name="fatherName" id="fatherName" required />
          </div>
          <div className="field">
            <label htmlFor="doorNo">Door No: </label>
            <input type="number" placeholder="Door No" name="doorNo" id="doorNo" required />
          </div>
          <div className="field">
            <label htmlFor="landMark">LandMark: </label>
            <input type="text" placeholder="LandMark" name="landMark" id="landMark" required />
          </div>
          <div className="field">
            <label htmlFor="street">Street: </label>
            <input type="text" placeholder="Street" name="street" id="street" required />
          </div>
          <div className="field">
            <label htmlFor="city">City: </label>
            <input type="text" name="city" placeholder="City" id="city" required />
          </div>
          <div className="field">
            <label htmlFor="district">District: </label>
            <input type="text" name="district" placeholder="District" id="district" required />
          </div>
          <div className="field">
            <label htmlFor="state">State: </label>
            <input type="text" name="state" placeholder="State" id="state" required />
          </div>
          <div className="field">
            <label htmlFor="mobileNo">Mobile No: </label>
            <input type="number" name="mobileNo" placeholder="Mobile Number" id="mobileNo" maxLength={10} required />
          </div>
          <div className="field">
            <label htmlFor="pincode">Pin Code: </label>
            <input type="number" name="pincode" placeholder="Pin Code" id="pincode" maxLength={6} required />
          </div>
          <div className="submit">
            <button type="submit">Save Address</button>
          </div>
        </form>
      )}
    </div>
  );
};

export default Address;
