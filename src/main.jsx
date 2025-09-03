import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

import ProjectRouting from "./Routing/ProjectRouting";
import Hello from "./hello";

ReactDOM.createRoot(document.getElementById("root")).render(
  // <React.StrictMode>
  //   <MainPage/>
  // </React.StrictMode>,
  <ProjectRouting />
  // <Hello />
);
