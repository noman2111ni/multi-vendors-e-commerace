// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Register } from "@/store/Slices/authSlice";
import { fetchCustomer } from "@/store/Slices/customerSlice";

export function SignupForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer",
  });
  const [profileImage, setProfileImage] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleFileChange = (e) => {
    setProfileImage(e.target.files[0]);
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("password", formData.password);
    data.append("role", formData.role);
    if (profileImage) data.append("profileImage", profileImage);

    // ✅ Register user
    const result = await dispatch(Register(data));

    // ✅ If successful, fetch updated customers immediately
    if (result.meta.requestStatus === "fulfilled") {
      await dispatch(fetchCustomer());
      navigate("/login");
    }
  };

  return (
    <div className="flex justify-center items-center bg-gradient-to-br min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="w-[420px] sm:w-[600px] md:w-[400px] shadow-2xl border border-purple-200 rounded-2xl bg-white/80 backdrop-blur-md">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-purple-800">
              Create an Account
            </CardTitle>
            <p className="text-gray-600 text-sm mt-2">
              Join us today and start managing your business easily
            </p>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleRegister} encType="multipart/form-data">
              <FieldGroup className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Profile Image Upload */}
                <Field className="sm:col-span-2">
                  <div className="flex flex-col items-center justify-center">
                    <div className="relative w-32 h-32 flex items-center justify-center border-2 border-dashed border-purple-400 rounded-full bg-purple-50 shadow-inner">
                      <Input
                        id="profileImage"
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />

                      {profileImage ? (
                        <motion.img
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3 }}
                          src={URL.createObjectURL(profileImage)}
                          alt="Profile Preview"
                          className="absolute inset-0 w-full h-full object-cover rounded-full border border-purple-300"
                        />
                      ) : (
                        <motion.button
                          type="button"
                          onClick={() =>
                            document.getElementById("profileImage").click()
                          }
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex flex-col items-center justify-center text-purple-700"
                        >
                          <div className="text-4xl font-bold">+</div>
                          <span className="text-sm mt-1 font-medium text-gray-600">
                            Add Photo
                          </span>
                        </motion.button>
                      )}
                    </div>

                    {profileImage && (
                      <div className="flex gap-3 mt-3">
                        <Button
                          type="button"
                          variant="outline"
                          className="border-purple-400 text-purple-700 hover:bg-purple-50"
                          onClick={() =>
                            document.getElementById("profileImage").click()
                          }
                        >
                          Change
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          className="text-red-500 hover:bg-red-50"
                          onClick={() => setProfileImage(null)}
                        >
                          Remove
                        </Button>
                      </div>
                    )}
                  </div>
                </Field>

                {/* Name */}
                <Field>
                  <FieldLabel htmlFor="name">Full Name</FieldLabel>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </Field>

                {/* Email */}
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </Field>

                {/* Password */}
                <Field>
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <Input
                    id="password"
                    type="password"
                    placeholder="At least 8 characters"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </Field>

                {/* Role */}
                <Field>
                  <FieldLabel htmlFor="role">Select Role</FieldLabel>
                  <Select
                    onValueChange={(val) =>
                      setFormData({ ...formData, role: val })
                    }
                  >
                    <SelectTrigger className="w-full mt-1">
                      <SelectValue placeholder="Select Role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="customer">Customer</SelectItem>
                      <SelectItem value="vendor">Vendor</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              </FieldGroup>

              <Button
                type="submit"
                className="w-full my-4 py-3 text-lg bg-purple-700 hover:bg-purple-800 rounded-xl transition-all duration-300"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Account"}
              </Button>

              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-red-500 text-sm mt-3"
                >
                  {error}
                </motion.p>
              )}

              <FieldDescription className="text-center mt-8 text-gray-600">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-purple-700 font-semibold hover:underline"
                >
                  Sign in
                </Link>
              </FieldDescription>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
