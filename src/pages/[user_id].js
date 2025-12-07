import Textarea from '@mui/joy/Textarea';
import { Button } from "@mui/joy";
import { useState } from "react";  
import { Toaster, toast } from 'sonner'
import AiButton from "@/components/animata/button/ai-button";
import Link from "next/link";


export async function getServerSideProps(context) {
    const { params } = context;
    const { user_id } = params;
    return {
        props: {
            user_id: user_id
        }
    }
}

export default function SendMessage({ user_id }) {
    const [loading, setLoading] = useState(false);

    const [promptInput, setPromptInput] = useState("");

    const [response, setResponse] = useState("");

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const prompt = promptInput;
        if (prompt === "") {
            setError("Tolong isi prompt anda")
            return;
        }

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    prompt: prompt,
                    user_id: user_id
                }),
            });

            const data = await response.json();
            if (response.status !== 200) {
                throw data.error || new Error(`Request failed with status ${response.status}`);
            }

            setResponse(data.result);
            setPromptInput("");
            setError("");
            setSuccess("Pesan terkirim");

        } catch (error) {
            console.error(error);
            setError("Terjadi kesalahan saat mengirim pesan");
        }
    }

    const handleChange = (e) => {
        setPromptInput(e.target.value);
    }

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSubmit(e);
        }
    }

    const handleClear = () => {
        setResponse("");
        setPromptInput("");
        setError("");
        setSuccess("");
    }

    const changePrompt = (e) => {
        const randomPrompt = [
            "Lagu favorit di Spotify apa?",
            "Liburan kemana yang paling seru buat kamu?",
            "Film atau series apa yang lagi kamu tonton sekarang?",
            "Ada rekomendasi tempat makan enak di sini?",
            "Hobi baru apa yang lagi kamu tekuni?",
            "Kamu biasanya ngabisin waktu weekend buat apa?",
            "Artis atau band favorit kamu siapa?",
            "Pernah ketemu idola kamu secara langsung?",
            "Apa sih resolusi kamu tahun ini?",
            "Pernah ngalamin kejadian lucu waktu traveling?",
            "Kamu lebih suka kopi atau teh?",
            "Game apa yang lagi sering kamu mainin?",
            "Apakah kamu punya bucket list tempat yang pengen kamu kunjungi?",
            "Kamu biasanya nongkrong di mana?",
            "Apa makanan favorit kamu?",
            "Social media apa yang paling sering kamu pake?",
            "Kamu lebih suka kerja pagi atau malam?",
            "Pernah ikut konser atau festival musik? Bagaimana pengalamannya?",
            "Kamu suka baca buku genre apa?",
            "Aplikasi apa yang menurut kamu paling berguna sehari-hari?",
            "Apa sih cita-cita waktu kecil kamu?",
            "Tempat nongkrong favorit kamu di kota ini apa?",
            "Menurut kamu, teknologi yang paling keren sekarang ini apa?",
            "Pernah coba olahraga ekstrem? Gimana rasanya?",
            "Siapa influencer yang sering kamu ikutin?",
            "Punya tips belajar atau kerja yang efektif gak?",
            "Musik genre apa yang paling kamu suka?",
            "Pernah ngalamin kejadian aneh atau seru waktu kuliah?",
            "Ada tips buat jaga kesehatan di tengah kesibukan?",
            "Kamu lebih suka hangout di dalam atau di luar ruangan?",
            "Apa acara TV favorit kamu waktu kecil?",
            "Pernah ikut event yang sangat berkesan? Event apa itu?",
            "Menurut kamu, gadget yang paling penting apa?",
            "Kamu lebih suka nonton di bioskop atau streaming di rumah?",
            "Ada aplikasi editing foto atau video yang kamu rekomendasiin?",
            "Kamu lebih suka fashion yang casual atau formal?",
            "Ada rutinitas pagi yang selalu kamu lakukan?",
            "Punya playlist khusus buat jalan-jalan?",
            "Pernah ngerasain makanan dari negara lain? Bagaimana rasanya?",
            "Apa motivasi kamu buat tetap semangat setiap hari?",
            "Tempat impian kamu buat menetap di masa depan?",
            "Kamu lebih suka hujan atau cerah?",
            "Pernah nyobain diet atau gaya hidup sehat tertentu?",
            "Ada pengalaman volunteer atau kegiatan sosial yang berkesan?",
            "Punya tempat favorit buat cari inspirasi?",
            "Apa gadget yang paling sering kamu pake sehari-hari?",
            "Menurut kamu, media sosial lebih banyak manfaatnya atau keburukannya?",
            "Pernah belajar bahasa baru? Bahasa apa itu?",
            "Kalau bisa pilih satu kemampuan super, kamu mau apa?"
        ]

        setPromptInput(randomPrompt[Math.floor(Math.random() * randomPrompt.length)]);
    }

    const promise = () => new Promise((resolve) => setTimeout(() => resolve({ name: 'Sonner' }), 2000));

    
    const handleClick = () => {
        setLoading(true);
        toast.promise(promise, {
            loading: 'Loading...',
            success: (data) => {
                return `Pesan berhasil dikirim ke @${user_id}!`;
            },
            error: 'Error',
        });
        setTimeout(() => {
            setLoading(false);
        }, 2000);

        setTimeout(() => {
            setPromptInput('');
        }, 2000);   
    }

    return  (
        <main className={`flex bg-gradient-to-b from-[#40c9ff]  to-[#e81cff] min-h-screen flex-col items-center justify-between p-7 md:p-10`} >
            <div className="z-10 flex flex-col items-center justify-between w-full h-full max-w-xl text-sm">
                <Toaster 
                    position={typeof window === 'undefined' ? 'bottom-center' : window.innerWidth < 768 ? "bottom-center" : "top-left"} 
                    closeButton 
                />
                <form className="w-full max-w-2xl mx-auto ">
                    <div className="w-full p-5 leading-4 bg-white rounded-t-3xl">
                            @{user_id} 
                        <h1 className="font-bold ">
                            Beri saya pesan rahasia!
                        </h1>
                    </div> 
                    <div className="relative w-full px-3 mb-2 bg-white/50 rounded-b-3xl">
                        <Textarea
                            id='promptInput'
                            autoComplete='off'
                            autoFocus
                            minRows={4}
                            placeholder='Beri saya pesan rahasia...'
                            maxRows={5}
                            variant='soft'
                            required 
                            value={promptInput}
                            onChange={handleChange}
                            onKeyDown={handleKeyDown}
                            // className='text-base'
                            sx={{ 
                            color: 'black',
                            width: '100%',
                            backgroundColor: 'transparent',
                            fontWeight: 'bold',
                            fontSize: '1.1rem',
                            boxShadow: 'none',
                            '&::before': {
                                border: 'none',
                                transform: 'scaleX(0)',
                                left: '2.5px',
                                right: '2.5px',
                                bottom: 0,
                                top: 'unset',
                                transition: 'transform .15s cubic-bezier(0.1,0.9,0.2,1)',
                                borderRadius: 0,
                                borderBottomLeftRadius: '64px 20px',
                                borderBottomRightRadius: '64px 20px',
                            }, 
                            }}/>

                            <button type='button' onClick={changePrompt} className='absolute p-2 text-xl rounded-full bg-white/30 bottom-4 right-4'>🎲</button>
                        
                    </div>
                    {promptInput.length > 0 ? (
                        <Button 
                        variant="" 
                        sx={{
                            width: '100%',  
                            // mt: 2,
                            borderRadius: '64px',       
                            backgroundColor: '#000000',
                            // pb: 1.5,
                            color: 'white',
                            fontSize: '1rem',
                            mb: .8,
                            }}
                        onClick={handleClick}
                        loading={loading}
                        size="lg"
                        >
                        Kirim!
                    </Button>
                    ) : (
                        <div className="mb-2 text-xs font-bold text-center text-zinc-700">
                            Masukkan pesan rahasia
                        </div>
                    )}
                    <Link href="/auth/login">
                        <AiButton  className="pulse"/>
                    </Link>
                </form> 
            </div>

            <div className="flex flex-col items-center justify-center w-full h-full max-w-xl text-sm">
                {/* <Button 
                    variant="" 
                    sx={{
                        width: '100%',  
                        mt: 2,
                        borderRadius: '64px',
                        backgroundColor: '#000000',
                        py: 1.5,
                        color: 'white',
                        fontSize: '1rem',
                        }}
                        className="font-bold pulse"
                    onClick={handleClick}
                    loading={loading}
                    size="lg"
                    >
                    Kirim!
                </Button> */}
            </div>
                
            
        </main>
    ) ;
}




