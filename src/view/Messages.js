import { Skeleton } from "@/components/ui/skeleton"
import Link from "next/link";


export default function MessagesPage({messages, isFeched}) {

    return (
        <div className="p-4">
            {/* <h1 className="mb-4 text-2xl font-bold">Messages</h1> */}
            <div className="space-y-3">
            {isFeched ? (
                <>
                    <div className="relative flex items-center justify-between h-20 ">
                        <div className="space-y-2 ps-3">
                            <Skeleton className="h-4 w-[250px]" />
                            <Skeleton className="h-4 w-[200px]" />
                        </div>
                        <Skeleton className="rounded-full me-3 w-7 h-7" />
                        <Skeleton className="absolute w-full h-full bg-gray-100" />
                    </div> 
                    <div className="relative flex items-center justify-between h-20 ">
                        <div className="space-y-2 ps-3">
                            <Skeleton className="h-4 w-[250px]" />
                            <Skeleton className="h-4 w-[200px]" />
                        </div>
                        <Skeleton className="rounded-full me-3 w-7 h-7" />
                        <Skeleton className="absolute w-full h-full bg-gray-100" />
                    </div> 
                    <div className="relative flex items-center justify-between h-20 ">
                        <div className="space-y-2 ps-3">
                            <Skeleton className="h-4 w-[250px]" />
                            <Skeleton className="h-4 w-[200px]" />
                        </div>
                        <Skeleton className="rounded-full me-3 w-7 h-7" />
                        <Skeleton className="absolute w-full h-full bg-gray-100" />
                    </div> 
                    <div className="relative flex items-center justify-between h-20 ">
                        <div className="space-y-2 ps-3">
                            <Skeleton className="h-4 w-[250px]" />
                            <Skeleton className="h-4 w-[200px]" />
                        </div>
                        <Skeleton className="rounded-full me-3 w-7 h-7" />
                        <Skeleton className="absolute w-full h-full bg-gray-100" />
                    </div> 
                    <div className="relative flex items-center justify-between h-20 ">
                        <div className="space-y-2 ps-3">
                            <Skeleton className="h-4 w-[250px]" />
                            <Skeleton className="h-4 w-[200px]" />
                        </div>
                        <Skeleton className="rounded-full me-3 w-7 h-7" />
                        <Skeleton className="absolute w-full h-full bg-gray-100" />
                    </div> 
                </>
            ) : (
                <>
                    {messages.map((message) => (
                        <Link className="block" id={message.id} key={message.id} href={`/dashboard/messages/${message.id}`}>
                            <div className="p-4 bg-white border rounded-lg shadow-sm">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-semibold truncate">{message.content}</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="" className="bi bi-arrow-right-circle-fill" viewBox="0 0 16 16">
                                        <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0M4.5 7.5a.5.5 0 0 0 0 1h5.793l-2.147 2.146a.5.5 0 0 0 .708.708l3-3a.5.5 0 0 0 0-.708l-3-3a.5.5 0 1 0-.708.708L10.293 7.5z"/>
                                    </svg>
                                </div>
                                <p className="text-xs">{formatTimeAgo(message.timestamp)}</p>
                            </div>
                        </Link>
                    ))}
                </>
            )}

            

            </div>
        </div>
    )


    function formatTimeAgo(timestamp) {
        const now = new Date();
        const messageTime = new Date(timestamp);
        const diffInMinutes = Math.floor((now - messageTime) / (1000 * 60));

        if (diffInMinutes < 1) {
            return "Sekarang";
        } else if (diffInMinutes === 1) {
            return "1 menit yang lalu";
        } else if (diffInMinutes < 60) {
            return `${diffInMinutes} menit yang lalu`;
        } else if (diffInMinutes < 1440) {
            const diffInHours = Math.floor(diffInMinutes / 60);
            return `${diffInHours} jam yang lalu`;
        } else {
            const diffInDays = Math.floor(diffInMinutes / 1440);
            return `${diffInDays} hari yang lalu`;
        }
    }
}