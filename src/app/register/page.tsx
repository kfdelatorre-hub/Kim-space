'use client';

import { useRouter } from "next/navigation";
import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { API_BASE } from "@/lib/config";

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [lastname, setLastname] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleRegister(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password.trim() || !lastname.trim()) {
      setError("Please fill out all fields.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, lastname }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Registration failed.");
        setLoading(false);
        return;
      }

      setSuccess(true);
      setUsername("");
      setPassword("");
      setLastname("");
    } catch {
      setError("Server error. Try again later.");
    }

    setLoading(false);
  }

  return (
    <div
      className="flex items-center justify-center min-h-screen p-6"
      style={{
        background: 'linear-gradient(to bottom, #000000, #0f172a, #1e3a8a)',
      }}
    >
      <Card className="w-full max-w-sm p-6 shadow-xl rounded-xl bg-[#111e3c]">
        <CardContent>
          <h1 className="text-xl font-bold mb-4 text-center text-white">
            Register
          </h1>

          {success ? (
            <div className="space-y-4 text-center">
              <p className="text-green-500 font-medium">
                Registered successfully! You can now login.
              </p>

              <Button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => router.push("/login")}
              >
                Go to Login
              </Button>
            </div>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <Input
                className="bg-[#1e2b44] text-white border-[#333]"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />

              <Input
                className="bg-[#1e2b44] text-white border-[#333]"
                placeholder="Last Name"
                value={lastname}
                onChange={(e) => setLastname(e.target.value)}
                required
              />

              <Input
                type="password"
                className="bg-[#1e2b44] text-white border-[#333]"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {error && (
                <p className="text-red-500 text-sm font-medium text-center">
                  {error}
                </p>
              )}

              <Button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                type="submit"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Register"}
              </Button>
            </form>
          )}

          {!success && (
            <Button
              variant="link"
              className="mt-2 w-full text-blue-400 hover:text-blue-300"
              onClick={() => router.push("/login")}
            >
              Already have an account?
            </Button>
          )}

          <Button
            variant="link"
            className="w-full text-blue-400 hover:text-blue-300 mt-1"
            onClick={() => router.push("/")}
          >
            Back to Home
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
