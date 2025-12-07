
import { toast } from "sonner" 
import ForgotPasswordPage from "../../view/auth/ForgotPasswordPage";
import { useState } from "react";
// import Link from 




export default function Forgot() {
    const [isLoading, setIsLoading] = useState(false);
    
    const promise = () => new Promise((resolve) => setTimeout(() => resolve({ name: 'Sonner' }), 2000));

    const handleForgotPassword = async (e) => {
        e.preventDefault();
        const email = document.getElementById("email").value;

        if (!email ) {
            toast.error("Kesalahan", {
                description: "Harap isi semua kolom dengan benar",
                });
            return;
        } 
        
        setIsLoading(true);
        
        toast.promise(promise, {
            loading: 'Loading...',
            success: (data) => {
                setIsLoading(false);
                return `Kode verifikasi telah dikirim, silahkan cek email`;

            },
            error: 'Error',
        });

    }

    return (
        <ForgotPasswordPage handleForgotPassword={handleForgotPassword} isLoading={isLoading}/>
    )
}
