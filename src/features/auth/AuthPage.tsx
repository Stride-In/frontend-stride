import { useState, type FormEvent } from "react";
import { ArrowRight, CircleUserRound, Code2, EyeOff, LockKeyhole, Mail, UserRound } from "lucide-react";
import type { Navigate, UserRole } from "../../types/domain";
import { useAppDispatch } from "../../app/hooks";
import { login, signup } from "./auth-api";
import { saveAuthSession } from "./auth-storage";
import { authFailed, authStarted, authSucceeded } from "./authSlice";

type AuthMode = "login" | "signup";

const roleDestination: Record<UserRole, Parameters<Navigate>[0]> = {
  admin: "adminBookings",
  mentor: "mentorProfile",
  mentee: "search",
};

export function AuthPage({ mode, navigate }: { mode: AuthMode; navigate: Navigate }) {
  const dispatch = useAppDispatch();
  const signupMode = mode === "signup";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (signupMode && !name.trim()) {
      setError("Full name is required.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);
    dispatch(authStarted());

    try {
      const session = signupMode ? await signup({ email, name, password, role: "mentee" }) : await login({ email, password });
      saveAuthSession(session);
      dispatch(authSucceeded(session));
      navigate(roleDestination[session.user.role]);
    } catch (caughtError) {
      const message = caughtError instanceof Error ? caughtError.message : "Authentication failed. Please try again.";
      setError(message);
      dispatch(authFailed(message));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f6f6f7]">
      <div className="grid min-h-screen lg:h-screen lg:grid-cols-[1.04fr_1fr]">
      <section className="relative hidden overflow-hidden bg-[#0f2844] lg:flex">
        <img src="/professionals-collaborating.png" alt="Mentor and mentee collaboration" className="h-full w-full object-cover object-center opacity-90" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(192,200,209,0.56)_0%,rgba(16,40,69,0.28)_46%,rgba(8,32,61,0.92)_100%)]" />
        <div className="absolute inset-0 flex flex-col p-10 text-white xl:p-12">
          <button onClick={() => navigate("home")} className="flex items-center gap-2.5 text-[44px] font-extrabold leading-none tracking-tight text-white/95">
            <span className="grid h-8 w-12 place-items-center">
              <Code2 size={30} strokeWidth={2.8} />
            </span>
            <span>Stride</span>
          </button>

          <div className="mt-auto max-w-[480px]">
            <p className="text-[22px] font-semibold leading-[1.2] tracking-tight xl:text-[26px]">
              "The fastest way to grow is to learn directly from those who have already paved the path."
            </p>
            <div className="mt-6 flex items-center gap-3">
              <img src="/professionals-collaborating.png" alt="" className="h-12 w-12 rounded-full border-2 border-white/70 object-cover object-[32%_36%]" />
              <div>
                <p className="text-[25px] font-bold leading-none">Sarah Jenkins</p>
                <p className="mt-1 text-[15px] text-[#9ebee2]">Product Leadership Mentor</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="flex items-center justify-center px-5 py-8 sm:px-8 lg:px-10">
        <div className="w-full max-w-[600px]">
          <h1 className="text-[38px] font-bold leading-tight text-[#191c20] sm:text-[44px] lg:text-[50px]">
            {signupMode ? "Create your Stride account" : "Welcome back to Stride"}
          </h1>
          <p className="mt-2 text-[18px] text-[#565d66] sm:text-[20px] lg:text-[19px]">
            {signupMode ? "Start your journey of 1-on-1 expert guidance." : "Continue your journey of 1-on-1 expert guidance."}
          </p>

          <div className="mt-7 space-y-3">
            <button type="button" className="flex h-[60px] w-full items-center justify-center gap-2.5 border border-[#c0c6d0] bg-transparent text-[19px] font-semibold text-[#2a2f35] sm:text-[20px] lg:text-[19px]">
              <CircleUserRound size={22} className="text-[#5e636b]" />
              Continue with Google
            </button>
          </div>

          <div className="my-6 flex items-center gap-4">
            <span className="h-px flex-1 bg-[#c8ccd4]" />
            <span className="text-[13px] font-bold uppercase tracking-[0.1em] text-[#4d535c]">or sign {signupMode ? "up" : "in"} with email</span>
            <span className="h-px flex-1 bg-[#c8ccd4]" />
          </div>

          <form className="space-y-3" onSubmit={handleSubmit}>
            {signupMode && (
              <label className="block">
                <span className="mb-1.5 block text-[16px] font-semibold text-[#252a31] lg:text-[18px]">Full name</span>
                <div className="flex h-[58px] items-center gap-2.5 border border-[#c0c6d0] bg-transparent px-3.5">
                  <UserRound size={20} className="text-[#b1b7c1]" />
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your full name"
                    className="w-full bg-transparent text-[17px] text-[#343a43] outline-none placeholder:text-[#7e868f]"
                    required
                  />
                </div>
              </label>
            )}

            <label className="block">
              <span className="mb-1.5 block text-[16px] font-semibold text-[#252a31] lg:text-[18px]">Email address</span>
              <div className="flex h-[58px] items-center gap-2.5 border border-[#c0c6d0] bg-transparent px-3.5">
                <Mail size={20} className="text-[#b1b7c1]" />
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-transparent text-[17px] text-[#343a43] outline-none placeholder:text-[#7e868f]"
                  required
                />
              </div>
            </label>

            <label className="block">
              <div className="mb-1.5 flex items-center justify-between gap-4">
                <span className="text-[16px] font-semibold text-[#252a31] lg:text-[18px]">Password</span>
                {!signupMode && (
                  <button type="button" className="text-[13px] font-bold text-[#153661]">
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="flex h-[58px] items-center gap-2.5 border border-[#c0c6d0] bg-transparent px-3.5">
                <LockKeyhole size={20} className="text-[#b1b7c1]" />
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="********"
                  className="w-full bg-transparent text-[17px] text-[#343a43] outline-none placeholder:text-[#7e868f]"
                  required
                />
                <EyeOff size={18} className="text-[#b1b7c1]" />
              </div>
            </label>

            {error && <p className="border border-red-200 bg-red-50 px-4 py-3 text-[14px] font-semibold text-red-700">{error}</p>}

            <button type="submit" className="mt-4 flex h-[58px] w-full items-center justify-center gap-2 bg-[#022956] text-[20px] font-semibold text-white" disabled={loading}>
              {loading ? "Processing..." : signupMode ? "Create account" : "Sign In"} <ArrowRight size={28} />
            </button>
          </form>

          <p className="mt-7 text-center text-[15px] text-[#545b64] sm:text-[16px]">
            {signupMode ? "Already have an account?" : "Don't have an account?"}{" "}
            <button className="font-bold text-[#0b2d58]" onClick={() => navigate(signupMode ? "login" : "signup")}>
              {signupMode ? "Sign in" : "Sign up"}
            </button>
          </p>
        </div>
      </section>
      </div>
    </main>
  );
}
