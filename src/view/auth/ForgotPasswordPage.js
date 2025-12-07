 
import Link from "next/link"   
import AuthLayout from "../../components/AuthLayout";
// import Link from 

export default function ForgotPasswordPage({handleForgotPassword, isLoading}) {

    return (
        <AuthLayout title={'Lupa kata sandi'} description={'Pemulihan akun lupa kata sandi'} url={'/auth/forgot-password'}>
            <div className="flex flex-col space-y-2 text-center">
                <h1 className="text-2xl font-semibold tracking-tight">Forgot Password</h1>
                <p className="text-sm text-muted-foreground">Masukkan email, kami akan mengirimkan link reset password</p>
            </div>
            <div className="grid gap-6">
                <form onSubmit={handleForgotPassword}>
                    <div className="grid gap-2">
                            <div className="grid gap-1">
                                <label className="text-sm font-medium leading-none sr-only peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="email">Email</label>
                                <input 
                                    className="flex w-full px-3 py-1 text-sm transition-colors bg-transparent border rounded-md shadow-sm disabled:cursor-not-allowed h-9 border-input file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-50" 
                                    id="email" 
                                    placeholder="Email" 
                                    autoCapitalize="none" 
                                    autoComplete="email" 
                                    autoCorrect="off" 
                                    type="email"
                                    disabled={isLoading}
                                />
                            </div> 
                            
                        <button 
                            className="inline-flex items-center justify-center px-4 py-2 mt-2 text-sm font-medium text-white transition-colors rounded-md shadow disabled:cursor-not-allowed whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-50 bg-zinc-900 hover:bg-zinc-950 h-9"
                            disabled={isLoading}    
                        >
                            Kirim Link
                        </button>
                    </div>
                </form>
            </div>
            <div>
                <p className="px-8 text-sm text-center text-muted-foreground"><Link href="/auth/login" className="text-blue-600 underline underline-offset-4">&#8592; Kembali ke Login</Link> </p>
            </div>
        </AuthLayout>
    )
}