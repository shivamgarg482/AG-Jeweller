import React, { useContext, useRef, useEffect } from "react";
import { DataContext } from "../Context/cardData";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const SettingsPage = () => {
  const { userData, setUserData } = useContext(DataContext);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setUserData({
      ...userData,
      [name]: value,
    });
  };

  const handleSaveClick = () => {
    const dataToSave = {
      ...userData,
    };
    toast.success("Settings Save");
  };

  return (
    <div className="inputSettings">
      <div>
        <label id="cNameInput">Customer Name:</label>
        <input
          type="text"
          name="uCustomerName"
          placeholder="Customer Name"
          value={userData.uCustomerName}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <label>Address :</label>
        <input
          type="text"
          name="uAddress"
          placeholder="Address"
          value={userData.uAddress}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <label>Phone :</label>
        <input
          type="number"
          name="uPhoneNumber"
          placeholder="Phone Number"
          value={userData.uPhoneNumber}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <label>Email :</label>
        <input
          type="email"
          name="uEmail"
          placeholder="abc@example.com"
          value={userData.uEmail}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <label>HUID:</label>
        <input
          type="text"
          name="uHUID"
          placeholder="HUID"
          value={userData.uHUID}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <label>GWT:</label>
        <input
          type="text"
          name="uGWT"
          placeholder="GWT"
          value={userData.uGWT}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <label>File Name:</label>
        <input
          type="text"
          name="ufileName"
          placeholder="Pdf File Name"
          value={userData.ufileName}
          onChange={handleInputChange}
        />
      </div>
      <Link className="grid place-items-center" to="/">
        <button
          className="border-2 border-black w-[55%] bg-[#E3B448] p-1 grid place-items-center mt-[1rem] font-semibold text-[1.25rem]"
          onClick={handleSaveClick}
        >
          Save 💾
        </button>
      </Link>
    </div>
  );
};

export default SettingsPage;
