import React, { useContext, useEffect, useRef } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import { Link, useNavigate } from "react-router-dom";
import { DataContext } from "../Context/cardData";

import toast from "react-hot-toast";

const QrScanner = () => {
  const navigate = useNavigate();
  const { selectedCompany, addData } = useContext(DataContext);

  const html5QrcodeScannerRef = useRef(null);

  const noCompany = (str) => {
    if (html5QrcodeScannerRef.current) {
      html5QrcodeScannerRef.current.clear();
      navigate("/");
    }
    alert(str);
  };

  console.log("ghhh");

  // company functions
  function suryaPlanFunction(str) {
    const strArray = str?.replace(/\s+/g, " ").trim();
    let value = "";
    for (let i = strArray.length - 1; i >= 0; i--) {
      if (strArray[i] !== "G") {
        value += strArray[i];
      } else if (strArray[i] === "G") {
        break;
      }
    }
    const grossWeight = parseFloat(value.split("").reverse().join(""));

    if (typeof grossWeight === "number") {
      const obj = {
        grossWeight: parseFloat(grossWeight),
        netWeight: parseFloat(grossWeight),
        less: 0,
        rupees: 0,
      };

      addData(obj);
      if (html5QrcodeScannerRef.current) {
        html5QrcodeScannerRef.current.clear();
        navigate("/");
      }
      toast.success("Entry Added Successfully");
    } else {
      let message = "CODE FORMAT IS WRONG" + str;
      if (html5QrcodeScannerRef.current) {
        html5QrcodeScannerRef.current.clear();
        navigate("/");
      }
      alert(message);
    }
  }

  // function suryaPlanFunction(str) {
  //   console.log(str);
  //   const strArray = str.replace(/\s+/g, " ").trim().split(" ");
  //   const suryaPlanGross = strArray[2];

  //   if (strArray[0] === "CODE" && isNaN(strArray[1])) {
  //     const suryaPlainFunctionGross = suryaPlanGross.replace(/G/g, "");
  //     if (!isNaN(suryaPlainFunctionGross)) {
  //       const obj = {
  //         grossWeight: parseFloat(suryaPlainFunctionGross),
  //         netWeight: parseFloat(suryaPlainFunctionGross),
  //         less: 0,
  //         rupees: 0,
  //       };
  //       console.log(obj, "obj");
  //       addData(obj);
  //       if (html5QrcodeScannerRef.current) {
  //         html5QrcodeScannerRef.current.clear();
  //         navigate("/");
  //       }
  //       toast.success("Entry Added Successfully");
  //     } else {
  //       let message = "CODE FORMAT IS WRONG" + str;
  //       if (html5QrcodeScannerRef.current) {
  //         html5QrcodeScannerRef.current.clear();
  //         navigate("/");
  //       }
  //       alert(message);
  //     }
  //   } else {
  //     let message = "CODE FORMAT IS WRONG" + str;
  //     if (html5QrcodeScannerRef.current) {
  //       html5QrcodeScannerRef.current.clear();
  //       navigate("/");
  //     }
  //     alert(message);
  //   }
  // }

  function vkFunction(str) {
    const strArray = str.replace(/\s+/g, " ").trim().split(" ");
    if (!isNaN(strArray[1]) && !isNaN(strArray[2]) && !isNaN(strArray[3])) {
      const vkGross = parseFloat(strArray[1]);
      const vkNet = parseFloat(strArray[2]);
      const vkRs = parseFloat(strArray[3]);
      const vkLess = vkGross - vkNet;

      const obj = {
        grossWeight: vkGross,
        netWeight: vkNet,
        less: vkLess,
        rupees: vkRs,
      };
      addData(obj);
      if (html5QrcodeScannerRef.current) {
        html5QrcodeScannerRef.current.clear();
        navigate("/");
      }
      toast.success("Entry Added Successfully");
    } else {
      let message = "CODE FORMAT IS WRONG" + str;
      if (html5QrcodeScannerRef.current) {
        html5QrcodeScannerRef.current.clear();
        navigate("/");
      }
      alert(message);
    }
  }
  function pehalFunction(str) {
    // Company-2 202304210188 5.504 4.955 589.00FNBL71451AL137 20
    const strArray = str.replace(/\s+/g, " ").trim().split(" ");

    if (!isNaN(strArray[1]) && !isNaN(strArray[2]) && !isNaN(strArray[3])) {
      const pehalGross = parseFloat(strArray[1]);
      const pehalNet = parseFloat(strArray[2]);
      const pehalRs = parseFloat(strArray[3]);
      const pehalLess = pehalGross - pehalNet;
      const obj = {
        grossWeight: pehalGross,
        netWeight: pehalNet,
        less: pehalLess,
        rupees: pehalRs,
      };
      addData(obj);
      if (html5QrcodeScannerRef.current) {
        html5QrcodeScannerRef.current.clear();
        navigate("/");
      }
      toast.success("Entry Added Successfully");
    } else {
      let message = "CODE FORMAT IS WRONG" + str;
      if (html5QrcodeScannerRef.current) {
        html5QrcodeScannerRef.current.clear();
        navigate("/");
      }
      alert(message);
    }
  }

  
function dsaFunction(str) {
  // Split by spaces/tabs, remove empty values
  const parts = str.split(/\s+/).filter(Boolean);

  try {
    const grossWeight = parseFloat(parts[1]); // 2.765
    const netWeight = parseFloat(parts[3]);   // 2.588
    const rupees = parseFloat(parts[4]);      // 177

    if (isNaN(grossWeight) || isNaN(netWeight) || isNaN(rupees)) {
      throw new Error("Invalid format");
    }

    const obj = {
      grossWeight,
      netWeight,
      less: grossWeight - netWeight, // auto calc
      rupees,
    };

    addData(obj);
    if (html5QrcodeScannerRef.current) {
      html5QrcodeScannerRef.current.clear();
      navigate("/");
    }
    toast.success("DSA Entry Added");
  } catch (err) {
    let message = "CODE FORMAT IS WRONG " + str;
    if (html5QrcodeScannerRef.current) {
      html5QrcodeScannerRef.current.clear();
      navigate("/");
    }
    alert(message);
  }
}

function emrodFunction(str) {
  // Split by spaces or tabs, filter empty values
  const parts = str.split(/\s+/).filter(Boolean);

  try {
    const grossWeight = parseFloat(parts[5]); // 9.730
    const rupees = parseFloat(parts[8]);      // 152
    const netWeight = parseFloat(parts[11]);  // 9.603

    if (isNaN(grossWeight) || isNaN(netWeight) || isNaN(rupees)) {
      throw new Error("Invalid format");
    }

    const obj = {
      grossWeight,
      netWeight,
      less: grossWeight - netWeight,
      rupees,
    };

    addData(obj);
    if (html5QrcodeScannerRef.current) {
      html5QrcodeScannerRef.current.clear();
      navigate("/");
    }
    toast.success("Emrod Entry Added");
  } catch (err) {
    let message = "CODE FORMAT IS WRONG " + str;
    if (html5QrcodeScannerRef.current) {
      html5QrcodeScannerRef.current.clear();
      navigate("/");
    }
    alert(message);
  }
}



  function tatavFunction(str) {
    //Company - 4 GPP3,20K,4.8,4.684,,,,,,
    const strArray = str.replace(/\s+/g, " ").trim();
    const trimStr = strArray.replace(/^,+/g, "").replace(/,+$/g, "").split(",");

    if (
      isNaN(trimStr[0]) &&
      isNaN(trimStr[1]) &&
      !isNaN(trimStr[2]) &&
      !isNaN(trimStr[3])
    ) {
      const tatavGross = parseFloat(trimStr[2]);
      const tatavNet = parseFloat(trimStr[3]);
      const tatavLess = tatavGross - tatavNet;
      const obj = {
        grossWeight: tatavGross,
        netWeight: tatavNet,
        less: tatavLess,
        rupees: 0,
      };
      addData(obj);
      if (html5QrcodeScannerRef.current) {
        html5QrcodeScannerRef.current.clear();
        navigate("/");
      }
      toast.success("Entry Added Successfully");
    } else {
      let message = "CODE FORMAT IS WRONG" + str;
      if (html5QrcodeScannerRef.current) {
        html5QrcodeScannerRef.current.clear();
        navigate("/");
      }
      alert(message);
    }
  }

  function suryaFunction(data) {
    const qrData = data.replace(/\s+/g, " ").trim();
    const firstWord = data.split(" ");

    if (firstWord[0] === "CODE") {
      const matches = qrData.match(/G(\d+(\.\d*)?)N([\d.]+).*?RS([\d.]+)/);

      if (matches) {
        const obj = {
          grossWeight: parseFloat(matches[1]),
          netWeight: parseFloat(matches[3]),
          less: parseFloat(matches[1]) - parseFloat(matches[3]),
          rupees: parseFloat(matches[4]),
        };
        addData(obj);
        if (html5QrcodeScannerRef.current) {
          html5QrcodeScannerRef.current.clear();
          navigate("/");
        }
        toast.success("Entry Added Successfully");
      } else {
        let message = "CODE FORMAT IS WRONG" + data;
        if (html5QrcodeScannerRef.current) {
          html5QrcodeScannerRef.current.clear();
          navigate("/");
        }
        alert(message);
      }
    } else {
      let message = "CODE FORMAT IS WRONG" + data;
      if (html5QrcodeScannerRef.current) {
        html5QrcodeScannerRef.current.clear();
        navigate("/");
      }
      alert(message);
    }
  }

  const onScanSuccess = (result) => {
    // console.log(`Scanned data: ${decodedText}`);
    if (selectedCompany === "PDF") {
      noCompany(result);
    } else if (selectedCompany === "SuryaPlan") {
      suryaPlanFunction(result);
    } else if (selectedCompany === "VK") {
      vkFunction(result);
    } else if (selectedCompany === "Surya") {
      suryaFunction(result);
    } else if (selectedCompany === "Tatav") {
      tatavFunction(result);
    } else if (selectedCompany === "Pehal") {
      pehalFunction(result);
    }
      else if (selectedCompany === "Dsa") {
      dsaFunction(result);
    } else if (selectedCompany === "Emrod") {
      emrodFunction(result);
    }
  };

  const onScanFailure = (error) => {
    console.error("Scan error:", error);
  };

  useEffect(() => {
    const initializeScanner = () => {
      html5QrcodeScannerRef.current = new Html5QrcodeScanner("reader", {
        fps: 10,
        qrbox: 250,
        useBarCodeDetectorIfSupported: true,
        rememberLastUsedCamera: true,
        aspectRatio: 4 / 3,
        showTorchButtonIfSupported: true,
        showZoomSliderIfSupported: true,
        defaultZoomValueIfSupported: 2,
      });

      html5QrcodeScannerRef.current.render(onScanSuccess, onScanFailure);
    };

    initializeScanner(); // Initialize the scanner on component mount

    return () => {
      // Cleanup: Stop the scanner and clear it when the component unmounts
      if (html5QrcodeScannerRef.current) {
        html5QrcodeScannerRef.current.clear();
      }
    };
  }, []);

  return (
    <div className="qrScanner">
      <div id="reader"></div>
      <Link
        onClick={() => alert("Unable to read qr code")}
        className="font-bold border-[2px] border-black p-1"
        to={"/"}
      >
        Close Scanner
      </Link>
    </div>
  );
};

export default QrScanner;
