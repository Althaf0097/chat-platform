"use client"

import Link from "next/link";
import { useState } from "react"


export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  async function handleSubmit(e:React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (password.length < 8) {
      setError("Password must contain at least 8 charaters");
      return;
    }
    try {
      setLoading(true);

      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Registration failed. ");
        return;
      }
      setSuccess("Account created successfully! you can now log in");
      
      setName("");
      setEmail("");
      setPassword("");
    } catch {
      setError("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 px-4 py-10 text-white">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight">
            Create Account
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Join our AI-powered chat platform
          </p>
        </div>
        <form
        onSubmit={handleSubmit}
        className="space-y-5"
        >
        {/* Name */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Full Name
          </label>
          <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter the name"
          required
          minLength={2}
          autoComplete="name"
          className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-blue-500"
          />
        </div>
        {/* Email */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Email Address
          </label>
          <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter the email"
          required
          autoComplete="email"
          className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-blue-500"
          />
        </div>
        {/* Password */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Password
          </label>
          <input 
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Create a password"
          required
          minLength={8}
          autoComplete="new-password"
          className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-blue-500"
          />
          <p className="mt-2 text-xs text-slate-500">
            Minimum 8 charaters.
          </p>
        </div>
        {/* Error Message */}
        { error && (
          <div className="rounded-lg border border-red-800 bg-red-950/50 p-3 text-sm text-red-300">
            {error}
          </div>
        )}
        {/* Success Message */}
        { success && (
          <div className="rounded-lg border border-green-800 bg-green-950/50 p-3 text-sm text-green-300">
            {success}
            <Link href="/login"
            className="ml-1 underline"
            >
            Login now
            </Link>
          </div>
        )}
        {/* Submit Button */}
        <button
        type="submit"
        disabled= {loading}
        className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>
        </form>
        {/* Login Link */}
        <p className="mt-7 text-center text-sm text-slate-400">
          Already have an Account? {" "}
          <Link
          href= "/login"
          className="font-semibold text-blue-400 hover:text-blue-300"
          >
            Sign In
          </Link>
        </p>
      </div>
    </main>
  )
}
