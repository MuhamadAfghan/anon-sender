import LayoutDashboard from '@/components/dashboard/Layout';
import Image from 'next/image';
import { useState } from 'react';

export default function Profile() {
    const [user, setUser] = useState({
        name: 'John Doe',
        email: 'john.doe@example.com',
        avatar: 'https://via.placeholder.com/150'
    });

    return (
        <LayoutDashboard titlePage={'Profile'}>
            <div className="max-w-4xl p-6 mx-auto bg-white rounded-lg shadow-md">
                <div className="flex items-center space-x-6">
                    <Image src={user.avatar} alt="User Avatar" width={150} height={150} className="rounded-full" />
                    <div>
                        <h2 className="text-2xl font-bold">{user.name}</h2>
                        <p className="text-gray-600">{user.email}</p>
                    </div>
                </div>
                <div className="mt-6">
                    <h3 className="text-xl font-semibold">About Me</h3>
                    <p className="mt-2 text-gray-700">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.</p>
                </div>
            </div>
        </LayoutDashboard>
    );
}