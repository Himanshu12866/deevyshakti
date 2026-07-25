import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Api";
import { toast } from "react-toastify";
const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  const login = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await api.post("/login", form);
      if (res.data.success) {
        localStorage.setItem("login", "true");
        toast.success("Login Success")
        navigate("/dashboard");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-xl w-95 p-8">
        <h1 className="text-3xl font-bold text-center mb-6">
          Booking App
        </h1>
        <form onSubmit={login}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            className="w-full border rounded-lg p-3 mb-4"
            value={form.username}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full border rounded-lg p-3 mb-6"
            value={form.password}
            onChange={handleChange}
          />

          <button
            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3"
          >
            {loading ? "Logging..." : "Login"}
          </button>

        </form>

        <p className="text-center mt-5 text-gray-500 text-sm">
          Username : admin
          <br />
          Password : admin123
        </p>

      </div>

    </div>
  );
};

export default Login;