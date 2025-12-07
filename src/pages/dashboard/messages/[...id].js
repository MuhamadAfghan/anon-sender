import React from 'react';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import DetailMessage from '../../../view/DetailMessage';
import html2canvas from 'html2canvas';

const MessageDetailPage = () => {
    const router = useRouter();
    const { id } = router.query;
    const [randomGradient, setRandomGradient] = useState('from-[#40c9ff] to-[#e81cff]');
    const [message, setMessage] = useState(null);
    const [isFeched, setIsFeched] = useState(true);
    const [isDownload, setIsDownload] = useState(false);

    const changeGradient = () => {
        const lisGradient = [
            'from-[#40c9ff] to-[#e81cff]',
            'from-[#F5AC43] to-[#D0449A]',
            'from-[#515EBB] to-[#7C39B1]',
            'from-[#F8CE33] to-[#FE4A29]',
            'from-[#177AC3] to-[#F97932]',
            'from-[#1AB3D0] to-[#FCF222]',
            'from-[#89D31C] to-[#33B634]',
        ];

        const randomGradient = lisGradient[Math.floor(Math.random() * lisGradient.length)];
        setRandomGradient(randomGradient);
        localStorage.setItem('gradient', randomGradient);
    };

    useEffect(() => {
        if (localStorage.getItem('gradient')) {
            setRandomGradient(localStorage.getItem('gradient'));
        }
        
        const fetchMessage = async () => {
            try {
                const response = await axios.get('/api/messages?id=' + id);
                setMessage(response.data.message);   
                setIsFeched(false);
            } catch (error) {
                console.error('Error fetching message:', error);
            }
        };

        if (id) {
            fetchMessage();
        }
    }, [id]);

    const promise = (id) => new Promise((resolve, reject) => {
        try {
            localStorage.setItem("user", JSON.stringify({ id }));
            setTimeout(() => {
                resolve({ name: 'Login berhasil, tunggu...' });
            }, 2000);
        } catch (error) {
            reject(error);
        }
    });

    const handleSaveMessage = async () => {
        if (!id) {
            toast.error("Kesalahan", {
                description: "Harap isi semua kolom dengan benar",
            });
            return;
        }

        toast.promise(promise(id), {
            loading: 'Loading...',
            success: (data) => {
                return data.name;
            },
            error: 'Error',
        });
    };

    const downloadCapture = (title) => new Promise((resolve, reject) => {
        const node = document.getElementById('capture');
        if (!node) {
            reject('Pesan tidak ditemukan');
            return;
        }

        if (!html2canvas) {
            reject('Fitur tidak didukung di browser ini');
            return;
        }

        html2canvas(node).then((canvas) => {
            const imgData = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            if (typeof link.download === 'undefined') {
                reject('Download attribute is not supported in this browser');
                return;
            }
            link.href = imgData;
            link.download = `AMS(${title}).png`;
            link.click();
            resolve('Dukungan browser baik-baik saja, gambar diunduh');
        }).catch((error) => {
            reject(`Error capturing the element: ${error.message}`);
        });
    });

    const handleCapture = async (title) => {
        toast.promise(downloadCapture(title), {
            loading: 'Cek dukungan browser...',
            success: (data) => {
                return data;
            },
            error: (error) => {
                return error;
            },
        });
    };

    // const handleCapture = (title) => {
    //     const node = document.getElementById('capture');
    //     html2canvas(node).then((canvas) => {
    //         const imgData = canvas.toDataURL('image/png');
    //         const link = document.createElement('a');
    //         link.href = imgData;
    //         link.download = `AMS(${title}).png`;
    //         link.click();
    //     });
    // }

    return (
        <DetailMessage
            handleCapture={handleCapture}
            message={message}
            isFeched={isFeched}
            changeGradient={changeGradient}
            handleSaveMessage={handleSaveMessage}
            randomGradient={randomGradient}
        />
    );
};

export default MessageDetailPage;