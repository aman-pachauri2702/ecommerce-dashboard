import { useSelector, useDispatch } from "react-redux";
import React, { useState } from "react";
import avatarImg from "../assets/avatar.jpg";
import Header from "./Header";
import {
  updateAdminPassword,
  updateAdminProfile,
} from "../store/slices/authSlice";

const Profile = () => {
  const { user, loading } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const [editData, setEditData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

  const [avatar, setAvatar] = useState(null);

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });

  const [updatingSection, setUpdatingSection] = useState("");

  const handleProfileChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handleAvatarChange = (e) => {
    setAvatar(e.target.files[0]);
  };

  const updateProfile = () => {
    const formData = new FormData();
    formData.append("name", editData.name);
    formData.append("email", editData.email);
    if (avatar) formData.append("avatar", avatar);

    setUpdatingSection("profile");
    dispatch(updateAdminProfile(formData));
  };

  const updatePassword = () => {
    const formData = new FormData();
    formData.append("currentPassword", passwordData.currentPassword);
    formData.append("newPassword", passwordData.newPassword);
    formData.append("confirmNewPassword", passwordData.confirmNewPassword);

    setUpdatingSection("password");
    dispatch(updateAdminPassword(formData));
  };

  return (
    <main className="flex-1 md:ml-64 p-6 bg-gray-50 min-h-screen overflow-y-auto">
      <Header />

      {/* TITLE */}
      <h1 className="text-2xl font-bold">Profile</h1>
      <p className="text-sm text-gray-600 mb-6">Manage your profile.</p>

      <div className="max-w-4xl mx-auto">

        {/* PROFILE CARD */}
        <div className="bg-white shadow rounded-xl p-6 flex items-center gap-6 mb-6">
          <img
            src={user?.avatar?.url || avatarImg}
            className="w-16 h-16 rounded-full object-cover"
          />

          <div>
            <p className="font-semibold text-lg">
              Name: {user?.name}
            </p>
            <p className="text-gray-600 text-sm">
              Email: {user?.email}
            </p>
            <p className="text-blue-500 text-sm">
              Role: {user?.role}
            </p>
          </div>
        </div>

        {/* UPDATE PROFILE */}
        <div className="bg-white shadow rounded-xl p-6 mb-6">
          <h3 className="font-semibold mb-4">Update Profile</h3>

          <div className="flex gap-4 mb-4">
            <input
              type="text"
              name="name"
              value={editData.name}
              onChange={handleProfileChange}
              className="border px-3 py-2 rounded w-full"
            />

            <input
              type="email"
              name="email"
              value={editData.email}
              onChange={handleProfileChange}
              className="border px-3 py-2 rounded w-full"
            />
          </div>

          <div className="flex items-center justify-between">
            <input type="file" onChange={handleAvatarChange} />

            <button
              onClick={updateProfile}
              className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded transition"
            >
              {loading && updatingSection === "profile"
                ? "Updating..."
                : "Update Profile"}
            </button>
          </div>
        </div>

        {/* UPDATE PASSWORD */}
        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="font-semibold mb-4">Update Password</h3>

          <div className="flex gap-4 mb-4">
            <input
              type="password"
              name="currentPassword"
              value={passwordData.currentPassword}
              onChange={handlePasswordChange}
              placeholder="Current Password"
              className="border px-3 py-2 rounded w-full"
            />

            <input
              type="password"
              name="newPassword"
              value={passwordData.newPassword}
              onChange={handlePasswordChange}
              placeholder="New Password"
              className="border px-3 py-2 rounded w-full"
            />
          </div>

          <input
            type="password"
            name="confirmNewPassword"
            value={passwordData.confirmNewPassword}
            onChange={handlePasswordChange}
            placeholder="Confirm Password"
            className="border px-3 py-2 rounded w-full mb-4"
          />

          <button
            onClick={updatePassword}
            className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded transition"
          >
            {loading && updatingSection === "password"
              ? "Updating..."
              : "Update Password"}
          </button>
        </div>
      </div>
    </main>
  );
};

export default Profile;