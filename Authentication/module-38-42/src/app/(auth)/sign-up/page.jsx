"use client";

import { signIn, signUp } from "@/lib/auth-client";
import {
Button,
Description,
FieldError,
Form,
Input,
Label,
TextField,
} from "@heroui/react";

const SignUpPage = () => {
const onSubmit = async (e) => {
e.preventDefault();

const formData = new FormData(e.currentTarget);
const data = Object.fromEntries(formData.entries());

console.log("data from the form", data);

const { data: resData, error } = await signUp.email({
  name: data.name,
  email: data.email,
  password: data.password,
});

// console.log("after sign up", resData, error);


};

const handleGoogleSignIn = async () => {
const resData = await signIn.social({
provider: "google",
});
console.log("after google sign in", resData);
};

const handleGitHubSignIn = async () => {
const resData = await signIn.social({
provider: "github",
});
// console.log("after github sign in", resData);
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
      
      {/* Left side */}
      <div className="hidden flex-col justify-between bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-700 p-10 md:flex">
        <div>
          <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-xl font-bold backdrop-blur">
            ✦
          </div>

          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-white/70">
            Welcome
          </p>

          <h1 className="max-w-md text-4xl font-bold leading-tight">
            Create your account and start something amazing.
          </h1>

          <p className="mt-5 max-w-md text-sm leading-6 text-white/70">
            Join our community and get access to everything you need in
            one beautiful place.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-md">
          <p className="text-sm leading-6 text-white/80">
            “A great experience starts with a simple sign-up.”
          </p>

          <div className="mt-4 flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-white/20" />
            <div>
              <p className="text-sm font-medium">Your new journey</p>
              <p className="text-xs text-white/60">Starts here</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form side */}
      <div className="p-6 sm:p-10">
        <div className="mx-auto w-full max-w-md">
          {/* Mobile logo */}
          <div className="mb-8 flex items-center gap-3 md:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 font-bold">
              ✦
            </div>
            <span className="text-lg font-semibold">Create Account</span>
          </div>

          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-violet-400">
              GET STARTED
            </p>

            <h2 className="text-3xl font-bold tracking-tight">
              Create your account
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Fill in your details below to get started.
            </p>
          </div>

          <Form
            className="flex w-full flex-col gap-5"
            onSubmit={onSubmit}
          >
            <TextField
              isRequired
              name="name"
              validate={(value) => {
                if (value.length < 3) {
                  return "Name must be at least 3 characters";
                }

                return null;
              }}
            >
              <Label className="mb-2 block text-sm font-medium text-slate-200">
                Full name
              </Label>

              <Input
                className="h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-white outline-none transition hover:border-white/20 focus:border-violet-500"
                placeholder="John Doe"
              />

              <FieldError className="mt-1 text-xs text-red-400" />
            </TextField>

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
                placeholder="you@example.com"
              />

              <FieldError className="mt-1 text-xs text-red-400" />
            </TextField>

            <TextField
              isRequired
              minLength={8}
              name="password"
              type="password"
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
              <Label className="mb-2 block text-sm font-medium text-slate-200">
                Password
              </Label>

              <Input
                className="h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-white outline-none transition hover:border-white/20 focus:border-violet-500"
                placeholder="••••••••"
              />

              <Description className="mt-2 text-xs text-slate-500">
                At least 8 characters, 1 uppercase letter and 1 number.
              </Description>

              <FieldError className="mt-1 text-xs text-red-400" />
            </TextField>

            <Button
              type="submit"
              className="mt-2 h-12 w-full rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:scale-[1.01] hover:shadow-violet-600/30"
            >
              Create account
            </Button>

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
              or continue with
            </span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          {/* Google */}
          <Button
            onClick={handleGoogleSignIn}
            className="h-12 w-full rounded-xl border border-white/10 bg-white/5 font-medium text-white transition hover:bg-white/10"
          >
            <span className="mr-3 flex h-5 w-5 items-center justify-center rounded-full bg-white text-sm font-bold text-blue-600">
              G
            </span>
            Continue with Google
          </Button>
          <Button
            onClick={handleGitHubSignIn}
            className="h-12 w-full rounded-xl border border-white/10 bg-white/5 font-medium text-white transition hover:bg-white/10"
          >
            <span className="mr-3 flex h-5 w-5 items-center justify-center rounded-full bg-white text-sm font-bold text-blue-600">
              G
            </span>
            Continue with GitHub
          </Button>

          <p className="mt-7 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <a
              href="/sign-in"
              className="font-medium text-violet-400 transition hover:text-violet-300"
            >
              Sign in
            </a>
          </p>

          <p className="mt-6 text-center text-xs leading-5 text-slate-600">
            By creating an account, you agree to our{" "}
            <a
              href="/terms"
              className="text-slate-400 hover:text-white"
            >
              Terms of Service
            </a>{" "}
            and{" "}
            <a
              href="/privacy"
              className="text-slate-400 hover:text-white"
            >
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  </div>
</main>


);
};

export default SignUpPage;