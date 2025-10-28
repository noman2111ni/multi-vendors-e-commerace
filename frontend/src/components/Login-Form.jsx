import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Login } from "@/store/Slices/authSlice";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, token, loading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Dispatch login action
    await dispatch(Login({ email, password }));
  };

  // ✅ Role-based redirect after successful login
  useEffect(() => {
    if (token && user) {
      if (user.role === "admin") {
        navigate("/admin"); // Admin dashboard
      } else if (user.role === "vendor") {
        navigate("/vendor/dashboard"); // Vendor dashboard
      } else if (user.role === "customer") {
        navigate("/home"); // Customer home page
      } else {
        navigate("/login"); // Fallback
      }
    }
  }, [token, user, navigate]);

  return (
    <div className="flex justify-center items-center ">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-purple-800">
            Login to your Account
          </CardTitle>
          <CardDescription className="text-gray-600">
            Enter your credentials below
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div className="grid gap-3">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password */}
            <div className="grid gap-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link
                  to="/forgot-password"
                  className="text-sm text-purple-600 hover:underline"
                >
                  Forgot your password?
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full bg-purple-700 hover:bg-purple-800 text-white"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </Button>

            {/* Error Message */}
            {error && (
              <p className="text-center text-red-500 text-sm mt-2">
                {error}
              </p>
            )}

            {/* Signup Link */}
            <div className="text-center text-sm text-gray-700 mt-4">
              Don’t have an account?{" "}
              <Link
                to="/signup"
                className="text-purple-700 font-medium hover:underline"
              >
                Sign up
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
