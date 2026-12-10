





import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    axios
      .post("https://ecommerce-website-87e8.vercel.app/signUp/login", {
        email: email,
        password: password,
      })
      .then((response) => {
        console.log(response.data);

        localStorage.setItem("token", response.data.token);
        navigate("/admin");
        setEmail("");
        setPassword("");
      })
      .catch((error) => {
        console.log("Error:", error);
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-10">

      <div className="bg-white w-full max-w-md p-6 sm:p-8 rounded-2xl shadow-lg">

        <h2 className="text-3xl font-bold text-center text-slate-800 mb-2">
          Welcome Back
        </h2>

        <p className="text-center text-slate-500 mb-8">
          Login to your account
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Email
            </label>

            <input
              value={email}
              type="email"
              placeholder="Enter email:"
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Password
            </label>

            <input
              value={password}
              type="password"
              placeholder="Enter password:"
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200"
          >
            Login
          </button>

        </form>

      </div>
    </div>
  );
}

export default LoginForm;
