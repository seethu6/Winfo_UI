import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { loginApi, saveToken } from "../services/api";
// import logoImage from "figma:asset/74be755927db464e0d568104f17fb206af8e5a0b.png";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [authError, setAuthError] = useState("");
  const [loading, setLoading] = useState(false);

  const validateEmail = (val: string) => {
    if (!val) return "Email is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return "Enter a valid email address.";
    return "";
  };

  const validatePassword = (val: string) => {
    if (!val) return "Password is required.";
    if (val.length < 6) return "Password must be at least 6 characters.";
    return "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");

    const eErr = validateEmail(email);
    const pErr = validatePassword(password);
    setEmailError(eErr);
    setPasswordError(pErr);

    if (eErr || pErr) return;

    setLoading(true);
    try {
      const res = await loginApi(email, password);
      saveToken(res.data.token);
      navigate("/dashboard");
    } catch (err: unknown) {
      setAuthError(err instanceof Error ? err.message : "Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f3f8] flex flex-col items-center justify-center px-4">
      {/* Logo Card */}
      <div className="bg-white rounded-2xl shadow-sm px-12 py-8 mb-4 flex flex-col items-center w-full max-w-sm">
        {/* <img src={logoImage} alt="Winfo Agents Logo" className="h-20 object-contain" /> */}
        <div className="h-20 flex items-center justify-center">
          <span className="text-3xl font-bold text-[#2d4a6b]">WinfoAgents</span>
        </div>
      </div>

      {/* Login Card */}
      <div className="bg-white rounded-2xl shadow-md px-8 py-8 w-full max-w-sm">
        <h2 className="text-gray-900 mb-1" style={{ fontSize: "1.5rem", fontWeight: 700 }}>
          Login
        </h2>
        <p className="text-gray-500 text-sm mb-6">
          Enter your email below to login to your account.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          {/* Email Field */}
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700 mb-1.5" style={{ fontSize: "14px" }}>
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="m@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setEmailError("");
                setAuthError("");
              }}
              className={`w-full px-3.5 py-2.5 border rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
                emailError
                  ? "border-red-400 focus:ring-red-200"
                  : "border-[#4a7aad] focus:ring-blue-200 focus:border-[#2d5fa8]"
              }`}
            />
            {emailError && (
              <p className="text-red-500 text-xs mt-1">{emailError}</p>
            )}
          </div>

          {/* Password Field */}
          <div className="mb-5">
            <label htmlFor="password" className="block text-gray-700 mb-1.5" style={{ fontSize: "14px" }}>
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError("");
                  setAuthError("");
                }}
                className={`w-full px-3.5 py-2.5 border rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 transition-all pr-10 ${
                  passwordError
                    ? "border-red-400 focus:ring-red-200"
                    : "border-gray-300 focus:ring-blue-200 focus:border-[#4a7aad]"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {passwordError && (
              <p className="text-red-500 text-xs mt-1">{passwordError}</p>
            )}
          </div>

          {/* Auth Error */}
          {authError && (
            <div className="mb-4 px-3 py-2.5 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{authError}</p>
            </div>
          )}

          {/* Sign In Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#4a7aad] hover:bg-[#3a6a9d] active:bg-[#2d5fa8] text-white rounded-lg text-sm font-medium transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Signing in...
              </span>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 border-t border-gray-200" />
          <span className="text-gray-400 text-xs tracking-wider uppercase">or continue with</span>
          <div className="flex-1 border-t border-gray-200" />
        </div>

        {/* Google Button */}
        <button
          type="button"
          className="w-full flex items-center justify-center gap-2.5 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200"
          onClick={() => alert("Google sign-in is not configured in this demo.")}
        >
          <GoogleIcon />
          Continue with Google
        </button>

        {/* Demo hint */}
        <div className="mt-5 p-3 bg-blue-50 border border-blue-100 rounded-lg">
          <p className="text-xs text-blue-600 text-center">
            <span className="font-medium">Demo credentials:</span><br />
            Email: admin@winfo.com<br />
            Password: winfo@123
          </p>
        </div>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}
