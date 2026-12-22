import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import App from "./App";
import store from "./Store";

// Find the root element in the HTML page and render the React app inside it.
ReactDOM.createRoot(document.getElementById("root")).render(
  // Enable extra development checks for React components.
  <React.StrictMode>
    {/* Make the Redux store available to the app and its child components. */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);