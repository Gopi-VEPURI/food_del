
import addressModel from "../Models/addressModel.js";

const userAddress = async (req, res) => {
  const { name, fatherName, doorNo, landMark, street, city, district, state, pincode, mobileNo } = req.body;
  console.log(req.body.name, req.body.city, req.body.mobileNo);

  try {
    const newAddress = new addressModel({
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
    });

    const { userId } = req.body;
    if (userId) {
      newAddress.userId = userId; 
    }

    await newAddress.save();

    return res.json({
      success: true,
      message: "Address Saved Successfully",
      address: newAddress,
    });
    
  } catch (error) {
    
    console.log(error);
    return res.json({
      success: false,
      message: "Failed To Add Address",
    });
  }
};

const getUserAddress = async (req, res) => {
  try {
    const { userId } = req.body; 
    const addresses = await addressModel.find({ userId });

    return res.json({
      success: true,
      addresses,
    });
  } catch (error) {
    console.log(error);
    return res.json({
      success: false,
      message: "Failed to fetch addresses",
    });
  }
};



export { userAddress,getUserAddress}
