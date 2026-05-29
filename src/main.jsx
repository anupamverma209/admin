// main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import './index.css'; 
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CategoryProvider } from "./context/CategoryContext";
import { SubcategoryProvider } from "./context/SubcategoryContext";
import { ProductProvider } from "./context/ProductContext";
import { AttributeProvider } from "./context/AttributeContext";


ReactDOM.createRoot(document.getElementById("root")).render(


<React.StrictMode>
  <BrowserRouter>
    <AuthProvider>
      <CategoryProvider>
        <SubcategoryProvider>
          <ProductProvider>
            <AttributeProvider>
              <App />
            </AttributeProvider>
          </ProductProvider>
        </SubcategoryProvider>
      </CategoryProvider>
    </AuthProvider>
  </BrowserRouter>
</React.StrictMode>


);
