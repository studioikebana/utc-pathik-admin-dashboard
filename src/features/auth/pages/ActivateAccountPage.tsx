
import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
    Eye,
    EyeOff,
    LockKeyhole,
    CheckCircle2,
    AlertCircle,
    LoaderCircle,
    ShieldCheck,
} from 'lucide-react';
import authService from '../services/authService';


export default function ActivateAccountPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const token = searchParams.get('token') ?? '';

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isActivated, setIsActivated] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError('');

        if (!token) {
            setError('The activation link is invalid or missing.');
            return;
        }

        if (password.length < 12 || password.length > 128) {
            setError('Password must contain between 12 and 128 characters.');
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        try {
            setIsSubmitting(true);

            await authService.activateAccount({
                token,
                password,
            });

            setIsActivated(true);
        } catch (err: any) {
            setError(
                err?.response?.data?.message ||
                'Unable to activate your account. The link may have expired or already been used.',
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (

        <div className="flex min-h-screen items-center justify-center bg-[#F7F4FA] px-4 py-8">
            <div className="w-full max-w-[420px]">
                <div className="relative overflow-hidden rounded-xl  bg-white shadow-[0_8px_30px_rgba(75,48,105,0.07)]">

                    {/* Header */}
                    <div className="relative overflow-hidden bg-[#6941A5] px-6 py-5 text-center">
                        <div className="pointer-events-none absolute -right-10 -top-14 h-36 w-36 rounded-full border border-white/10" />
                        <div className="pointer-events-none absolute -right-3 -top-7 h-24 w-24 rounded-full border border-white/10" />
                        <div className="pointer-events-none absolute -bottom-16 -left-10 h-32 w-32 rounded-full bg-white/[0.04]" />
                        <div className="pointer-events-none absolute -bottom-10 -left-4 h-20 w-20 rounded-full border border-white/10" />

                        <div className="relative z-10">
                            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md border border-white/20 bg-white/10">
                                {isActivated ? (
                                    <CheckCircle2 size={25} className="text-white" />
                                ) : (
                                    <LockKeyhole size={24} className="text-white" />
                                )}
                            </div>

                            <h2 className="mt-3 text-lg font-bold text-white">
                                {isActivated ? 'Account Activated!' : 'Activate Your Account'}
                            </h2>

                            <p className="mt-1 text-xs text-white/75">
                                {isActivated
                                    ? 'Your account is ready to use.'
                                    : 'Create your password to get started.'}
                            </p>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="px-6 py-7">
                        {isActivated ? (
                            <div className="py-3 text-center">
                                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded bg-emerald-50">
                                    <CheckCircle2 size={30} className="text-emerald-600" />
                                </div>

                                <h3 className="mt-4 text-sm font-bold text-[#292333]">
                                    Account Activated Successfully
                                </h3>

                                <p className="mt-2 text-xs leading-5 text-[#81758D]">
                                    Your password has been set successfully. You can now sign in.
                                </p>

                                <button
                                    type="button"
                                    onClick={() => navigate('/login', { replace: true })}
                                    className="mt-6 w-full rounded-md bg-[#6941A5] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#563386]"
                                >
                                    Continue to Login
                                </button>
                            </div>
                        ) : !token ? (
                            <div className="py-3 text-center">
                                <AlertCircle size={30} className="mx-auto text-red-500" />

                                <h3 className="mt-3 text-sm font-bold text-[#292333]">
                                    Invalid Activation Link
                                </h3>

                                <p className="mt-2 text-xs leading-5 text-[#81758D]">
                                    Please use the activation link sent to your email.
                                </p>

                                <Link
                                    to="/login"
                                    className="mt-5 inline-block text-xs font-semibold text-[#6941A5] hover:underline"
                                >
                                    Back to Login
                                </Link>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="mb-1.5 block text-sm font-semibold text-[#51465E]">
                                        New Password
                                    </label>

                                    <div className="relative">
                                        <LockKeyhole
                                            size={15}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A99FB2]"
                                        />

                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Enter your password"
                                            autoComplete="new-password"
                                            maxLength={128}
                                            required
                                            className="w-full rounded-md border border-[#EAE2F3] bg-[#FBF9FD] py-3 pl-9 pr-10 text-xs text-[#292333] outline-none transition placeholder:text-[#B4AABC] focus:border-[#A88BCB] focus:bg-white focus:ring-2 focus:ring-[#6941A5]/10"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword((value) => !value)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#958AA1] hover:text-[#6941A5]"
                                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                                        >
                                            {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                                        </button>
                                    </div>

                                    <p className="mt-1.5 text-xs text-[#A99FB2]">
                                        Minimum 12 characters
                                    </p>
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-semibold text-[#51465E]">
                                        Confirm Password
                                    </label>

                                    <div className="relative">
                                        <LockKeyhole
                                            size={15}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A99FB2]"
                                        />

                                        <input
                                            type={showConfirmPassword ? 'text' : 'password'}
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            placeholder="Confirm your password"
                                            autoComplete="new-password"
                                            maxLength={128}
                                            required
                                            className="w-full rounded-md border border-[#EAE2F3] bg-[#FBF9FD] py-3 pl-9 pr-10 text-xs text-[#292333] outline-none transition placeholder:text-[#B4AABC] focus:border-[#A88BCB] focus:bg-white focus:ring-2 focus:ring-[#6941A5]/10"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword((value) => !value)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#958AA1] hover:text-[#6941A5]"
                                            aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                                        >
                                            {showConfirmPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                                        </button>
                                    </div>
                                </div>

                                {error && (
                                    <div className="flex items-start gap-2 rounded-md border border-red-100 bg-red-50 px-3 py-2.5">
                                        <AlertCircle size={15} className="mt-0.5 shrink-0 text-red-500" />
                                        <p className="text-xs leading-5 text-red-600">{error}</p>
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded bg-[#6941A5] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#563386] disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <LoaderCircle size={15} className="animate-spin" />
                                            Activating...
                                        </>
                                    ) : (
                                        <>
                                            <ShieldCheck size={15} />
                                            Activate Account
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Ticket Perforation */}


                    {/* Footer */}
                    <div className="relative  pt-2 text-center">
                        <div className="absolute inset-x-0 top-0 flex items-center">
                            <span className="-ml-2.5 h-5 w-5 rounded-full border border-[#EAE2F3] bg-[#F7F4FA]" />
                            <div className="flex-1 border-t border-dashed border-[#DCCFE9]" />
                            <span className="-mr-2.5 h-5 w-5 rounded-full border border-[#EAE2F3] bg-[#F7F4FA]" />
                        </div>

                        <span className="inline-block py-2 text-xs font-medium text-[#A99FB2]">
                            © {new Date().getFullYear()} UTC PATHIK
                        </span>
                    </div>
                    {/* Ticket Edges */}
                    <span className="absolute left-0 top-[46px] h-4 w-4 -translate-x-1/2 rounded-full border border-[#EAE2F3] bg-[#F7F4FA]" />
                    <span className="absolute right-0 top-[46px] h-4 w-4 translate-x-1/2 rounded-full border border-[#EAE2F3] bg-[#F7F4FA]" />
                </div>
            </div>
        </div>

    );
}
