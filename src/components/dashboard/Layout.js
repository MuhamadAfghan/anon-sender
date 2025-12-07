import Link from "next/link";
import Aside from "./Aside";
import Sidebar from "./Sidebar";
import SideMenuBtn from "../SideMenuBtn";
import { useState,useEffect } from 'react'
import Navbar from "./Navbar";
import BlurryBlob from "../animata/background/blurry-blob";
import Image from "next/image";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,  
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu"

export default function LayoutDashboard({children, titlePage}) {

    const [crossed, setCrossedState] = useState(false)
 

    return (
        <div className="flex justify-between min-h-screen gap-3 max-xl:w-full font-poppins-medium">
            <div onClick={() => setCrossedState((e) => !e)} className={`fixed top-0  z-50 right-0   h-screen w-full bg-zinc-100/70 blur-md ${crossed ? 'block' : 'hidden'}`}></div>
            <Sidebar crossed={crossed} setCrossedState={setCrossedState} id="sidebar"/>
            {/* <BlurryBlob
            className="rounded-xl opacity-45"
            firstBlobColor="bg-purple-400"
            secondBlobColor="bg-blue-400"
            /> */}

            <div className="flex justify-between w-full md:w-[calc(100%-20rem)] gap-3 ms-auto ">
                <Navbar crossed={crossed} setCrossedState={setCrossedState} className="fixed  bg-white max-md:shadow-sm z-40 p-5 w-full md:w-[calc(100%-300px)]">
                   
                        <div className="w-full max-w-[64rem]">
                        {titlePage ? (
                        <h1 className="text-xl font-bold uppercase text-zinc-800">{titlePage}</h1>
                    ) : (
                        <Link href="/">
                            <h1 className="text-xl font-bold md:hidden text-zinc-800">AnonSender</h1>
                        </Link>
                    )}
                        {/* <div className="flex items-center justify-center gap-5 pt-2 text-base uppercase">
                            <Link href="/dashboard" className="font-bold text-zinc-800">Beranda</Link>
                            <Link href="/dashboard" className="font-bold text-zinc-300">Pesan</Link>
                            <Link href="/dashboard" className="font-bold text-zinc-300 max-md:hidden">Disimpan</Link>
                        </div> */}
                        </div>

                    <div className="flex min-w-[29rem] items-center justify-between max-[1400px]:hidden pe-7">
                        <header>
                            {/* <Link href="/dashboard/save-messages" className="relative inline-block p-2 rounded-md bg-zinc-100 text-zinc-800">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="text-zinc-700" viewBox="0 0 16 16">
                                    <path d="M2 4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v11.5a.5.5 0 0 1-.777.416L7 13.101l-4.223 2.815A.5.5 0 0 1 2 15.5z"/>
                                    <path d="M4.268 1A2 2 0 0 1 6 0h6a2 2 0 0 1 2 2v11.5a.5.5 0 0 1-.777.416L13 13.768V2a1 1 0 0 0-1-1z"/>
                                </svg>

                                <span className="absolute right-0 inline-flex items-center justify-center px-2 py-1 text-[.7rem] font-bold leading-none text-blue-100 transform translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/80 top-1">
                                    34
                                </span>
                            </Link> */}
                        </header>
                        
                        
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
                </Navbar>
                <div className="relative w-full max-w-5xl px-4 pt-12 my-5 max-lg:pe-4">
                    {children}
                </div>


            <Aside/>
            </div>
        </div>
    )
}