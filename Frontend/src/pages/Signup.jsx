import { Link } from "react-router-dom";

function Signup() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-md p-6 sm:p-8">
        <h1 className="text-2xl font-semibold text-gray-700 mb-6">
          Create Account
        </h1>

        {/* Phone Number */}
        <label className="text-sm text-gray-600">Phone Number</label>

        <input
          type="text"
          placeholder="Please enter your Phone Number"
          className="w-full border border-gray-300 px-4 py-3 mt-2 mb-4 outline-none focus:border-orange-500"
        />

        {/* Password */}
        <label className="text-sm text-gray-600">Password</label>

        <input
          type="password"
          placeholder="Please enter your password"
          className="w-full border border-gray-300 px-4 py-3 mt-2 mb-4 outline-none focus:border-orange-500"
        />

        {/* Confirm Password */}
        <label className="text-sm text-gray-600">Confirm Password</label>

        <input
          type="password"
          placeholder="Please confirm your password"
          className="w-full border border-gray-300 px-4 py-3 mt-2 outline-none focus:border-orange-500"
        />

        {/* Sign Up Button */}
        <button className="w-full bg-orange-500 text-white py-3 mt-6 hover:bg-orange-600 transition">
          SIGN UP
        </button>

        {/* Login */}
        <p className="text-center text-sm text-gray-500 mt-5">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-500">
            Login
          </Link>
        </p>

        {/* OR */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 border-t border-gray-300"></div>

          <span className="text-sm text-gray-400">Or, sign up with</span>

          <div className="flex-1 border-t border-gray-300"></div>
        </div>

        {/* Social Signup */}
        <div className="flex gap-3">
          <button className="flex-1 border border-gray-300 py-3 text-sm">
            Google
          </button>

          <button className="flex-1 border border-gray-300 py-3 text-sm">
            Facebook
          </button>
        </div>
      </div>
    </div>
  );
}

export default Signup;
