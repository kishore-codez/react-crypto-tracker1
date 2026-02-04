import React from "react";
import ReactDOM from "react-dom";
import "./index.css";
import App from "./App";
import "react-alice-carousel/lib/alice-carousel.css";
import CryptoContext from "./CryptoContext";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { UserProvider } from "./UserContext";

ReactDOM.render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId="30669926265-bpfgv6jtngh8eo66dkdirbel3unkg1is.apps.googleusercontent.com">
      <CryptoContext>
        <UserProvider>
          <App />
        </UserProvider>
      </CryptoContext>
    </GoogleOAuthProvider>
  </React.StrictMode>,
  document.getElementById("root")
);
