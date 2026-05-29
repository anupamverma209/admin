import { Routes, Route, Navigate } from "react-router-dom";
import { AuthContext } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Home/Login";
import Products from "./pages/Management/Products";
import Reviews from "./pages/settings/Reviews";
import CMS from "./pages/settings/CMS";
import Coupons from "./pages/Coupons";
import Settings from "./pages/settings/Settings";
import Orders from "./pages/Home/Orders";
import Users from "./pages/Home/Users";
import Unauthorized from "./pages/Unauthorized";
import TransactionPage from "./pages/settings/TransactionPage";
import AddBlog from "./pages/Home/AddBlog";
import Category from "./pages/Management/Category";
import Subcategory from "./pages/Management/Subcategory";
import AddProduct from "./pages/Management/Addproducts";
import AttributeManager from "./pages/Management/AddAttributes";
import CombinationSection from "./components/CombinationSection";
import ProductDetails from "./pages/Management/ProductDetails";
import AddBanner from "./pages/Home/AddBanner";
import Invoice from "./pages/Home/Invoice";
import GetinTouch from "./pages/Home/GetinTouch"


import { useContext } from "react";
import { Toaster } from "react-hot-toast";
import PromoForm from "./pages/Home/Promo";
import TrendingProducts from "./pages/Home/TrendingProducts";
import PincodeForm from "./pages/Management/PincodeForm";
import AdminCustomizationRequests from "./pages/Home/Customization";

function App() {
  const { Admin } = useContext(AuthContext);

  return (
    <>
      {/* Global Toaster */}
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />

      {/* Routes */}
      <Routes>
        {/* Login Route */}
        <Route path="/login" element={!Admin ? <Login /> : <Navigate to="/" />} />

        {/* Admin-Only Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/add-product/:productid" element={<AddProduct />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/add-attribute" element={<AttributeManager />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/users" element={<Users />} />
          <Route path="/transaction" element={<TransactionPage />} />
          <Route path="/cms" element={<CMS />} />
          <Route path="/add-blog" element={<AddBlog />} />
          <Route path="/coupons" element={<Coupons />} />
          <Route path="/Combination-Section" element={<CombinationSection />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/categories" element={<Category />} />
          <Route path="/sub-category" element={<Subcategory />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="/add-banner" element={<AddBanner />} />
          <Route path="/invoice/:id" element={<Invoice />} />
          <Route path="/promo" element={<PromoForm/>}/>
          <Route path="/trending" element={<TrendingProducts/>}/>
          <Route path="/pincode-form" element={<PincodeForm/>}/>
          <Route path="/contact-usdetails" element={<GetinTouch/>}/>
          <Route path="/customize-products" element={<AdminCustomizationRequests/>}/>
        </Route>

        {/* Catch-all Route */}
        <Route path="*" element={<Navigate to={Admin ? "/" : "/login"} />} />
      </Routes>
    </>
  );
}

export default App;
