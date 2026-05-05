import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
function Login() {
  const navigate = useNavigate();
  const [info, setInfo] = useState({
    email: "",
    password: "",
  });
  const [data, setData] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const data = JSON.parse(localStorage.getItem("userDetails"));
      if (!data) return null;
      setData(data?.users);
    };
    loadData();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;

    setInfo({
      ...info,
      [name]: value,
    });
  }

  function checkLogin() {
    const foundUser = data?.find(
      (user) => user.email === info.email && user.password === info.password,
    );
    const checkUser = data?.find(
      (user) => user.email === info.email || user.password === info.password,
    );

    if (Boolean(foundUser) && Boolean(checkUser)) {
      localStorage.setItem("session", foundUser.id);
      toast.success("Logged in student", {
        style: {
          borderRadius: "10px",
          background: "#333",
          color: "#fff",
        },
      });
      navigate("/dashboard");
    } else if (Boolean(checkUser) == true && Boolean(foundUser) == false)
      toast.error("Either email or password is wrong", {
        style: {
          borderRadius: "10px",
          background: "#333",
          color: "#fff",
        },
      });
    else {
      toast.error("User does not exist, Register", {
        style: {
          borderRadius: "10px",
          background: "#333",
          color: "#fff",
        },
      });
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 to-slate-300 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl p-8 border border-slate-200">
        <h1 className="text-3xl font-bold text-slate-800 mb-3 text-center">
          Student Login
        </h1>

        <p className="text-slate-600 mb-8 text-center">
          Enter your email and password to continue.
        </p>

        <form className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Email
            </label>
            <input
              type="text"
              name="email"
              value={info.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-800 outline-none focus:ring-2 focus:ring-slate-400 focus:border-slate-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={info.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-800 outline-none focus:ring-2 focus:ring-slate-400 focus:border-slate-400"
            />
          </div>
        </form>

        <button
          onClick={checkLogin}
          className="w-full rounded-xl bg-black text-white py-3 font-medium hover:bg-slate-800 transition mt-6"
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;
