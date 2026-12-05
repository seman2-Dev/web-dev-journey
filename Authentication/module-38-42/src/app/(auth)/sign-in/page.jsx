"use client";

import { signIn } from "@/lib/auth-client";
import { Eye, EyeSlash } from "@gravity-ui/icons";
import {
Button,
Description,
FieldError,
Form,
Input,
InputGroup,
Label,
TextField,
} from "@heroui/react";
import Link from "next/link";
import { useState } from "react";

const SignInPage = () => {
const [isVisible, setIsVisible] = useState(false);

const onSubmit = async (e) => {
e.preventDefault();

const formData = new FormData(e.currentTarget);
const data = Object.fromEntries(formData.entries());

// console.log("form er data", data);

const { data: resData, error } = await signIn.email({
  email: data.email,
  password: data.password,
  rememberMe: true,
  callbackURL: "/",
});

// console.log("after submit", resData, error);


};

return (
<main className="min-h-screen bg-slate-950 px-4 py-10 text-white">
{/* Background decoration */}
<div className="pointer-events-none fixed inset-0 overflow-hidden">
<div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />
<div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
<div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-600/10 blur-3xl" />
</div>

  <div className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center">
    <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/30 backdrop-blur-xl md:grid-cols-2">

      {/* Left panel */}
      <div className="hidden flex-col justify-between bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-700 p-10 md:flex">
        <div>
          <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-xl font-bold backdrop-blur">
            ✦
          </div>

          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-white/70">
            Welcome back
          </p>

          <h1 className="max-w-md text-4xl font-bold leading-tight">
            Good to see you again.
          </h1>

          <p className="mt-5 max-w-md text-sm leading-6 text-white/70">
            Sign in to continue where you left off and access everything
            waiting for you.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-md">
          <div className="mb-3 flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-xs font-medium text-white/70">
              Secure authentication
            </span>
          </div>

          <p className="text-sm leading-6 text-white/80">
            Your account and personal information are protected with
            secure authentication.
          </p>
        </div>
      </div>

      {/* Sign in form */}
      <div className="p-6 sm:p-10">
        <div className="mx-auto w-full max-w-md">

          {/* Mobile logo */}
          <div className="mb-8 flex items-center gap-3 md:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 font-bold">
              ✦
            </div>

            <span className="text-lg font-semibold">
              Welcome back
            </span>
          </div>

          {/* Header */}
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-violet-400">
              WELCOME BACK
            </p>

            <h2 className="text-3xl font-bold tracking-tight">
              Sign in to your account
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Enter your credentials to continue.
            </p>
          </div>

          <Form
            className="flex w-full flex-col gap-5"
            onSubmit={onSubmit}
          >
            {/* Email */}
            <TextField
              isRequired
              name="email"
              type="email"
              validate={(value) => {
                if (
                  !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)
                ) {
                  return "Please enter a valid email address";
                }

                return null;
              }}
            >
              <Label className="mb-2 block text-sm font-medium text-slate-200">
                Email address
              </Label>

              <Input
                className="h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-white outline-none transition hover:border-white/20 focus:border-violet-500"
                placeholder="john@example.com"
              />

              <FieldError className="mt-1 text-xs text-red-400" />
            </TextField>

            {/* Password */}
            <TextField
              isRequired
              name="password"
              validate={(value) => {
                if (value.length < 8) {
                  return "Password must be at least 8 characters";
                }

                if (!/[A-Z]/.test(value)) {
                  return "Password must contain at least one uppercase letter";
                }

                if (!/[0-9]/.test(value)) {
                  return "Password must contain at least one number";
                }

                return null;
              }}
            >
              <div className="mb-2 flex items-center justify-between">
                <Label className="text-sm font-medium text-slate-200">
                  Password
                </Label>

                <Link
                  href="/forgot-password"
                  className="text-xs font-medium text-violet-400 transition hover:text-violet-300"
                >
                  Forgot password?
                </Link>
              </div>

              <InputGroup className="w-full">
                <InputGroup.Input
                  className="h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-black outline-none transition hover:border-white focus:border-violet-500"
                  name="password"
                  type={isVisible ? "text" : "password"}
                  placeholder="••••••••"
                />

                <InputGroup.Suffix className="pe-2">
                  <Button
                    isIconOnly
                    aria-label={
                      isVisible
                        ? "Hide password"
                        : "Show password"
                    }
                    size="sm"
                    variant="ghost"
                    type="button"
                    onPress={() => setIsVisible(!isVisible)}
                    className="text-slate-400 hover:text-white"
                  >
                    {isVisible ? (
                      <Eye className="size-4" />
                    ) : (
                      <EyeSlash className="size-4" />
                    )}
                  </Button>
                </InputGroup.Suffix>
              </InputGroup>

              <Description className="mt-2 text-xs text-slate-500">
                At least 8 characters, 1 uppercase letter and 1 number.
              </Description>

              <FieldError className="mt-1 text-xs text-red-400" />
            </TextField>

            {/* Remember me */}
            <div className="flex items-center gap-2">
              <div className="flex h-4 w-4 items-center justify-center rounded border border-white/20 bg-white/5">
                <span className="text-[10px] text-violet-400">✓</span>
              </div>

              <span className="text-xs text-slate-400">
                Keep me signed in
              </span>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              className="mt-1 h-12 w-full rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:scale-[1.01] hover:shadow-violet-600/30"
            >
              Sign in
            </Button>

            {/* Reset */}
            <Button
              type="reset"
              variant="secondary"
              className="hidden"
            >
              Reset
            </Button>
          </Form>

          {/* Divider */}
          <div className="my-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-white/10" />

            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              secure login
            </span>

            <div className="h-px flex-1 bg-white/10" />
          </div>

          {/* Sign up */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center">
            <p className="text-sm text-slate-400">
              {`Don't have an account?`}
            </p>

            <Link
              href="/sign-up"
              className="mt-1 inline-block text-sm font-semibold text-violet-400 transition hover:text-violet-300"
            >
              Create a new account →
            </Link>
          </div>

          {/* Terms */}
          <p className="mt-6 text-center text-xs leading-5 text-slate-600">
            By signing in, you agree to our{" "}
            <Link
              href="/terms"
              className="text-slate-400 hover:text-white"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="text-slate-400 hover:text-white"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  </div>
</main>


);
};

export default SignInPage;