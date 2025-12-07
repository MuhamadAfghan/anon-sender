import React from 'react'; 
import LayoutDashboard from '@/components/dashboard/Layout'; 

import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
  } from "@/components/ui/drawer"
import { Button } from '@/components/ui/button'; 
import { Toaster } from '@/components/ui/sonner'; 
import { Skeleton } from "@/components/ui/skeleton"

export default function DetailMessage({message, randomGradient, changeGradient, handleSaveMessage, handleCapture, isFeched}) {``
    return (
        <LayoutDashboard titlePage={'Message Detail'}>
            <Toaster
                    position={typeof window === 'undefined' ? 'bottom-center' : window.innerWidth < 768 ? "bottom-center" : "bottom-right"} 
                    closeButton 
                />
            <div id='capture' className="w-full max-w-xl p-5 py-10 mx-auto h-full max-h-[800px] filter drop-shadow">
                <div >
                    <div id='gradient-background' className={`rounded-t-3xl flex flex-col items-center justify-center py-7 w-full bg-gradient-to-r ${randomGradient}`}>
                        <h1 className="mt-1 text-xl font-bold text-center text-white">Kirimi aku pesan anonim!</h1>
                    </div>
                    <div className="relative w-full py-8 text-center bg-zinc-50 rounded-b-3xl px-7">
                        {isFeched && !message ? (
                            <Skeleton className="w-56 mx-auto bg-gray-100 rounded-full h-7 " />
                        ) : (
                            <h1 className="mt-1 text-xl font-semibold text-center">{message?.content}</h1>
                        )}
                    </div>
                </div>

                <div id="action" className="flex items-center justify-center gap-3 mt-10">
                        <button onClick={() => changeGradient()}>
                            <div className="p-1 rounded-full cursor-pointer bg-zinc-100" >
                            <svg width="36" height="36" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0)"><path d="M8 8h8c0-1.5-.4-2.8-1.1-4L8 8z" fill="#F5AC43"/><path d="M8 8l-6.9 4c.7 1.2 1.7 2.2 2.9 2.9L8 8z" fill="#515EBB"/><path d="M8 8v8c1.5 0 2.8-.4 4-1.1L8 8z" fill="#D0449A"/><path d="M4 14.9c1.2.7 2.5 1.1 4 1.1V8l-4 6.9z" fill="#7C39B1"/><path d="M14.9 4c-.7-1.2-1.7-2.2-2.9-2.9L8 8l6.9-4z" fill="#F8CE33"/><path d="M8 8H0c0 1.5.4 2.8 1.1 4L8 8z" fill="#177AC3"/><path d="M8 8l4 6.9c1.2-.7 2.2-1.7 2.9-2.9L8 8z" fill="#FE4A29"/><path d="M8 8l6.9 4c.7-1.2 1.1-2.5 1.1-4H8z" fill="#F97932"/><path d="M8 8L1.1 4C.4 5.2 0 6.5 0 8h8z" fill="#1AB3D0"/><path d="M8 8l4-6.9C10.8.4 9.5 0 8 0v8z" fill="#FCF222"/><path d="M8 0C6.5 0 5.2.4 4 1.1L8 8V0z" fill="#89D31C"/><path d="M8 8L4 1.1C2.8 1.8 1.8 2.8 1.1 4L8 8z" fill="#33B634"/></g><defs><clipPath id="clip0"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></svg>
                            </div>
                        </button>
                        <div className="p-2 rounded-full cursor-pointer bg-zinc-100" onClick={() => handleCapture(message?.content)}>
                            <svg xmlns="http://www.w3.org/2000/svg" className='w-7 h-7' viewBox="0 0 24 24" version="1.1">
                                    <title>screenshot_line</title>
                                    <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
                                        <g id="Design" transform="translate(-624.000000, 0.000000)" fill-rule="nonzero">
                                            <g id="screenshot_line" transform="translate(624.000000, 0.000000)">
                                                <path d="M24,0 L24,24 L0,24 L0,0 L24,0 Z M12.5934901,23.257841 L12.5819402,23.2595131 L12.5108777,23.2950439 L12.4918791,23.2987469 L12.4918791,23.2987469 L12.4767152,23.2950439 L12.4056548,23.2595131 C12.3958229,23.2563662 12.3870493,23.2590235 12.3821421,23.2649074 L12.3780323,23.275831 L12.360941,23.7031097 L12.3658947,23.7234994 L12.3769048,23.7357139 L12.4804777,23.8096931 L12.4953491,23.8136134 L12.4953491,23.8136134 L12.5071152,23.8096931 L12.6106902,23.7357139 L12.6232938,23.7196733 L12.6232938,23.7196733 L12.6266527,23.7031097 L12.609561,23.275831 C12.6075724,23.2657013 12.6010112,23.2592993 12.5934901,23.257841 L12.5934901,23.257841 Z M12.8583906,23.1452862 L12.8445485,23.1473072 L12.6598443,23.2396597 L12.6498822,23.2499052 L12.6498822,23.2499052 L12.6471943,23.2611114 L12.6650943,23.6906389 L12.6699349,23.7034178 L12.6699349,23.7034178 L12.678386,23.7104931 L12.8793402,23.8032389 C12.8914285,23.8068999 12.9022333,23.8029875 12.9078286,23.7952264 L12.9118235,23.7811639 L12.8776777,23.1665331 C12.8752882,23.1545897 12.8674102,23.1470016 12.8583906,23.1452862 L12.8583906,23.1452862 Z M12.1430473,23.1473072 C12.1332178,23.1423925 12.1221763,23.1452606 12.1156365,23.1525954 L12.1099173,23.1665331 L12.0757714,23.7811639 C12.0751323,23.7926639 12.0828099,23.8018602 12.0926481,23.8045676 L12.108256,23.8032389 L12.3092106,23.7104931 L12.3186497,23.7024347 L12.3186497,23.7024347 L12.3225043,23.6906389 L12.340401,23.2611114 L12.337245,23.2485176 L12.337245,23.2485176 L12.3277531,23.2396597 L12.1430473,23.1473072 Z" id="MingCute" fill-rule="nonzero">

                                </path>
                                                <path d="M17,5 C18.0543909,5 18.9181678,5.81587733 18.9945144,6.85073759 L19,7 L19,17 L21,17 C21.5523,17 22,17.4477 22,18 C22,18.51285 21.613973,18.9355092 21.1166239,18.9932725 L21,19 L19,19 L19,21 C19,21.5523 18.5523,22 18,22 C17.48715,22 17.0644908,21.613973 17.0067275,21.1166239 L17,21 L17,7 L9,7 L9,5 L17,5 Z M6,2 C6.51283143,2 6.93550653,2.38604429 6.9932722,2.88337975 L7,3 L7,17 L15,17 L15,19 L7,19 C5.94563773,19 5.08183483,18.18415 5.00548573,17.1492661 L5,17 L5,7 L3,7 C2.44772,7 2,6.55228 2,6 C2,5.48716857 2.38604429,5.06449347 2.88337975,5.0067278 L3,5 L5,5 L5,3 C5,2.44772 5.44772,2 6,2 Z" id="形状" fill="#e81cff">

                                </path>
                                            </g>
                                        </g>
                                    </g>
                            </svg>
                        </div>
                        <button onClick={() => handleSaveMessage()}>
                            <div className="p-2 rounded-full cursor-pointer bg-zinc-100" >
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#e81cff" class="bi bi-bookmark" viewBox="0 0 16 16">
                                {message && message.isSave ? (
                                    <path d="M2 2v13.5a.5.5 0 0 0 .74.439L8 13.069l5.26 2.87A.5.5 0 0 0 14 15.5V2a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2"/>
                                ) : (
                                    <path d="M2 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v13.5a.5.5 0 0 1-.777.416L8 13.101l-5.223 2.815A.5.5 0 0 1 2 15.5zm2-1a1 1 0 0 0-1 1v12.566l4.723-2.482a.5.5 0 0 1 .554 0L13 14.566V2a1 1 0 0 0-1-1z"/>
                                )}
                                </svg>                       
                            </div>
                        </button>
                        <Drawer>
                            <DrawerTrigger>
                                    <div className="p-2 rounded-full cursor-pointer bg-zinc-100" >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#e81cff" class="bi bi-bookmark" viewBox="0 0 16 16">
                                        <path d="M13.5 1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M11 2.5a2.5 2.5 0 1 1 .603 1.628l-6.718 3.12a2.5 2.5 0 0 1 0 1.504l6.718 3.12a2.5 2.5 0 1 1-.488.876l-6.718-3.12a2.5 2.5 0 1 1 0-3.256l6.718-3.12A2.5 2.5 0 0 1 11 2.5m-8.5 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m11 5.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"/>
                                        </svg>                       
                                    </div>
                            </DrawerTrigger>
                            <DrawerContent>
                                <DrawerHeader>
                                <DrawerTitle>Are you absolutely sure?</DrawerTitle>
                                <DrawerDescription>This action cannot be undone.</DrawerDescription>
                                </DrawerHeader>
                                <DrawerFooter>
                                <Button>Submit</Button>
                                <DrawerClose>
                                    <Button variant="outline">Cancel</Button>
                                </DrawerClose>
                                </DrawerFooter>
                            </DrawerContent>
                        </Drawer>
                </div> 

            </div>
        </LayoutDashboard>
    )
}