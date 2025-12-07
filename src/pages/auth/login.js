// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
// import Image from 'next/image';
// import Logo from "../../public/secretmessage.svg";
// import Link from "next/link"
// import IconLogo from "@/components/Logo";
import { useState } from "react";
// import gifAnimate from "../../public/loginpage.gif";
import { toast } from "sonner"
import LoginPage from "../../view/auth/LoginPage";
// import { Toaster } from "@/components/ui/sonner";
// import Link from 


export default function Login() {

    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const promise = (email, password) => new Promise((resolve, reject) => {
        try {
            localStorage.setItem("user", JSON.stringify({ email, password }));
            setTimeout(() => {
                resolve({ name: 'Login berhasil, tunggu...' });
            }, 2000);
        } catch (error) {
            reject(error);
        } 
    });
    
    const handleLogin = async (e) => {
        e.preventDefault(); 
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        if (!email || !password) {
            toast.error("Kesalahan", {
                description: "Harap isi semua kolom dengan benar", 
            });
            return;
        }

        setIsLoading(true);

        toast.promise(promise(email, password), {
            loading: 'Loading...',
            success: (data) => {
                setIsLoading(false)
                return data.name;
            },
            error: 'Error',
        });
    }

    return (
        <LoginPage showPassword={showPassword} setShowPassword={setShowPassword} isLoading={isLoading} handleLogin={handleLogin}/>
    )
}
