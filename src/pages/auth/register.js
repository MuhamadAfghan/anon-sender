
import { useState, useEffect } from "react"; 
import { toast, Toaster } from "sonner" 
import RegisterPage from "@/view/auth/RegisterPage"
// import Link from 




export default function Register() {
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const email = localStorage.getItem("email");
        const password = localStorage.getItem("password");
        if (email && password) {
            window.location.href = "/dashboard";
        }
    }, []);

    const [showPassword, setShowPassword] = useState(false);

    const [confirmPassword, setConfirmPassword] = useState(false);

    const [errPass, setErrPass] = useState([]);
    const [errConfirmPass, setErrConfirmPass] = useState([]);
    

    // useEffect(() => {
    //     console.log(errPass)
    //     console.log(password.value) 
    //     console.log(confirmPassword) 
    // }, [confirmPassword]);

    
    const promise = () => new Promise((resolve) => setTimeout(() => resolve({ name: 'Sonner' }), 2000));

    const handleRegister = async (e) => {
        e.preventDefault();
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        if (!email || !password || !confirmPassword || !username) { 
            toast.error("Kesalahan", {
                description: "Harap isi semua kolom dengan benar",
            });
            return;
        } else if (password !== confirmPassword) {
            toast.error("Kesalahan", {
                description: "Password tidak cocok",
            });
            return;
        }

        setIsLoading(true);

        toast.promise(promise, {
            loading: 'Loading...',
            success: (data) => {
                setIsLoading(false)
                return `Register berhasil, tunggu...`;
            },
            error: 'Error',
        });

    }
    
    return (
        <RegisterPage isLoading={isLoading} showPassword={showPassword} setShowPassword={setShowPassword} handleRegister={handleRegister} setConfirmPassword={setConfirmPassword} setErrConfirmPass={setErrConfirmPass} setErrPass={setErrPass}/>
    )
}
