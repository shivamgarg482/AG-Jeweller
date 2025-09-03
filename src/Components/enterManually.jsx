import React, { useContext, useEffect, useState } from "react";
import { DataContext } from "../Context/cardData";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
const EnterManually = () => {
  const { addData } = useContext(DataContext);

  const [values, setValues] = useState({
    grossWeight: 0,
    netWeight: 0,
    less: 0,
    rupees: 0,
  });

  useEffect(() => {
    const grossWeightInput = document.getElementById("grossWeightInput");
    const lessInput = document.getElementById("lessInput");
    const netWeightInput = document.getElementById("netWeightInput");
    const rupeesInput = document.getElementById("rupeesInput");
    const saveButton = document.getElementById("enterManuallySaveBtn");

    if (
      grossWeightInput &&
      lessInput &&
      netWeightInput &&
      rupeesInput &&
      saveButton
    ) {
      grossWeightInput.addEventListener("input", updateLessInput);
      lessInput.addEventListener("input", updateLessInput);
      netWeightInput.addEventListener("input", updateLessInput);

      function updateLessInput() {
        const grossWeightValue = parseFloat(grossWeightInput.value) || 0;
        const lessInputValue = parseFloat(lessInput.value) || 0;
        const netWeightValue = parseFloat(netWeightInput.value) || 0;

        if (grossWeightValue > 0) {
          if (event.target === lessInput) {
            netWeightInput.value = (grossWeightValue - lessInputValue).toFixed(
              3
            );
          } else if (event.target === netWeightInput) {
            lessInput.value = (grossWeightValue - netWeightValue).toFixed(3);
          }
        }
      }

      saveButton.addEventListener("click", () => {
        const grossWeightValue = parseFloat(grossWeightInput.value) || 0;
        const netWeightValue = parseFloat(netWeightInput.value) || 0;
        const rupeesValue = parseFloat(rupeesInput.value) || 0;

        // Calculate Less as GWT - NWT if both GWT and NWT are provided
        let lessValue;
        if (grossWeightValue > 0 && netWeightValue > 0) {
          lessValue = (grossWeightValue - netWeightValue).toFixed(3);
        } else {
          lessValue = parseFloat(lessInput.value) || 0;
        }

        // Check if any input value is NaN or less than or equal to zero
        if (
          grossWeightValue === 0 &&
          netWeightValue === 0 &&
          lessValue === 0 &&
          rupeesValue === 0
        ) {
          // console.log(
          //   "At least one input should contain a numeric value greater than zero."
          // );
          toast.error("Not enough data");
        } else {
          setValues({
            ...values,
            grossWeight: parseFloat(grossWeightValue),
            netWeight: parseFloat(netWeightValue),
            less: parseFloat(lessValue),
            rupees: parseFloat(rupeesValue),
          });
          toast.success("Card Added");
        }

        // Clear the input fields
        grossWeightInput.value = "";
        lessInput.value = "";
        netWeightInput.value = "";
        rupeesInput.value = "";
      });
    }
  }, []);
  // const counter = 0;


  useEffect(() => {
    // counter++;
    const areValuesNonZero =
      parseFloat(values.grossWeight) !== 0 ||
      parseFloat(values.netWeight) !== 0 ||
      parseFloat(values.less) !== 0 ||
      parseFloat(values.rupees) !== 0;

    if (areValuesNonZero) {
      addData(values);
    }
  }, [values]);


  // useEffect(() => {
  //   // counter++;
  //   if (
  //     values.grossWeight !== 0 ||
  //     values.grossWeight !== 0 ||
  //     values.grossWeight !== 0 ||
  //     values.grossWeight !== 0
  //   ) {
  //     addData(values);
  //   }
  // }, [values]);

  return (
    <div
      className="hello h-screen w-screen fixed top-0 left-0 right-0 flex justify-center items-center "
    >
      <div
        className="border-2 flex flex-col gap-9  border-black  bg-[rgb(1,151,174)] mb-[2.7rem] w-[80%] h-[75%] p-4  "
        id="enterManuallyInputs"
      >
        <div className=" flex flex-col gap-3 ">
          <input
            className="p-2 py-3 border-2 border-black"
            type="number"
            placeholder="Gross Weight"
            id="grossWeightInput"
          />
          <input
            className="p-2 py-3 border-2 border-black"
            type="number"
            placeholder="Net Weight"
            id="netWeightInput"
          />
          <input
            className="p-2 py-3 border-2 border-black"
            type="number"
            placeholder="Less"
            id="lessInput"
          />
          <input
            className="p-2 py-3 border-2 border-black"
            type="number"
            placeholder="Rupees"
            id="rupeesInput"
          />
        </div>
        <Link
          to={"/"}
          id="enterManuallySaveBtn"
          className="flex flex-col border-2 border-black mt-4 p-2 text-center text-[1.2rem] font-bold bg-[#E3B448] gap-2"
        >
          Save
        </Link>
      </div>
    </div>
  );
};

export default EnterManually;
