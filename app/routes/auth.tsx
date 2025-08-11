import React from "react";
import { useForm } from "react-hook-form";
import LabelInput from "../components/LabelInput";

interface SignInFormData {
  email: string;
  password: string;
}

export default function AuthPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormData>();

  const onSubmit = async (data: SignInFormData) => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
        credentials: "include", // Laravel Sanctum ke liye
      });

      if (!res.ok) {
        throw new Error("Invalid credentials");
      }

      const json = await res.json();
      console.log("Login success:", json);

      // redirect to dashboard
    } catch (err) {
      console.error(err);
      alert("Login failed");
    }
  };

  return (
    <div className="bg-[url('/images/bg.png')] bg-cover min-h-screen flex items-center justify-center">
      <div className=" grid grid-cols-1 md:grid-cols-2">
        <div className="bg-gray-100 flex items-center justify-center">
          <img
            loading="lazy"
            src="/images/login-page.jpg"
            alt="Signup Illustration"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="w-full max-w-md rounded-lg bg-white p-8 shadow">
          <h2 className="text-center text-2xl font-bold mb-6">
            Sign in to your account
          </h2>
          <h5 className="text-center text-2xl font-bold text-gray-800 mb-6">
            Welcome to <span className="text-gradient">SLCI </span>
          </h5>

          <form onSubmit={handleSubmit(onSubmit)}>
            <LabelInput
              name="email"
              type="email"
              placeholder="you@example.com"
              error={errors.email}
              {...register("email", { required: "Email is required" })}
            />

            <LabelInput
              name="password"
              type="password"
              placeholder="••••••••"
              error={errors.password}
              {...register("password", { required: "Password is required" })}
            />

            <div className="flex items-center justify-between mb-4">
              <a
                href="#"
                className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
              >
                Forgot your password?
              </a>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className=" bg-gradient w-full rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {isSubmitting ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
