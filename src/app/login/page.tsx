"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

 async function handleGithubLogin() {
  const { error } = await authClient.signIn.social({
    provider: "github",
    callbackURL: "/",
  });
  if (error) toast.error(error.message || "GitHub login failed.");
} 
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const { error: signInError } = await authClient.signIn.email({
      email: form.email,
      password: form.password,
    });

    setLoading(false);

    if (signInError) {
      toast.error(signInError.message || "Email or password is wrong.");
      return;
    }

    toast.success("Logged in.");
    router.push("/");
    router.refresh();
  }

  return (
    <main className="flex justify-center px-4 py-12">
    <div className="card w-full max-w-md bg-base-100 shadow-xl">
    <div className="card-body">
      <h1 className="text-3xl font-extrabold">Welcome back</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          className="input input-bordered w-full"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          className="input input-bordered w-full"
        />

        <button type="submit" disabled={loading} className="btn btn-primary">
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>

      <div className="divider">or</div>

<button type="button" onClick={handleGithubLogin} className="btn btn-outline w-full">
  Continue with GitHub
</button>

      <p className="mt-4 text-sm">
        New here?{" "}
        <Link href="/register" className="link">
          Create an account
        </Link>
      </p>
       </div>
       </div>
    </main>
  );
}