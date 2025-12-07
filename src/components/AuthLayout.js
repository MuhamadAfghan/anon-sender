 
import Image from 'next/image'; 
import Link from "next/link"
import IconLogo from "@/components/Logo"; 
import gifAnimate from "../../public/loginpage.gif"; 
import { Toaster } from "@/components/ui/sonner";
import MetaHead from './MetaHead';

export default function AuthLayout({children, title, description, url}) {
    return (
        <>
            <MetaHead title={title} description={description} url={url}/>

            <div className="h-screen max-lg:bg-white lg:bg-gradient-to-b from-[#40c9ff]  to-[#e81cff] lg:shadow"> 
                <Toaster
                        position={typeof window === 'undefined' ? 'bottom-center' : window.innerWidth < 768 ? "bottom-center" : "top-left"} 
                        closeButton 
                    />
                <div className="container relative grid flex-col items-center justify-center h-screen lg:max-w-none lg:grid-cols-2 lg:px-0">
                    <div className="relative flex-col hidden h-full p-10 text-zinc-100 bg-muted dark:border-r lg:flex">
                        <div className="absolute inset-0 bg-gradient-to-b from-[#40c9ff]  to-[#e81cff]"></div>
                        <div className="relative z-20 flex items-center text-lg font-medium">
                        <Link href="/">
                            <div className="relative z-20 flex items-center gap-2 text-lg font-medium">
                                <IconLogo fill="white" width={40} height={40} />
                                AnonSender 
                            </div>  
                        </Link>
                        </div>
                        <Image src={gifAnimate} alt="login gif" className="z-10 m-auto" width={500} height={500}/>
                    </div>
                    <div className="h-full bg-white lg:p-8 rounded-s-[2rem]"> 
                        <div 
                            className="flex items-center justify-center h-16 px-4 py-2 mt-2 text-sm font-medium transition-colors rounded-md lg:hidden whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground left-4 right-8 top-8" 
                            style={{outline: "none"}}
                            >
                                <div   className="inline-flex items-center justify-center h-10 p-1 rounded-md text-slate-500 dark:bg-slate-800 dark:text-slate-400"  >
                                <Link href="/">
                                    <div className="relative z-20 flex items-center gap-2 text-lg font-medium">
                                        {/* <Image src={Logo} className="fill-slate-500" alt="logo" width={40} height={40} /> */}
                                        <IconLogo fill="#18181b " width={40} height={40} />
                                        AnonSender 
                                    </div>
                                </Link>
                                </div>
                        </div> 
                        <div className="mx-auto h-full max-lg:h-[calc(100vh-5rem)] flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}