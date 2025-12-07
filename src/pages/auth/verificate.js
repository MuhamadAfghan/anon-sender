import { useState } from "react";
import VerificatePage from "../../view/auth/VerificatePage";
import { toast } from "sonner";


export default function Verificate() {
    const [isLoading, setIsLoading] = useState(false);
    
    const promise = (code) => new Promise((resolve) => setTimeout(() => resolve({ data: code }), 2000));
    
    

    const handleVerificate = async (code) => {
        // e.preventDefault();


        setIsLoading(true);

        toast.promise(promise(code), {
            loading: 'Loading...',
            success: (data) => {
                setIsLoading(false);
                return (
                    <div>
                        <h4>You submitted the following values:</h4>
                        <pre className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
                            <code className="text-white">{JSON.stringify(data, null, 2)}</code>
                        </pre>
                    </div>
                )
            },
            error: 'Error',
        });
    }

    const handleResend = async (e) => {
        e.preventDefault();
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
        <VerificatePage isLoading={isLoading} handleVerificate={handleVerificate} handleResend={handleResend} />
    )
}