 
// import Link from "next/link"   
// import {
//     InputOTP,
//     InputOTPGroup,
//     InputOTPSeparator,
//     InputOTPSlot,
//   } from "@/components/ui/input-otp"
import AuthLayout from "../../components/AuthLayout";
import { InputOTPForm } from "../../components/InputOTPForm";
// import Link from 

export default function VerificatePage({handleVerificate, isLoading, handleResend}) {



    return (
        <AuthLayout title={'Verifikasi akun'} description={'Verifikasi akun'} url={'/auth/verificate'}>
            <div className="flex flex-col space-y-2 text-center">
                <h1 className="text-2xl font-semibold tracking-tight">Verifikasi Akun</h1>
                <p className="text-sm text-muted-foreground">Kami telah mengirimkan kode verifikasi ke akun email anda</p>
            </div>
            <div className="grid gap-6">
                        <InputOTPForm handleVerificate={handleVerificate} isLoading={isLoading}></InputOTPForm>
                {/* <form onSubmit={handleVerificate}>
                    <div className="grid justify-center gap-2">
                        <button
                            className={`inline-flex items-center justify-center px-4 py-2 mt-2 text-sm font-medium text-white transition-colors rounded-md shadow whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 bg-zinc-900 hover:bg-zinc-950 h-9`}
                            disabled={isLoading}
                        >
                            Verifikasi
                        </button>
                    </div>
                </form> */}
            </div>
            <div>
                <p className="px-8 text-sm text-center text-muted-foreground">
                    <button href="/auth/login" disabled={isLoading} onClick={handleResend} className="text-blue-600 underline disabled:cursor-not-allowed disabled:opacity-50 underline-offset-4">Kirim ulang kode</button> 
                </p>
            </div>
        </AuthLayout>
    )
}