import Image from "next/image";
import Link from "next/link";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,  
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu"
import { useState, useEffect } from "react";
import axios from "axios";
import { Skeleton } from "@/components/ui/skeleton"
  

export default function Aside() {
    const [messages, setMessages] = useState([]);
    const [isFeched, setIsFeched] = useState(false);

    useEffect(() => {
        setIsFeched(true)
        const fetchMessages = async () => {
            try {
                const response = await axios.get('/api/messages?page=1&limit=2');
                console.log(response.data.messages);
                setMessages(response.data.messages);
                setIsFeched(false)
            } catch (error) {
                console.error('Error fetching messages:', error);
            }
        };

        fetchMessages();
    }, []);

    return (
        <div className="sticky top-0 right-0 flex flex-col w-full max-w-md gap-3 mx-5 mt-5 ms-0  max-[1400px]:hidden">
            <div className="flex items-center justify-between ">
                {/* <header>
                    <Link href="/dashboard/save-messages" className="relative inline-block p-2 rounded-md bg-zinc-100 text-zinc-800">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="text-zinc-700" viewBox="0 0 16 16">
                            <path d="M2 4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v11.5a.5.5 0 0 1-.777.416L7 13.101l-4.223 2.815A.5.5 0 0 1 2 15.5z"/>
                            <path d="M4.268 1A2 2 0 0 1 6 0h6a2 2 0 0 1 2 2v11.5a.5.5 0 0 1-.777.416L13 13.768V2a1 1 0 0 0-1-1z"/>
                        </svg>

                        <span className="absolute right-0 inline-flex items-center justify-center px-2 py-1 text-[.7rem] font-bold leading-none text-blue-100 transform translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/80 top-1">
                            34
                        </span>
                    </Link>
                </header> */}
                
                
                <DropdownMenu className="">
                <DropdownMenuTrigger>
                <section className="flex items-center justify-end gap-2">
                    <div className="flex flex-col items-end justify-end ">
                        <h4 className="font-bold ">@anonsender</h4>
                        {/* <Skeleton className="w-24 h-4 bg-gray-100 " /> */}
                        <p className="text-xs text-zinc-600">anonsender@gmail.com</p>
                        {/* <Skeleton className="h-3 mt-1 bg-gray-100 w-36 " /> */}
                    </div>
                    {/* <Image src="https://private-user-images.githubusercontent.com/151376017/363417164-09280813-1038-4a1e-a3dc-f6b295065031.jpeg?jwt=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3MjUxMTE5NzYsIm5iZiI6MTcyNTExMTY3NiwicGF0aCI6Ii8xNTEzNzYwMTcvMzYzNDE3MTY0LTA5MjgwODEzLTEwMzgtNGExZS1hM2RjLWY2YjI5NTA2NTAzMS5qcGVnP1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9QUtJQVZDT0RZTFNBNTNQUUs0WkElMkYyMDI0MDgzMSUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyNDA4MzFUMTM0MTE2WiZYLUFtei1FeHBpcmVzPTMwMCZYLUFtei1TaWduYXR1cmU9NzVhNGIzZjBlNDhhNzIxOThmMDQ3NGRmNmI2OTQ4NzcwNGUzMThiMzI2MjRkNDFhMGJlNWEyMDBmNTYxNTdiNCZYLUFtei1TaWduZWRIZWFkZXJzPWhvc3QmYWN0b3JfaWQ9MCZrZXlfaWQ9MCZyZXBvX2lkPTAifQ.F8sLHNPEjKL9MxmVGU3RAx08flBRcL2E5JB2gFvaYAE" alt="" width={45} height={45} className="rounded-full" />  */}
                    <Image src="https://pm1.narvii.com/5695/5906803f5bb71cb56533633c55b0214d803c3558_hq.jpg" alt="" width={45} height={45} className="object-cover w-[45px] h-[45px] rounded-full" /> 
                    {/* <Skeleton className="w-12 h-12 bg-gray-100 rounded-full " /> */}
                </section>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    {/* <DropdownMenuLabel>Menu</DropdownMenuLabel> */}
                    {/* <DropdownMenuSeparator /> */}
                    {/* <DropdownMenuItem>
                        <Link href="/dashboard" className="relative">
                            <div className="flex items-center gap-3 ">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-person" viewBox="0 0 16 16">
                                <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"/>
                            </svg>
                                Profil
                            </div>
                        </Link>
                    </DropdownMenuItem> */}
                    <DropdownMenuItem>
                        <Link href="/dashboard" className="relative">
                            <div className="flex items-center gap-3">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-gear" viewBox="0 0 16 16">
                                <path d="M8 4.754a3.246 3.246 0 1 0 0 6.492 3.246 3.246 0 0 0 0-6.492M5.754 8a2.246 2.246 0 1 1 4.492 0 2.246 2.246 0 0 1-4.492 0"/>
                                <path d="M9.796 1.343c-.527-1.79-3.065-1.79-3.592 0l-.094.319a.873.873 0 0 1-1.255.52l-.292-.16c-1.64-.892-3.433.902-2.54 2.541l.159.292a.873.873 0 0 1-.52 1.255l-.319.094c-1.79.527-1.79 3.065 0 3.592l.319.094a.873.873 0 0 1 .52 1.255l-.16.292c-.892 1.64.901 3.434 2.541 2.54l.292-.159a.873.873 0 0 1 1.255.52l.094.319c.527 1.79 3.065 1.79 3.592 0l.094-.319a.873.873 0 0 1 1.255-.52l.292.16c1.64.893 3.434-.902 2.54-2.541l-.159-.292a.873.873 0 0 1 .52-1.255l.319-.094c1.79-.527 1.79-3.065 0-3.592l-.319-.094a.873.873 0 0 1-.52-1.255l.16-.292c.893-1.64-.902-3.433-2.541-2.54l-.292.159a.873.873 0 0 1-1.255-.52zm-2.633.283c.246-.835 1.428-.835 1.674 0l.094.319a1.873 1.873 0 0 0 2.693 1.115l.291-.16c.764-.415 1.6.42 1.184 1.185l-.159.292a1.873 1.873 0 0 0 1.116 2.692l.318.094c.835.246.835 1.428 0 1.674l-.319.094a1.873 1.873 0 0 0-1.115 2.693l.16.291c.415.764-.42 1.6-1.185 1.184l-.291-.159a1.873 1.873 0 0 0-2.693 1.116l-.094.318c-.246.835-1.428.835-1.674 0l-.094-.319a1.873 1.873 0 0 0-2.692-1.115l-.292.16c-.764.415-1.6-.42-1.184-1.185l.159-.291A1.873 1.873 0 0 0 1.945 8.93l-.319-.094c-.835-.246-.835-1.428 0-1.674l.319-.094A1.873 1.873 0 0 0 3.06 4.377l-.16-.292c-.415-.764.42-1.6 1.185-1.184l.292.159a1.873 1.873 0 0 0 2.692-1.115z"/>
                            </svg>
                                Pengaturan
                            </div>
                        </Link>
                        
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                    <Link href="/dashboard" className="relative text-red-500">
                            <div className="flex items-center gap-3">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-box-arrow-right" viewBox="0 0 16 16">
                                <path fillRule="evenodd" d="M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0z"/>
                                <path fillRule="evenodd" d="M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708z"/>
                            </svg>
                                Log out
                            </div>
                        </Link>
                    </DropdownMenuItem> 
                </DropdownMenuContent>
                </DropdownMenu>

            </div>

            <div className="flex flex-col items-center w-full gap-2 p-5 text-center rounded-lg bg-zinc-50 ">
                <div>
                    <Image src="https://pm1.narvii.com/5695/5906803f5bb71cb56533633c55b0214d803c3558_hq.jpg" alt="" width={250} height={250} className="rounded-lg object-cover w-[250px] h-[250px]" /> 
                    {/* <Image src="https://private-user-images.githubusercontent.com/151376017/363417164-09280813-1038-4a1e-a3dc-f6b295065031.jpeg?jwt=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3MjUxMTE5NzYsIm5iZiI6MTcyNTExMTY3NiwicGF0aCI6Ii8xNTEzNzYwMTcvMzYzNDE3MTY0LTA5MjgwODEzLTEwMzgtNGExZS1hM2RjLWY2YjI5NTA2NTAzMS5qcGVnP1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9QUtJQVZDT0RZTFNBNTNQUUs0WkElMkYyMDI0MDgzMSUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyNDA4MzFUMTM0MTE2WiZYLUFtei1FeHBpcmVzPTMwMCZYLUFtei1TaWduYXR1cmU9NzVhNGIzZjBlNDhhNzIxOThmMDQ3NGRmNmI2OTQ4NzcwNGUzMThiMzI2MjRkNDFhMGJlNWEyMDBmNTYxNTdiNCZYLUFtei1TaWduZWRIZWFkZXJzPWhvc3QmYWN0b3JfaWQ9MCZrZXlfaWQ9MCZyZXBvX2lkPTAifQ.F8sLHNPEjKL9MxmVGU3RAx08flBRcL2E5JB2gFvaYAE" alt="" width={45} height={45} className="rounded-3xl" />  */}
                        {/* <Skeleton className="mx-auto bg-gray-200 w-60 h-60" /> */}
                    <div className="mt-2">
                        <h1 className="text-lg font-bold">MuhamadAfghan</h1>
                        {/* <Skeleton className="w-40 h-5 mx-auto bg-gray-200" /> */}
                        <p className="m-0 font-medium">anonsender@gmail.com</p>
                        {/* <Skeleton className="w-full h-5 mx-auto mt-2 bg-gray-200" /> */}
                    </div>
                </div>

                <section className="flex flex-col w-full gap-2 mt-10">
                    <Link href="/dashboard/messages" className="w-full">
                        <div className="flex items-center justify-between w-full gap-2 p-2 text-center rounded-md text-zinc-700 bg-zinc-100">
                            <div className="flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg"  width="20" height="20" fill="currentColor" className="bi bi-envelope-at" viewBox="0 0 16 16">
                                    <path d="M2 2a2 2 0 0 0-2 2v8.01A2 2 0 0 0 2 14h5.5a.5.5 0 0 0 0-1H2a1 1 0 0 1-.966-.741l5.64-3.471L8 9.583l7-4.2V8.5a.5.5 0 0 0 1 0V4a2 2 0 0 0-2-2zm3.708 6.208L1 11.105V5.383zM1 4.217V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v.217l-7 4.2z"/>
                                    <path d="M14.247 14.269c1.01 0 1.587-.857 1.587-2.025v-.21C15.834 10.43 14.64 9 12.52 9h-.035C10.42 9 9 10.36 9 12.432v.214C9 14.82 10.438 16 12.358 16h.044c.594 0 1.018-.074 1.237-.175v-.73c-.245.11-.673.18-1.18.18h-.044c-1.334 0-2.571-.788-2.571-2.655v-.157c0-1.657 1.058-2.724 2.64-2.724h.04c1.535 0 2.484 1.05 2.484 2.326v.118c0 .975-.324 1.39-.639 1.39-.232 0-.41-.148-.41-.42v-2.19h-.906v.569h-.03c-.084-.298-.368-.63-.954-.63-.778 0-1.259.555-1.259 1.4v.528c0 .892.49 1.434 1.26 1.434.471 0 .896-.227 1.014-.643h.043c.118.42.617.648 1.12.648m-2.453-1.588v-.227c0-.546.227-.791.573-.791.297 0 .572.192.572.708v.367c0 .573-.253.744-.564.744-.354 0-.581-.215-.581-.8Z"/>
                                </svg> <span className="text-sm">Pesan Masuk</span>
                            </div>
                            <span className="px-2 py-1 text-sm font-medium rounded-md ">234</span>
                            {/* <Skeleton className="w-8 h-5 bg-gray-300 " /> */}

                        </div>
                    </Link>
                    <Link href="/dashboard/save-messages" className="w-full">
                        <div className="flex items-center justify-between w-full gap-2 p-2 text-center rounded-md text-zinc-700 bg-zinc-100">
                            <div className="flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-bookmark" viewBox="0 0 16 16">
                                <path d="M2 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v13.5a.5.5 0 0 1-.777.416L8 13.101l-5.223 2.815A.5.5 0 0 1 2 15.5zm2-1a1 1 0 0 0-1 1v12.566l4.723-2.482a.5.5 0 0 1 .554 0L13 14.566V2a1 1 0 0 0-1-1z"/>
                            </svg> <span className="text-sm">Pesan Disimpan</span>
                            </div>
                            <span className="px-2 py-1 text-sm font-medium rounded-md ">34</span>
                            {/* <Skeleton className="w-8 h-5 bg-gray-300 " /> */}

                        </div>
                    </Link>
                </section>
            </div>  
            
            <div className="flex flex-col w-full gap-2 p-5 rounded-lg bg-zinc-50 ">
                <div className="flex items-center justify-between w-full gap-2"> 
                    <h1 className="text-lg font-bold text-zinc-700">Pesan Terbaru</h1> 
                    <Link href="/dashboard/messages" className="text-sm font-medium text-blue-500">Lihat semua</Link>
                </div>

                <section className="flex flex-col w-full ">

                    {isFeched  ? (
                        <>
                            <div className="flex items-center justify-between w-full gap-2 p-2 text-start text-zinc-700 ">
                                <div className="flex items-center gap-2 l">
                                    <Skeleton className="w-8 h-8 bg-gray-200 rounded-xl" /> 
                                    <Skeleton className="w-32 h-4 bg-gray-200 " /> 
                                </div>
                                    <Skeleton className="w-16 h-4 bg-gray-200 " /> 
                            </div>
                            <div className="flex items-center justify-between w-full gap-2 p-2 text-start text-zinc-700 ">
                                <div className="flex items-center gap-2 l">
                                    <Skeleton className="w-8 h-8 bg-gray-200 rounded-xl" /> 
                                    <Skeleton className="w-32 h-4 bg-gray-200 " /> 
                                </div>
                                    <Skeleton className="w-16 h-4 bg-gray-200 " /> 
                            </div>
                        </>
                    ) : 
                        messages.map((msg) => (
                            <Link key={msg.id} href={`/dashboard/messages/${msg.id}`} className="w-full truncate">
                                <div className="flex items-center justify-between w-full gap-2 p-2 text-start text-zinc-700 ">
                                    <div className="flex items-center gap-2 l">
                                        <section className="p-2 text-rose-600 bg-rose-50 rounded-xl">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" fill="currentColor" className="bi bi-envelope-heart" viewBox="0 0 16 16">
                                                <path fillRule="evenodd" d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l3.235 1.94a2.8 2.8 0 0 0-.233 1.027L1 5.384v5.721l3.453-2.124q.219.416.55.835l-3.97 2.443A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741l-3.968-2.442q.33-.421.55-.836L15 11.105V5.383l-3.002 1.801a2.8 2.8 0 0 0-.233-1.026L15 4.217V4a1 1 0 0 0-1-1zm6 2.993c1.664-1.711 5.825 1.283 0 5.132-5.825-3.85-1.664-6.843 0-5.132"/>
                                            </svg>
                                        </section> 
                                    <span className="text-sm truncate">{msg.content}</span>
                                    </div>
                                    <span className="text-xs">1 menit yang lalu</span>
                                </div>
                            </Link> 
                        ))} 

                    {/* <Link href="/dashboard" className="w-full truncate">
                        <div className="flex items-center justify-between w-full gap-2 p-2 text-center rounded-md text-zinc-700 ">
                            <div className="flex items-center gap-2 l">
                                <section className="p-2 bg-rose-50 rounded-xl text-rose-600">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" fill="currentColor" className="bi bi-envelope-heart" viewBox="0 0 16 16">
                                        <path fillRule="evenodd" d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l3.235 1.94a2.8 2.8 0 0 0-.233 1.027L1 5.384v5.721l3.453-2.124q.219.416.55.835l-3.97 2.443A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741l-3.968-2.442q.33-.421.55-.836L15 11.105V5.383l-3.002 1.801a2.8 2.8 0 0 0-.233-1.026L15 4.217V4a1 1 0 0 0-1-1zm6 2.993c1.664-1.711 5.825 1.283 0 5.132-5.825-3.85-1.664-6.843 0-5.132"/>
                                    </svg>
                                </section> 
                            </div>
                            <span className="text-sm truncate">Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime distinctio doloremque ducimus asperiores amet architecto. Suscipit eaque perferendis tempore reprehenderit, hic a dignissimos, commodi tenetur, cumque modi iste quasi necessitatibus maxime in consectetur perspiciatis quaerat expedita dolores? Reiciendis, totam nobis.</span>
                            <span className="text-xs">1 menit yang lalu</span>
                        </div>
                    </Link> 
                    <Link href="/dashboard" className="w-full truncate">
                        <div className="flex items-center justify-between w-full gap-2 p-2 text-center rounded-md text-zinc-700 ">
                            <div className="flex items-center gap-2 l">
                                <section className="p-2 bg-rose-50 rounded-xl text-rose-600">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" fill="currentColor" className="bi bi-envelope-heart" viewBox="0 0 16 16">
                                        <path fillRule="evenodd" d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l3.235 1.94a2.8 2.8 0 0 0-.233 1.027L1 5.384v5.721l3.453-2.124q.219.416.55.835l-3.97 2.443A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741l-3.968-2.442q.33-.421.55-.836L15 11.105V5.383l-3.002 1.801a2.8 2.8 0 0 0-.233-1.026L15 4.217V4a1 1 0 0 0-1-1zm6 2.993c1.664-1.711 5.825 1.283 0 5.132-5.825-3.85-1.664-6.843 0-5.132"/>
                                    </svg>
                                </section> 
                            </div>
                            <span className="text-sm truncate">Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime distinctio doloremque ducimus asperiores amet architecto. Suscipit eaque perferendis tempore reprehenderit, hic a dignissimos, commodi tenetur, cumque modi iste quasi necessitatibus maxime in consectetur perspiciatis quaerat expedita dolores? Reiciendis, totam nobis.</span>
                            <span className="text-xs">1 menit yang lalu</span>
                        </div>
                    </Link> */}
                </section>
            </div>  
        </div>
    )
}