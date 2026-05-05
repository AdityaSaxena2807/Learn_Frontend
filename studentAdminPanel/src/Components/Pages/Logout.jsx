import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import ConfirmModal from "../Common/ConfirmModal";
function Logout() {
  const navigate = useNavigate();
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  function handleLogout() {
    localStorage.removeItem("session");
    toast.success("Logged out", {
      style: {
        borderRadius: "10px",
        background: "#333",
        color: "#fff",
      },
    });
    navigate("/login");
  }
  return (
    <>
      <button
        onClick={() => setIsLogoutModalOpen(true)}
        className="rounded-xl px-4 py-2 text-sm font-medium bg-black text-white hover:bg-slate-800 "
      >
        Log Out
      </button>
      <ConfirmModal
        isOpen={isLogoutModalOpen}
        title="Logout"
        message="Are you sure you want to logout?"
        confirmText="Logout"
        cancelText="Cancel"
        onConfirm={handleLogout}
        onCancel={() => setIsLogoutModalOpen(false)}
      />
    </>
  );
}

export default Logout;
