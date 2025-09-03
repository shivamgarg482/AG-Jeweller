import React, { useContext, useEffect, useState } from "react";
import { DataContext } from "./Context/cardData";

const Hello = () => {
  const ScannedData = useContext(DataContext);
  const CardData = ScannedData.data;
  const { removeData } = useContext(DataContext);

    console.log("ScannedData", ScannedData);
    console.log("CardData", CardData);
    console.log("removeData", removeData);

  const [values, setValues] = useState({
    grossWeigth: 0,
    netWeight: 0,
    less: 0,
    rs: 0,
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
        // Get the values from the input fields
        const grossWeightValue = parseFloat(grossWeightInput.value) || 0;
        const lessInputValue = parseFloat(lessInput.value) || 0;
        const netWeightValue = parseFloat(netWeightInput.value) || 0;

        // Check if gross weight is greater than 0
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
          alert(
            "At least one input should contain a numeric value greater than zero."
          );
        } else {
          setValues({
            ...values,
            grossWeigth: parseFloat(grossWeightValue),
            netWeight: parseFloat(netWeightValue),
            less: parseFloat(lessValue),
            rs: parseFloat(rupeesValue),
          });
        }

        // Clear the input fields
        grossWeightInput.value = "";
        lessInput.value = "";
        netWeightInput.value = "";
        rupeesInput.value = "";
        enterManuallyInputs.classList.remove("hidden");
      });
    }
  }, []);
  console.log(values);

  return (
    <div id="enterManuallyInputs">
      <div>
        <input type="number" placeholder="Gross Weight" id="grossWeightInput" />
        <input type="number" placeholder="Net Weight" id="netWeightInput" />
        <input type="number" placeholder="Less" id="lessInput" />
        <input type="number" placeholder="Rupees" id="rupeesInput" />
      </div>
      <div>
        <button id="enterManuallySaveBtn">Save</button>
        <button id="enterManuallyCloseBtn">Close</button>
      </div>
    </div>
  );
};

export default Hello;
