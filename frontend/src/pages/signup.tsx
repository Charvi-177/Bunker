import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, User, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { BASE } from "@/lib/api";

const SignUp = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<'user'|'host'>('user');
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setError(null);
      setMessage(null);
      if (password !== confirmPassword) {
        setError("Passwords do not match");
        return;
      }
      const res = await fetch(`${BASE}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: fullName, email, password, confirmpassword: confirmPassword, phone, role }),
      });

      const data = await res.json();
      if (res.ok) {
        // Auto-login after signup so profile fields are available
        try {
          const loginRes = await fetch(`${BASE}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
          });
          const loginData = await loginRes.json();
          if (loginRes.ok && loginData.token) {
            localStorage.setItem("token", loginData.token);
            try {
              const payload = JSON.parse(atob(String(loginData.token).split(".")[1] || ""));
              const r = payload?.role || role;
              if (r === 'host') navigate('/host-profile', { replace: true });
              else navigate('/', { replace: true });
            } catch {
              navigate('/', { replace: true });
            }
          }
        } catch {}
        setMessage("Signup successful.");
        // navigation handled above if auto-login worked
      } else {
        setError(data.message || "Signup failed");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <Dialog open={true}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center">Sign Up</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSignup} className="space-y-4">
            {/* Role */}
            <div>
              <Label>Account Type</Label>
              <div className="flex gap-3 mt-1">
                <label className="flex items-center gap-2 text-sm">
                  <input type="radio" name="role" value="user" checked={role==='user'} onChange={() => setRole('user')} />
                  User
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="radio" name="role" value="host" checked={role==='host'} onChange={() => setRole('host')} />
                  Host
                </label>
              </div>
            </div>
            {/* Full Name */}
            <div>
              <Label htmlFor="fullName">Full Name</Label>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-gray-500" />
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <Label htmlFor="email">Email</Label>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-500" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <Label htmlFor="password">Password</Label>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-gray-500" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

          {/* Confirm Password */}
          <div>
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-gray-500" />
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>

            {/* Phone */}
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gray-500" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            {/* Inline status messages */}
            {error && <div className="text-red-600 text-sm">{error}</div>}
            {message && <div className="text-green-600 text-sm">{message}</div>}

            {/* Submit Button */}
            <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
              Sign Up
            </Button>

            <p className="text-center mt-3 text-sm">
              Already have an account?{" "}
              <span
                className="text-green-600 cursor-pointer"
                onClick={() => navigate("/signin")}
              >
                Sign In
              </span>
            </p>
          </form>

        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SignUp;
