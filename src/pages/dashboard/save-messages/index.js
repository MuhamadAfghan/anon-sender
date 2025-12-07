 
import LayoutDashboard from '@/components/dashboard/Layout';
import MessagesPage from '@/view/Messages';
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Messages() {
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const response = await axios.get('/api/messages?isSave=true');
                setMessages(response.data.messages);
            } catch (error) {
                console.error('Error fetching messages:', error);
            }
        };

        fetchMessages();
    }, []);

    return (
        <LayoutDashboard titlePage={'Disimpan'}>
            <MessagesPage messages={messages} />
        </LayoutDashboard>
    );
}

