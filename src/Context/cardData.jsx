// import React, { createContext, useState } from "react";

// const DataContext = createContext();

// const DataProvider = (props) => {
//   const [selectedBox, setSelectedBox] = useState("");
//   const [selectedCompany, setSelectedCompany] = useState("PDF");

//   const [userData, setUserData] = useState({
//     uCustomerName: "",
//     uAddress: "",
//     uPhoneNumber: "",
//     uEmail: "",
//     uHUID: "",
//     uGWT: "",
//     ufileName: "",
//   });

//   const [ScannedData, setScannedData] = useState([
//     {
//       grossWeight: 100,
//       netWeight: 10,
//       less: 11,
//       rupees: 123,
//     },
//     {
//       grossWeight: 100,
//       netWeight: 10,
//       less: 11,
//       rupees: 123,
//     },
//     {
//       grossWeight: 100,
//       netWeight: 10,
//       less: 11,
//       rupees: 123,
//     },
//     // {
//     //   grossWeight: 1,
//     //   netWeight: 122,
//     //   less: 1,
//     //   rupees: 221,
//     // },
//     // {
//     //   grossWeight: 1111,
//     //   netWeight: 1,
//     //   less: 1,
//     //   rupees: 123,
//     // },
//     // {
//     //   grossWeight: 1,
//     //   netWeight: 122,
//     //   less: 1,
//     //   rupees: 221,
//     // },
//     // {
//     //   grossWeight: 1111,
//     //   netWeight: 1,
//     //   less: 1,
//     //   rupees: 123,
//     // },
//   ]);

//   // const addData = (data) => {
//   //   setScannedData([...ScannedData, data]);
//   // };
//   const addData = (data) => {
//     // Format the properties to fixed(3) and create a new object
//     const formattedData = {
//       grossWeight: parseFloat(data.grossWeight).toFixed(3),
//       netWeight: parseFloat(data.netWeight).toFixed(3),
//       less: parseFloat(data.less).toFixed(3),
//       rupees: parseFloat(data.rupees).toFixed(3),
//     };

//     // Update the state with the formatted data
//     setScannedData([...ScannedData, formattedData]);
//   };

//   const removeData = (dataIndex) => {
//     const updatedData = ScannedData.filter((_, index) => index !== dataIndex);
//     setScannedData(updatedData);
//   };

//   return (
//     <DataContext.Provider
//       value={{
//         data: ScannedData,
//         addData,
//         removeData,
//         selectedBox,
//         setSelectedBox,
//         userData,
//         setUserData,
//         selectedCompany,
//         setSelectedCompany,
//       }}
//     >
//       {props.children}
//     </DataContext.Provider>
//   );
// };

// export { DataContext, DataProvider };

import React, { createContext, useState } from "react";

const DataContext = createContext();

const DataProvider = (props) => {
  const initialState = {
    selectedBox: "",
    selectedCompany: "PDF",
    userData: {
      uCustomerName: "",
      uAddress: "",
      uPhoneNumber: "",
      uEmail: "",
      uHUID: "",
      uGWT: "",
      ufileName: "",
    },
    scannedData: [
      // {
      //   grossWeight: 100,
      //   netWeight: 10,
      //   less: 11,
      //   rupees: 1232,
      // },
      // {
      //   grossWeight: 100,
      //   netWeight: 10,
      //   less: 11,
      //   rupees: 123,
      // },
      // {
      //   grossWeight: 100,
      //   netWeight: 10,
      //   less: 11,
      //   rupees: 123,
      // },
    ],
  };

  const [state, setState] = useState(initialState);

  const resetState = () => {
    setState(initialState);
  };

  const addData = (data) => {
    const formattedData = {
      grossWeight: parseFloat(data.grossWeight).toFixed(3),
      netWeight: parseFloat(data.netWeight).toFixed(3),
      less: parseFloat(data.less).toFixed(3),
      rupees: parseFloat(data.rupees).toFixed(3),
    };

    setState((prev) => ({
      ...prev,
      scannedData: [...prev.scannedData, formattedData],
    }));
  };

  const removeData = (dataIndex) => {
    const updatedData = state.scannedData.filter(
      (_, index) => index !== dataIndex
    );
    setState((prev) => ({
      ...prev,
      scannedData: updatedData,
    }));
  };

  return (
    <DataContext.Provider
      value={{
        data: state.scannedData,
        addData,
        removeData,
        selectedBox: state.selectedBox,
        setSelectedBox: (value) =>
          setState((prev) => ({ ...prev, selectedBox: value })),
        userData: state.userData,
        setUserData: (value) =>
          setState((prev) => ({ ...prev, userData: value })),
        selectedCompany: state.selectedCompany,
        setSelectedCompany: (value) =>
          setState((prev) => ({ ...prev, selectedCompany: value })),
        resetState,
      }}
    >
      {props.children}
    </DataContext.Provider>
  );
};

export { DataContext, DataProvider };
