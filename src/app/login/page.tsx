'use client';

import { useRouter } from "next/navigation";
import { useState, FormEvent } from "react";
import { saveToken } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { API_BASE } from "@/lib/config";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Please fill both username and password fields.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok || !data?.accessToken) {
        setError(data.message || "Invalid login.");
        setLoading(false);
        return;
      }

      saveToken(data.accessToken);
      router.push("/dashboard");
    } catch {
      setError("Server error. Try again later.");
    }

    setLoading(false);
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-b from-black via-gray-900 to-blue-900 text-white p-6">
      <Card className="w-full max-w-sm p-6 shadow-xl rounded-xl bg-[#111e3c]">
        <CardContent>
          <h1 className="text-xl font-bold mb-4 text-center text-white shimmer">
            Login
          </h1>

          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              className="bg-[#1e2b44] text-white border-[#333]"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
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
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold transition"
              type="submit"
              disabled={loading}
            >
              {loading ? "Checking..." : "Login"}
            </Button>
          </form>

          <Button
            variant="link"
            className="mt-2 w-full text-blue-400 hover:text-blue-300"
            onClick={() => router.push("/register")}
          >
            Create an Account
          </Button>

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
