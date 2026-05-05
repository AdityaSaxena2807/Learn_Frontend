import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
function Register() {
  const navigate = useNavigate();
  const [fetchedData, setFetchedData] = useState([]);
  const [confirmPass, setConfirmPass] = useState("");
  const [userData, setUserData] = useState({
    email: "",
    password: "",
    role: "student",
  });

  const handlefetch = async () => {
    try {
      const response = JSON.parse(localStorage.getItem("userDetails"));

      if (response?.users) {
        setFetchedData(response.users);
      } else {
        setFetchedData([]);
      }
    } catch (error) {
      console.error("Error message: ", error?.message);
      console.error("Error status: ", error?.response?.status);
      console.error("Error data: ", error?.response?.data);
      setFetchedData([]);
    }
  };

  const handleAdd = async () => {
    try {
      if (!userData.email.trim() || !userData.password.trim()) {
        toast.error("Email and Password are required", {
          style: {
            borderRadius: "10px",
            background: "#333",
            color: "#fff",
          },
        });
        return;
      }
      if (userData.password !== confirmPass) {
        toast.error("Passwords do not match!!", {
          style: {
            borderRadius: "10px",
            background: "#333",
            color: "#fff",
          },
        });
        return;
      }
      const existingData =
        JSON.parse(localStorage.getItem("userDetails")) || {};

      const usersArray = existingData?.users || [];

      const newId = usersArray.length
        ? usersArray[usersArray.length - 1].id + 1
        : 1;

      const newUser = {
        id: newId,
        email: userData.email.trim(),
        password: userData.password.trim(),
        role: userData.role,
      };

      const updatedData = {
        ...existingData,
        users: [...usersArray, newUser],
      };

      localStorage.setItem("userDetails", JSON.stringify(updatedData));

      setFetchedData(updatedData.users);

      setUserData({
        email: "",
        password: "",
        role: "student",
      });

      toast.success("User added successfully", {
        style: {
          borderRadius: "10px",
          background: "#333",
          color: "#fff",
        },
      });
      navigate("/login");
    } catch (error) {
      console.error("Error message: ", error?.message);
      console.error("Error status: ", error?.response?.status);
      console.error("Error data: ", error?.response?.data);
    }
  };

  useEffect(() => {
    handlefetch();
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 to-slate-300 p-6">
      <div className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow-lg">
        <h2 className="mb-6 text-2xl font-bold text-slate-800">
          Register User
        </h2>

        <div className="space-y-4">
          <div className="block text-sm font-medium text-slate-700 mb-2">
            Email
          </div>
          <input
            value={userData.email}
            type="text"
            placeholder="Enter Email"
            onChange={(e) => {
              setUserData((prev) => ({
                ...prev,
                email: e.target.value,
              }));
            }}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
          <div className="block text-sm font-medium text-slate-700 mb-2">
            Password
          </div>
          <input
            value={userData.password}
            type="password"
            placeholder="Enter Password"
            onChange={(e) => {
              setUserData((prev) => ({
                ...prev,
                password: e.target.value,
              }));
            }}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
          <div className="block text-sm font-medium text-slate-700 mb-2">
            Confirm Password
          </div>
          <input
            value={confirmPass}
            type="password"
            placeholder="Confirm Password"
            onChange={(e) => setConfirmPass(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
          <button
            onClick={handleAdd}
            className="w-full rounded-lg bg-black px-4 py-3 font-medium text-white transition hover:bg-slate-800 active:scale-[0.98]"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

export default Register;
