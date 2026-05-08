
import { useDispatch, useSelector } from "react-redux";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import SideBar from "./components/SideBar";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Dashboard from"./components/Dashboard"
import Orders from"./components/Orders"
import Products from"./components/Products"
import Profile from"./components/Profile"
import Users from"./components/Users"
import { useEffect } from "react";
import { getUser } from "./store/slices/authSlice";
import { fetchAllUsers, getDashboardStats } from "./store/slices/adminSlice";
import { fetchAllProducts } from "./store/slices/productsSlice";
function App() {

const {openedComponent }=useSelector(state=>state.extra); 
const {user,isAuthenticated }=useSelector(state=>state.auth); 
console.log("USER:", user);
console.log("AUTH:", isAuthenticated);
const dispatch=useDispatch();
useEffect(() => {
  const token = localStorage.getItem("token");

  if (token && !isAuthenticated) {   // ✅ ADD THIS CONDITION
    dispatch(getUser());
  }
}, [isAuthenticated]);
useEffect(() => {
  if (isAuthenticated) {
  dispatch(getDashboardStats());
    dispatch(fetchAllProducts());
    dispatch(fetchAllUsers());
  }
}, [isAuthenticated]);
const renderDashboardContent =()=>{
  switch (openedComponent){
    case "Dashboard":
    return  <Dashboard/>;
    
      case "Orders":
        return <Orders/>;
        case "Users":
        return <Users/>;
        case "Profile":
         return <Profile/>;
         case "Products":
          return <Products/>;
          default:
            return<Dashboard/>;

  }
}
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
<Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/password/reset/:token" element={<ResetPassword />} />
        
        {/* Protected Admin Route */}
   <Route
  path="/"
  element={
    isAuthenticated ? (   // ✅ ONLY THIS
    <div className="flex h-screen overflow-hidden">
  <SideBar />

  <main className="flex-1 overflow-y-auto p-4">
    {renderDashboardContent()}
  </main>
</div>
    ) : (
      <Navigate to="/login" replace />
    )
  }
/>
      </Routes>
   <ToastContainer position="top-right" autoClose={3000} />
    </Router>
  );
}

export default App;
