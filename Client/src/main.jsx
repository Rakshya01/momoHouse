import { BrowserRouter } from "react-router-dom";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import AuthProvider from "./Content/AuthProvider.jsx";
import { CartProvider } from "./Content/CartProvider.jsx";
import { Auth0Provider } from "@auth0/auth0-react";

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <CartProvider>
      <BrowserRouter>
        <Auth0Provider
          domain="dev-hb6gqzbmehh30lqa.us.auth0.com"
          clientId="oTA69gM4hD0fDHwlXsnacOJI2JZIQ2cG"
          authorizationParams={{
            redirect_uri: window.location.origin,
          }}
        >
          <App />
        </Auth0Provider>
      </BrowserRouter>
    </CartProvider>
  </AuthProvider>
);
