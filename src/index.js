import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

//React v18
//import ReactDOM from "react-dom/client";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

//// React v17
//// import ReactDOM from "react-dom";

//ReactDOM.render(
//  <React.StrictMode>
//    <App />
//  </React.StrictMode>,
//  document.getElementById("root")
//);
