"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "@/app/auth/actions";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";

// Lucide doesn't have "pulse_alert" exactly, I'll use Activity or similar for the logo
import { Activity, ArrowRight, Loader2 } from "lucide-react";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  remember: z.boolean().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    setError(null);

    try {
      // We convert data to FormData to match existing signIn action
      const formData = new FormData();
      formData.append("email", data.email);
      formData.append("password", data.password);

      const result = await signIn(formData);

      if (result.success) {
        router.push("/");
      } else {
        setError(result.error || "Invalid credentials. Please try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[440px] space-y-8">
      {/* Form Header */}
      <div className="space-y-2">
        <h2 className="text-3xl font-headline font-bold text-on-surface">Welcome back</h2>
        <p className="text-on-surface-variant font-medium">Please enter your details to sign in.</p>
      </div>

      {/* Error Banner: Inline Auth Error */}
      {error && (
        <div className="flex items-center gap-3 p-4 bg-error-container text-on-error-container rounded-xl border border-error/10 animate-in fade-in slide-in-from-top-1">
          <span className="material-symbols-outlined text-error">error</span>
          <p className="text-sm font-semibold">{error}</p>
        </div>
      )}

      {/* Sign-In Form */}
      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        {/* Email Field */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-on-surface-variant ml-1" htmlFor="email">
            Email address
          </label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Mail className="w-5 h-5 text-outline group-focus-within:text-primary transition-colors" />
            </div>
            <input
              {...register("email")}
              className={`block w-full pl-12 pr-4 py-4 bg-surface-container-low border-2 ${
                errors.email ? "border-error/30" : "border-transparent"
              } rounded-xl focus:bg-white focus:border-primary focus:ring-0 transition-all outline-none text-on-surface font-medium placeholder:text-outline/60`}
              id="email"
              placeholder="name@company.com"
              type="email"
              disabled={isLoading}
            />
          </div>
          {errors.email && (
            <p className="text-xs font-semibold text-error ml-1">{errors.email.message}</p>
          )}
        </div>

        {/* Password Field */}
        <div className="space-y-2">
          <div className="flex justify-between items-center px-1">
            <label className="text-sm font-bold text-on-surface-variant" htmlFor="password">
              Password
            </label>
            <a
              className="text-sm font-bold text-primary hover:underline decoration-2 underline-offset-4 transition-all"
              href="#"
            >
              Forgot password?
            </a>
          </div>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Lock className="w-5 h-5 text-outline group-focus-within:text-primary transition-colors" />
            </div>
            <input
              {...register("password")}
              className={`block w-full pl-12 pr-12 py-4 bg-surface-container-low border-2 ${
                errors.password ? "border-error/30" : "border-transparent"
              } rounded-xl focus:bg-white focus:border-primary focus:ring-0 transition-all outline-none text-on-surface font-medium placeholder:text-outline/60`}
              id="password"
              placeholder="••••••••"
              type={showPassword ? "text" : "password"}
              disabled={isLoading}
            />
            <button
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-outline hover:text-on-surface transition-colors"
              onClick={() => setShowPassword(!showPassword)}
              type="button"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs font-semibold text-error ml-1">{errors.password.message}</p>
          )}
        </div>

        {/* Remember Me Toggle */}
        <div className="flex items-center gap-3 px-1">
          <input
            {...register("remember")}
            className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary/20 transition-all cursor-pointer"
            id="remember"
            type="checkbox"
            disabled={isLoading}
          />
          <label className="text-sm font-medium text-on-surface-variant cursor-pointer" htmlFor="remember">
            Remember this device for 30 days
          </label>
        </div>

        {/* Primary Action */}
        <button
          className="w-full py-4 px-6 primary-gradient text-white font-bold rounded-xl shadow-lg shadow-primary/20 active:scale-[0.98] transition-all hover:brightness-110 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:grayscale disabled:cursor-not-allowed"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              Sign In
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>

      {/* Footnote */}
      <div className="pt-8 text-center">
        <p className="text-sm text-on-surface-variant">
          Invitations only. Need an account? <span className="font-bold text-on-surface">Contact your HR administrator.</span>
        </p>
      </div>
    </div>
  );
}
