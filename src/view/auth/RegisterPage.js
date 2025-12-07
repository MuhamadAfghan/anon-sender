 
import Link from "next/link" 
import AuthLayout from "../../components/AuthLayout"

export default function RegisterPage({ showPassword, setShowPassword, handleRegister, errPass, errConfirmPass, setErrPass, setErrConfirmPass, setConfirmPassword, isLoading }) {
    return (
        <AuthLayout title={'Buat akun'} description={'buat akun untuk melankutkan'} url={'/auth/register'}>
            <div className="flex flex-col space-y-2 text-center">
                                        <h1 className="text-2xl font-semibold tracking-tight">Create an account</h1>
                                        <p className="text-sm text-muted-foreground">Lengkapi form dibawah ini untuk membuat akun</p>
                                    </div>
                                    <div   className="inline-flex items-center justify-between h-10 p-1 rounded-md bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"  >
                                        <Link href="/auth/login" className="w-full">
                                            <button type="button"   className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-white data-[state=active]:text-slate-950 data-[state=active]:shadow-sm dark:ring-offset-slate-950 dark:focus-visible:ring-slate-300 dark:data-[state=active]:bg-slate-950 dark:data-[state=active]:text-slate-50" >
                                                Login
                                            </button>
                                        </Link>
                                        <Link href="/auth/register" className="w-full">
                                            <button type="button" data-state="active" aria-selected="true" className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-white data-[state=active]:text-slate-950 data-[state=active]:shadow-sm dark:ring-offset-slate-950 dark:focus-visible:ring-slate-300 dark:data-[state=active]:bg-slate-950 dark:data-[state=active]:text-slate-50"  >
                                                Buat Akun
                                            </button>
                                        </Link>
                                    </div>
                                    <div className="grid gap-6">
                                        <form>
                                            <div className="grid gap-2">
                                                <div className="grid grid-cols-2 gap-1">
                                                    <div className="grid gap-1">
                                                        <label className="text-sm font-medium leading-none sr-only peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="username">username</label>
                                                        <input 
                                                            className="flex w-full px-3 py-1 text-sm transition-colors bg-transparent border rounded-md shadow-sm h-9 border-input file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" 
                                                            id="username" 
                                                            placeholder="Username" 
                                                            autoCapitalize="none" 
                                                            autoComplete="username" 
                                                            autoCorrect="off" 
                                                            type="username"
                                                            disabled={isLoading}
                                                        />
                                                    </div>
                                                    <div className="grid gap-1">
                                                        <label className="text-sm font-medium leading-none sr-only peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="email">Email</label>
                                                        <input 
                                                            className="flex w-full px-3 py-1 text-sm transition-colors bg-transparent border rounded-md shadow-sm h-9 border-input file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" 
                                                            id="email" 
                                                            placeholder="Email" 
                                                            autoCapitalize="none" 
                                                            autoComplete="email" 
                                                            autoCorrect="off" 
                                                            type="email"
                                                            disabled={isLoading}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="grid gap-1">
                                                    <div className="relative">
                                                        <label className="text-sm font-medium leading-none sr-only peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="password">password</label>
                                                        <input 
                                                            id="password"
                                                            name="password"
                                                            required
                                                            className="flex w-full px-3 py-1 text-sm transition-colors bg-transparent border rounded-md shadow-sm pe-10 h-9 border-input file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" 
                                                            placeholder="Kata sandi" 
                                                            autoCapitalize="none" 
                                                            autoComplete="password" 
                                                            autoCorrect="off" 
                                                            type={showPassword ? "text" : "password"}
                                                            disabled={isLoading}
                                                        />
                                                        <button  type="button" onClick={() => setShowPassword(!showPassword)} className="absolute p-2 -translate-y-1/2 text-muted-foreground top-1/2 right-1">
                                                            {showPassword ?
                                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5 fill-zinc-800">
                                                                    <path fill="currentColor" d="M17.883 19.297A10.95 10.95 0 0 1 12 21c-5.392 0-9.878-3.88-10.818-9A11 11 0 0 1 4.52 5.935L1.394 2.808l1.414-1.414l19.799 19.798l-1.414 1.415zM5.936 7.35A8.97 8.97 0 0 0 3.223 12a9.005 9.005 0 0 0 13.201 5.838l-2.028-2.028A4.5 4.5 0 0 1 8.19 9.604zm6.978 6.978l-3.242-3.241a2.5 2.5 0 0 0 3.241 3.241m7.893 2.265l-1.431-1.431A8.9 8.9 0 0 0 20.778 12A9.005 9.005 0 0 0 9.552 5.338L7.974 3.76C9.221 3.27 10.58 3 12 3c5.392 0 9.878 3.88 10.819 9a10.95 10.95 0 0 1-2.012 4.593m-9.084-9.084Q11.86 7.5 12 7.5a4.5 4.5 0 0 1 4.492 4.778z"/>
                                                                </svg>
                                                                :
                                                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 fill-zinc-800" viewBox="0 0 24 24" >
                                                                    <path   d="M12 3c5.392 0 9.878 3.88 10.819 9c-.94 5.12-5.427 9-10.819 9s-9.878-3.88-10.818-9C2.122 6.88 6.608 3 12 3m0 16a9.005 9.005 0 0 0 8.778-7a9.005 9.005 0 0 0-17.555 0A9.005 9.005 0 0 0 12 19m0-2.5a4.5 4.5 0 1 1 0-9a4.5 4.5 0 0 1 0 9m0-2a2.5 2.5 0 1 0 0-5a2.5 2.5 0 0 0 0 5"/>
                                                                </svg>
                                                            }   
                                                        </button>
                                                    </div>
                                                    { errPass && <p className="text-xs text-red-500">{errPass}</p> }
                                                </div>
                                                <div className="grid gap-1">
                                                    <label className="text-sm font-medium leading-none sr-only peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="password">password</label>
                                                    <input 
                                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                                        name="passwordConfirmation"
                                                        required
                                                        className="flex w-full px-3 py-1 text-sm transition-colors bg-transparent border rounded-md shadow-sm h-9 border-input file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" 
                                                        id="password-confirmation" 
                                                        placeholder="Konfirmasi kata sandi" 
                                                        autoCapitalize="none" 
                                                        autoComplete="password" 
                                                        autoCorrect="off" 
                                                        type={showPassword ? "text" : "password"}
                                                        disabled={isLoading}
                                                    />
                                                    { errConfirmPass && <p className="text-xs text-red-500">{errConfirmPass}</p> }
                                                </div>
                                                <button onClick={handleRegister} disabled={isLoading}
                                                    className="inline-flex items-center justify-center px-4 py-2 mt-2 text-sm font-medium text-white transition-colors rounded-md shadow disabled:cursor-wait whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-50 bg-zinc-900 hover:bg-zinc-950 h-9"
                                                >
                                                    Buat akun
                                                </button>
                                            </div>
                                        </form>
                                        <div className="relative">
                                            <div className="absolute inset-0 flex items-center">
                                                <span className="w-full border-t"></span>
                                            </div>
                                            <div className="relative flex justify-center text-xs uppercase">
                                                <span className="px-2 bg-white text-muted-foreground">Or continue with</span>
                                            </div>
                                        </div>
                                        <button 
                                            className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium transition-colors border rounded-md shadow-sm disabled:cursor-not-allowed whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-50 border-input bg-background hover:bg-accent hover:text-accent-foreground h-9" 
                                            type="button"
                                            disabled={isLoading}
                                        >
                                            {/* <svg viewBox="0 0 438.549 438.549" >
                                                <path fill="currentColor" d="M409.132 114.573c-19.608-33.596-46.205-60.194-79.798-79.8-33.598-19.607-70.277-29.408-110.063-29.408-39.781 0-76.472 9.804-110.063 29.408-33.596 19.605-60.192 46.204-79.8 79.8C9.803 148.168 0 184.854 0 224.63c0 47.78 13.94 90.745 41.827 128.906 27.884 38.164 63.906 64.572 108.063 79.227 5.14.954 8.945.283 11.419-1.996 2.475-2.282 3.711-5.14 3.711-8.562 0-.571-.049-5.708-.144-15.417a2549.81 2549.81 0 01-.144-25.406l-6.567 1.136c-4.187.767-9.469 1.092-15.846 1-6.374-.089-12.991-.757-19.842-1.999-6.854-1.231-13.229-4.086-19.13-8.559-5.898-4.473-10.085-10.328-12.56-17.556l-2.855-6.57c-1.903-4.374-4.899-9.233-8.992-14.559-4.093-5.331-8.232-8.945-12.419-10.848l-1.999-1.431c-1.332-.951-2.568-2.098-3.711-3.429-1.142-1.331-1.997-2.663-2.568-3.997-.572-1.335-.098-2.43 1.427-3.289 1.525-.859 4.281-1.276 8.28-1.276l5.708.853c3.807.763 8.516 3.042 14.133 6.851 5.614 3.806 10.229 8.754 13.846 14.842 4.38 7.806 9.657 13.754 15.846 17.847 6.184 4.093 12.419 6.136 18.699 6.136 6.283 0 11.704-.476 16.274-1.423 4.565-.952 8.848-2.383 12.847-4.285 1.713-12.758 6.377-23.269 13.988-31.532-10.661-.951-20.559-2.424-29.693-4.428-9.132-2-17.606-4.757-25.406-8.276-7.804-3.521-15.419-8.229-22.842-14.133-7.424-5.903-13.846-13.419-19.27-22.56-5.426-9.134-9.709-19.843-12.847-32.115-3.14-12.276-4.708-25.885-4.708-40.823 0-23.035 7.521-43.061 22.559-60.097-7.044-17.318-6.379-36.732 1.997-58.24 5.52-1.715 13.706-.428 24.554 3.853 10.849 4.283 18.794 7.952 23.84 10.994 5.046 3.041 9.089 5.618 12.135 7.708 17.705-4.947 35.975-7.421 54.818-7.421s37.117 2.474 54.823 7.421l10.849-6.849c7.419-5.519 16.18-10.09 26.262-13.706 10.088-3.621 17.802-4.853 23.134-3.708 8.562 21.509 9.325 40.922 2.279 58.24 15.036 17.036 22.559 37.061 22.559 60.097 0 14.938-1.903 28.647-5.708 41.11-3.807 12.466-8.99 23.174-15.562 32.115-6.572 8.945-13.8 16.368-21.698 22.274-7.898 5.898-16.752 10.656-26.555 14.274-9.805 3.616-20.083 6.235-30.831 7.846 9.894 8.562 14.842 22.077 14.842 40.538v60.818c0 3.424 1.19 6.276 3.571 8.562 2.379 2.286 6.084 2.949 11.134 1.995 44.163-14.653 80.185-41.062 108.068-79.226 27.88-38.165 41.825-81.13 41.825-128.907-.011-39.771-9.818-76.452-29.414-110.049z"></path>
                                            </svg> */}
                                            <svg className="w-4 h-4 mr-2" xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 0 24 24" width="24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/><path d="M1 1h22v22H1z" fill="none"/></svg>
                                            Google
                                        </button> 
                                    </div>
                                    <div>
                                        <p className="px-8 text-sm text-center text-muted-foreground">Sudah punya akun? <Link href="/auth/login" className="underline hover:text-brand underline-offset-4">login</Link> </p>
                                        {/* <p className="px-8 text-sm text-center text-muted-foreground">Kami menjamin keamanan akun anda</p>  */}
                                    </div>
        </AuthLayout>
    )

}