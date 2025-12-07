import LayoutDashboard from '@/components/dashboard/Layout';
import MessagesPage from '@/view/Messages';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"


export default function Messages() {
    const router = useRouter();
    const { page } = router.query;
    const initialPage = parseInt(page, 10) || 1;

    const [currentPage, setCurrentPage] = useState(initialPage);
    const [totalPages, setTotalPages] = useState(1);
    const messagesPerPage = 10;

    const [messages, setMessages] = useState([]);
    const [isFeched, setIsFeched] = useState(true);

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const response = await axios.get(`/api/messages?page=${currentPage}&limit=${messagesPerPage}`);
                setMessages(response.data.messages);
                setTotalPages(response.data.totalPages);
                setIsFeched(false);
            } catch (error) {
                console.error('Error fetching messages:', error);
            }
        };

        fetchMessages();
    }, [currentPage]);

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
            router.push(`/dashboard/messages?page=${page}`, undefined, { shallow: true });
        }
    };

    const handlePreviousPage = () => {
        if (currentPage > 1) {
            handlePageChange(currentPage - 1);
        }
    };

    const handleNextPage = () => {
        if (currentPage < totalPages) {
            handlePageChange(currentPage + 1);
        }
    };

    const maxLinks = 6;
    const startPage = Math.floor((currentPage - 1) / maxLinks) * maxLinks + 1;
    const endPage = Math.min(startPage + maxLinks - 1, totalPages);

    return (
        <LayoutDashboard titlePage={'Pesan'}>
            <MessagesPage messages={messages} isFeched={isFeched} />
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange}>
                <PaginationContent className="flex-wrap justify-center">
                    <PaginationItem className="cursor-pointer ">
                        <PaginationPrevious onClick={handlePreviousPage} />
                    </PaginationItem>
                    {startPage > 1 && (
                        <PaginationItem className="cursor-pointer ">
                            <PaginationLink onClick={() => handlePageChange(startPage - 1)}>
                                ...
                            </PaginationLink>
                        </PaginationItem>
                    )}
                    {Array.from({ length: endPage - startPage + 1 }, (_, index) => (
                        <PaginationItem key={startPage + index} className="cursor-pointer ">
                            <PaginationLink  
                                onClick={() => handlePageChange(startPage + index)}
                                className={currentPage === startPage + index ? 'bg-blue-100 text-blue-600' : ''}
                            >
                                {startPage + index}
                            </PaginationLink>
                        </PaginationItem>
                    ))}
                    {endPage < totalPages && (
                        <PaginationItem className="cursor-pointer ">
                            <PaginationLink onClick={() => handlePageChange(endPage + 1)}>
                                ...
                            </PaginationLink>
                        </PaginationItem>
                    )}
                    <PaginationItem className="cursor-pointer ">
                        <PaginationNext onClick={handleNextPage} />
                    </PaginationItem>
                </PaginationContent>
            </Pagination>
        </LayoutDashboard>
    );
}