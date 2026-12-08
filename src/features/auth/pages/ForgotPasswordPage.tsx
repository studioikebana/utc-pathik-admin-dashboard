
import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bus,
  CheckCircle2,
  KeyRound,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { isAxiosError } from 'axios';
import authService from '../services/authService';

export default function ForgotPasswordPage() {
  const [identifier, setIdentifier] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (loading) return;

    setError('');
    setLoading(true);

    try {
      await authService.forgotPassword({
        identifier: identifier.trim(),
      });

      setSubmitted(true);
    } catch (error: unknown) {
      if (isAxiosError(error)) {
        setError(
          error.response?.data?.message ||
            'Unable to process your request. Please try again.',
        );
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-y-auto bg-[#FBF9FD] px-4 py-8 font-['Inter'] sm:px-6">
      <div className="pointer-events-none fixed -left-32 -top-32 h-80 w-80 rounded-full bg-[#F1EBFA] blur-3xl" />
      <div className="pointer-events-none fixed -bottom-40 -right-32 h-96 w-96 rounded-full bg-[#F1EBFA] blur-3xl" />

      <div className="relative z-10 grid w-full max-w-[850px] overflow-hidden rounded-2xl border border-dashed border-[#EAE2F3] bg-white shadow-[0_18px_60px_rgba(65,42,91,0.08)] md:grid-cols-[0.85fr_1.15fr]">
        {/* BRANDING */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-[#6941A5] p-7 text-white sm:p-9">
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full border border-white/10" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/15">
                <Bus size={23} />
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

            <div className="mt-14">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
                <ShieldCheck size={13} />
                <span className="text-[10px] font-medium tracking-wide">
                  ACCOUNT SECURITY
                </span>
              </div>

              <h2 className="max-w-[340px] text-3xl font-semibold leading-[1.2] tracking-tight">
                A secure way back to your account.
              </h2>

              <p className="mt-4 max-w-[270px] text-sm leading-6 text-white/70">
                Request a password reset link using your registered employee
                ID or official email address.
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-12 border-t border-dashed border-white/25 pt-5">
            <div className="flex items-center justify-between text-[11px] text-white/65">
              <span>ACCOUNT RECOVERY</span>
              <span>UTC PATHIK © 2026</span>
            </div>
          </div>
        </div>

        {/* PERFORATION */}
        <div className="pointer-events-none absolute left-[42.5%] top-0 hidden h-full -translate-x-1/2 md:block">
          <div className="h-full border-l border-dashed border-[#D9CBE8]" />
          <div className="absolute -left-[13px] -top-[13px] h-[26px] w-[26px] rounded-full bg-[#FBF9FD]" />
          <div className="absolute -bottom-[13px] -left-[13px] h-[26px] w-[26px] rounded-full bg-[#FBF9FD]" />
        </div>

        {/* FORM */}
        <div className="flex flex-col justify-center p-7 sm:p-10 md:p-12">
          {submitted ? (
            <>
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF7EF] text-[#27834B]">
                <CheckCircle2 size={21} />
              </div>

              <h2 className="text-2xl font-semibold tracking-tight text-[#292333]">
                Check your inbox
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#958AA1]">
                If an active account matches the details provided, a password
                reset link will be sent to its registered official email
                address.
              </p>

              <div className="mt-5 rounded-lg border border-dashed border-[#EAE2F3] bg-[#FBF9FD] p-3">
                <p className="text-xs font-medium text-[#746A80]">
                  Reset link requested for
                </p>
                <p className="mt-1 break-all text-sm font-semibold text-[#40364D]">
                  {identifier}
                </p>
              </div>

              <Link
                to="/login"
                className="mt-6 flex h-11 items-center justify-center gap-2 rounded-md bg-[#6941A5] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#58358F]"
              >
                <ArrowLeft size={16} />
                Back to sign in
              </Link>
            </>
          ) : (
            <>
              <div className="mb-8">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1EBFA] text-[#6941A5]">
                  <KeyRound size={19} />
                </div>

                <h2 className="text-2xl font-semibold tracking-tight text-[#292333]">
                  Forgot password?
                </h2>

                <p className="mt-1.5 text-sm leading-6 text-[#958AA1]">
                  Enter your employee ID or official email. We'll send you a
                  link to reset your password.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="identifier"
                    className="mb-2 block text-xs font-semibold text-[#40364D]"
                  >
                    Employee ID / Official email
                  </label>

                  <div className="flex h-11 items-center gap-3 rounded-lg border border-[#EAE2F3] bg-[#FDFCFE] px-3.5 transition-all focus-within:border-[#A78BCA] focus-within:ring-2 focus-within:ring-[#6941A5]/10">
                    <Mail size={17} className="shrink-0 text-[#958AA1]" />

                    <input
                      id="identifier"
                      type="text"
                      autoComplete="username"
                      placeholder="Enter employee ID or official email"
                      value={identifier}
                      onChange={(event) => setIdentifier(event.target.value)}
                      required
                      maxLength={150}
                      className="h-full w-full bg-transparent text-sm text-[#292333] outline-none placeholder:text-[#B5AABD]"
                    />
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-medium text-red-600"
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#6941A5] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#58358F] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? 'Sending reset link...' : 'Send reset link'}

                  {!loading && (
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  )}
                </button>
              </form>

              <Link
                to="/login"
                className="mt-6 flex items-center justify-center gap-2 text-xs font-semibold text-[#6941A5] transition-colors hover:text-[#503080]"
              >
                <ArrowLeft size={14} />
                Back to sign in
              </Link>
            </>
          )}

          <div className="mt-8 border-t border-dashed border-[#EAE2F3] pt-5">
            <div className="flex items-center justify-center gap-2 text-[#958AA1]">
              <ShieldCheck size={14} />
              <span className="text-[11px] font-medium">
                Secure account recovery
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
