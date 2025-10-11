import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock } from "lucide-react";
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

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSignin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setError(null);
      setMessage(null);
      const res = await fetch(`${BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      let data: any = {};
      try { data = await res.json(); } catch {}
      if (res.ok) {
        localStorage.setItem("token", data.token); // store JWT
        setMessage("Signed in successfully.");
        // Decode token to route based on role
        try {
          const payload = JSON.parse(atob(String(data.token).split(".")[1] || ""));
          const role = payload?.role || 'user';
          if (role === 'host') {
            navigate("/host-profile", { replace: true });
          } else {
            navigate("/profile", { replace: true });
          }
        } catch {
          navigate("/", { replace: true });
        }
      } else {
        setError(`${res.status} ${res.statusText}${data.message ? `: ${data.message}` : ''}`);
      }
    } catch (error) {
      console.error(error);
      setError("Network error. Ensure the API is running at " + BASE);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <Dialog open={true}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center">Sign In</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSignin} className="space-y-4">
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

            {/* Inline status messages */}
            {error && <div className="text-red-600 text-sm">{error}</div>}
            {message && <div className="text-green-600 text-sm">{message}</div>}

            {/* Submit Button */}
            <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
              Sign In
            </Button>
          </form>

          <p className="text-center mt-3 text-sm">
            Don’t have an account?{" "}
            <span
              className="text-green-600 cursor-pointer"
              onClick={() => navigate("/signup")}
            >
              Sign Up
            </span>
          </p>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SignIn;
