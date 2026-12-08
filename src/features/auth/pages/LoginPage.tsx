
import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Bus,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { isAxiosError } from 'axios';
import useAuthStore from '../../../stores/authStore';

type LoginCredentials = {
  email: string;
  password: string;
  rememberMe: boolean;
};

interface LoginPageProps {
  onLogin?: (credentials: LoginCredentials) => void | Promise<void>;
}

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const login = useAuthStore((state) => state.login);
  const loading = useAuthStore((state) => state.isLoading);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (loading) return;

    setError('');

    try {
      await login({
        identifier: email.trim(),
        password,
      });

      navigate('/dashboard', { replace: true });
    } catch (error: unknown) {
      if (isAxiosError(error)) {
        setError(
          error.response?.data?.message ||
          'Unable to sign in. Please check your credentials.',
        );
      } else {
        setError('Something went wrong. Please try again.');
      }
    }
  };
  return (
    <div className="flex min-h-screen items-center justify-center overflow-y-auto  px-4 py-8 font-['Inter'] sm:px-6">

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none fixed -left-32 -top-32 h-80 w-80 rounded-full bg-[#F1EBFA] blur-3xl" />
      <div className="pointer-events-none fixed -bottom-40 -right-32 h-96 w-96 rounded-full bg-[#F1EBFA] blur-3xl" />

      {/* LOGIN TICKET */}
      <div className="relative z-10 grid w-full max-w-[900px] overflow-hidden rounded-2xl border border-dashed border-[#EAE2F3] bg-white  shadow-[0_18px_60px_rgba(65,42,91,0.08)] md:grid-cols-[0.85fr_1.15fr]">

        {/* BRANDING SECTION */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-[#6941A5] p-7 text-white sm:p-9">

          {/* Decorative circles */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full border border-white/10" />

          <div className="relative z-10">

            {/* BRAND */}
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/15">
                <Bus size={23} strokeWidth={2} />
              </div>

              <div>
                <h1 className="text-base font-bold tracking-wide">
                  UTC PATHIK
                </h1>
                <p className="text-[10px] font-medium tracking-[0.14em] text-white/65">
                  TRANSPORT MANAGEMENT
                </p>
              </div>
            </div>

            {/* BRAND MESSAGE */}
            <div className="mt-14">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
                <ShieldCheck size={13} />
                <span className="text-[10px] font-medium tracking-wide">
                  SECURE ADMIN PORTAL
                </span>
              </div>

              <h2 className="max-w-[380px] text-3xl font-semibold leading-[1.2] tracking-tight">
                Manage your journey from one place.
              </h2>

              <p className="mt-4 max-w-[270px] text-sm leading-6 text-white/70">
                Your central workspace for managing transport operations,
                staff, routes and bookings.
              </p>
            </div>
          </div>

          {/* BOTTOM BRAND DETAILS */}
          <div className="relative z-10 mt-12 border-t border-dashed border-white/25 pt-5">
            <div className="flex items-center justify-between text-[11px] text-white/65">
              <span>ADMINISTRATION PORTAL</span>
              <span>UTC PATHIK © 2026</span>
            </div>
          </div>
        </div>

        {/* TICKET PERFORATION */}
        <div className="pointer-events-none absolute left-[42.5%] top-0 hidden h-full -translate-x-1/2 md:block">
          <div className="h-full border-l border-dashed border-[#D9CBE8]" />
          <div className="absolute -left-[13px] -top-[13px] h-[26px] w-[26px] rounded-full bg-[#FBF9FD]" />
          <div className="absolute -bottom-[13px] -left-[13px] h-[26px] w-[26px] rounded-full bg-[#FBF9FD]" />
        </div>

        {/* LOGIN FORM SECTION */}
        <div className="flex flex-col justify-center p-7 sm:p-10 md:p-12">

          <div className="mb-8">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1EBFA] text-[#6941A5]">
              <LockKeyhole size={19} />
            </div>

            <h2 className="text-2xl font-semibold tracking-tight text-[#292333]">
              Welcome back
            </h2>

            <p className="mt-1.5 text-sm text-[#958AA1]">
              Sign in to continue to your dashboard.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* EMAIL */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-xs font-semibold text-[#40364D]"
              >
                Employee ID / Email address
              </label>

              <div className="flex h-11 items-center gap-3 rounded-lg border border-[#EAE2F3] bg-[#FDFCFE] px-3.5 transition-all focus-within:border-[#A78BCA] focus-within:ring-2 focus-within:ring-[#6941A5]/10">
                <Mail size={17} className="shrink-0 text-[#958AA1]" />

                <input
                  id="email"
                  type="text"
                  autoComplete="username"
                  placeholder="Enter employee ID or official email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  className="h-full w-full bg-transparent text-sm text-[#292333] outline-none placeholder:text-[#B5AABD]"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-xs font-semibold text-[#40364D]"
                >
                  Password
                </label>

                <Link
  to="/forgot-password"
  className="text-xs font-medium text-[#6941A5] transition-colors hover:text-[#503080]"
>
  Forgot password?
</Link>
              </div>

              <div className="flex h-11 items-center gap-3 rounded-lg border border-[#EAE2F3] bg-[#FDFCFE] px-3.5 transition-all focus-within:border-[#A78BCA] focus-within:ring-2 focus-within:ring-[#6941A5]/10">
                <LockKeyhole size={17} className="shrink-0 text-[#958AA1]" />

                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  className="h-full w-full bg-transparent text-sm text-[#292333] outline-none placeholder:text-[#B5AABD]"
                />

                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword(!showPassword)}
                  className="shrink-0 text-[#958AA1] transition-colors hover:text-[#6941A5]"
                >
                  {showPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>
              </div>
            </div>

            {/* REMEMBER ME */}
            <label className="flex w-fit cursor-pointer items-center gap-2.5">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
                className="h-3.5 w-3.5 cursor-pointer accent-[#6941A5]"
              />

              <span className="text-xs font-medium text-[#746A80]">
                Remember me
              </span>
            </label>

            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-medium text-red-600"
              >
                {error}
              </div>
            )}

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="group flex py-3 w-full items-center justify-center gap-2 rounded-md cursor-pointer bg-[#6941A5] px-4 text-sm font-semibold text-white shadow-sm  transition-all hover:bg-[#58358F]  disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Signing in...' : 'Sign in to dashboard'}

              {!loading && (
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              )}
            </button>
          </form>

          {/* SECURITY FOOTER */}
          <div className="mt-8 border-t border-dashed border-[#EAE2F3] pt-5">
            <div className="flex items-center justify-center gap-2 text-[#958AA1]">
              <ShieldCheck size={14} />

              <span className="text-[11px] font-medium">
                Authorized personnel only
              </span>
            </div>

            <p className="mt-2 text-center text-[10px] text-[#B5AABD]">
              Access is provided by your system administrator.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
