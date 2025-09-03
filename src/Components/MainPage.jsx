import React, { useContext } from "react";
import { DataContext } from "./path-to-your-context-file";

const XYZComponent = () => {
  const { resetState } = useContext(DataContext);

  const handleResetClick = () => {
    resetState();
  };

  return (
    <div>
      <button onClick={handleResetClick}>Reset State</button>
    </div>
  );
};

export default XYZComponent;
