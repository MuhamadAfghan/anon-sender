import LayoutDashboard from "@/components/dashboard/Layout";
import { Toaster } from "@/components/ui/sonner";
import Image from "next/image";
import Link from "next/link";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@/components/ui/alert-dialog"
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton"



export default function DashboardPage(){
    {/* <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt=""/> */}

    return (
        <LayoutDashboard>       
            <Toaster />
            <div className="mx-auto max-w-[42rem]">
                

                <div className="flex w-full">
                    <div className="w-full p-5 filter drop-shadow">
                        <div className="rounded-t-3xl flex flex-col items-center justify-center py-7 w-full bg-gradient-to-r from-[#40c9ff]  to-[#e81cff]">
                            {/* <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt=""/> */}
                            <Image src="https://pm1.narvii.com/5695/5906803f5bb71cb56533633c55b0214d803c3558_hq.jpg" alt="" width={70} height={70} className="object-cover w-24 h-24 border-4 border-white rounded-full" />
                            {/* <Skeleton className="w-24 h-24 bg-gray-100 rounded-full " /> */}
                        </div>
                        <div className="relative w-full py-8 text-center bg-white rounded-b-3xl px-7">
                            <h1 className="mt-1 text-xl font-bold text-center">Kirimi aku pesan anonim!</h1>
                            {/* <Skeleton className="mx-auto bg-gray-300 h-7 w-80 " />  */}

                            
                            <AlertDialog>
                            <AlertDialogTrigger>
                            <div className="absolute cursor-pointer top-5 right-5">
                                <svg xmlns="http://www.w3.org/2000/svg" className="" width="16" height="16" fill="currentColor"  viewBox="0 0 16 16">
                                    <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z"/>
                                    <path fillRule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"/>
                                </svg>
                                {/* <Skeleton className="w-5 h-5 bg-gray-300 rounded-md " />  */}

                            </div>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Konfigurasi tema pembicaraan</AlertDialogTitle>
                                <AlertDialogDescription>
                                <Input 
                                    label="Email"
                                    variant="bordered"
                                    placeholder="Enter your email"
                                    defaultValue="Kirimi aku pesan anonim!" 
                                    className="focus-visible:ring-none"
                                    />
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction className='bg-[#e81cff] hover:bg-[#9918a8]'>Continue</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                            </AlertDialog>
                        </div>
                    </div>
                </div>

                <div className="mt-5 text-zinc-700"> 
                    <h1 className="mt-1 mb-2 text-xl font-bold text-center">Bagikan keteman:</h1>
                    <div className="flex flex-col gap-3">
                        <div className="flex flex-col gap-3 px-4 py-5 text-center rounded-2xl bg-zinc-50">
                            <h1 className="mt-1 text-lg font-bold text-center">Langkah 1: Salin tautan di bawah</h1>
                            <p className="font-bold text-zinc-400">https://example.com</p>
                            <button className="rounded-full w-fit mx-auto px-10 border-[3px] border-[#40c9ff] to-[#e81cff] text-[#40c9ff] font-bold">Salin</button>
                            {/* <Skeleton className="w-56 h-5 mx-auto bg-gray-300 " />
                            <Skeleton className="w-24 h-5 mx-auto bg-gray-300 " /> */}
                        </div> 
                        <div className="flex flex-col gap-3 px-4 py-5 text-center rounded-2xl bg-zinc-50">
                            <h1 className="mt-1 text-lg font-bold text-center">Langkah 2: Bagikan keteman</h1>
                            <button className="rounded-full w-fit mx-auto px-10 bg-gradient-to-r from-[#40c9ff]  to-[#e81cff]  py-1 text-white font-bold">Bagikan!</button>
                            {/* <Skeleton className="w-24 h-5 mx-auto bg-gray-300 " />  */}
                        </div> 
                    </div>
                </div>
            </div>
        </LayoutDashboard>
    )
} 