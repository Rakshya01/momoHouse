import { Routes, Route } from "react-router-dom";
import Register from "./Components/Register";
import Login from "./Components/Login";
import Home from "./Components/Home";
import Contact from "./Components/Contact";
import About from "./Components/About";
import Pagenotfound from "./Components/Pagenotfound";
import Navbar from "./Navigatiion/Navbar";
import Userprofile from "./Components/Userprofile";
import AdminDashboard from "./Components/Admin/Dashboard/AdminDashboard";
import Menu from "./Components/Menu";
import ProductManagement from "./Components/Admin/Dashboard/ProductManagement";
import UserManagement from "./Components/Admin/Dashboard/UserManagement";
import ProtectedRoutes from "./Components/ProtectedRoutes";
import { useContext } from "react";
import { AuthContext } from "./Content/AuthProvider";
import Edit from "./Components/Admin/Dashboard/Edit.JSX";
import CartPage from "./Components/CartPage";
import ProductDescription from "./Components/ProductDescription";
import Payment from "./Components/Payment/Payment";
import Success from "./Components/Payment/Success";
import Failure from "./Components/Payment/Failure";
import Service from "./Components/Service";
import AllergyAdvice from "./Components/AllergyAdvice";
import Footer from "./Components/Footer";

function App() {
  const { user } = useContext(AuthContext);
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/allergyadvice" element={<AllergyAdvice />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cartpage" element={<CartPage />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/success" element={<Success />} />
        <Route path="/failure" element={<Failure />} />
        <Route
          path="/productdescription/:id"
          element={<ProtectedRoutes component={<ProductDescription />} />}
        />

        <Route
          path="/menu"
          element={<ProtectedRoutes component={<Menu />} />}
        />
        <Route path="/userprofile" element={<Userprofile />} />
        {user?.role === "admin" && user && (
          <Route path="/admin" element={<AdminDashboard />}>
            <Route path="productmanagement" element={<ProductManagement />} />
            <Route path="edit" element={<Edit />} />
            <Route path="usermanagement" element={<UserManagement />} />
            <Route index element={<UserManagement />} />
          </Route>
        )}
        <Route path="*" element={<Pagenotfound />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
