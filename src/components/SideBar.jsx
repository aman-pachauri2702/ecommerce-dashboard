import { Package } from "lucide-react";
import { setOpenedComponent, toggleNavbar } from "../store/slices/extraSlice";
import React, { useState } from "react";
import {
  LayoutDashboard,
  ListOrdered,
  Users,
  LogOut,
  MoveLeft,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { logout } from "../store/slices/authSlice";

const SideBar = () => {
  const [activeLink, setActiveLink] = useState(0);

 const links = [
  { icon: <LayoutDashboard size={18} />, title: "Dashboard" },
  { icon: <ListOrdered size={18} />, title: "Orders" },
  { icon: <Package size={18} />, title: "Products" }, // ✅ ADD THIS
  { icon: <Users size={18} />, title: "Users" },
  { icon: <Users size={18} />, title: "Profile" },
];

  const { isNavbarOpened } = useSelector((state) => state.extra);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  if (!isAuthenticated) return <Navigate to="/login" />;

  const handleLogout = () => dispatch(logout());

  return (
    <aside
      className={`${
  isNavbarOpened ? "left-0" : "-left-full"
} fixed w-64 h-full top-0 bg-white shadow-md z-20 p-5 flex flex-col justify-between transition-all duration-300 md:left-0`}
    >
      {/* Top Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Admin Panel
          </h2>

          <MoveLeft
            className="block md:hidden cursor-pointer"
            onClick={() => dispatch(toggleNavbar())}
          />
        </div>

        {/* Menu */}
        <nav className="space-y-2">
          {links.map((item, index) => (
            <button
              key={index}
              onClick={() => {
                setActiveLink(index);
                dispatch(setOpenedComponent(item.title));
              }}
              className={`flex items-center gap-3 w-full px-4 py-2.5 rounded-lg text-sm transition-all duration-200
              ${
                activeLink === index
                  ? "bg-gray-900 text-white shadow-sm"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {item.icon}
              {item.title}
            </button>
          ))}
        </nav>
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="flex items-center justify-center gap-2 w-full bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-lg transition-all duration-200"
      >
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  );
};

export default SideBar;