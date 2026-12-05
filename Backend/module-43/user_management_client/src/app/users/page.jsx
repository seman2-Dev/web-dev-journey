import React, { Suspense } from 'react';
import Users from '@/app/components/users/Users';

const usersPromise = async () => {
    const response = await fetch('http://localhost:5000/users', {
        cache: 'no-store'
    });

    if (!response.ok) {
        throw new Error(`Users API returned ${response.status}`);
    }

    const contentType = response.headers.get('content-type');
    if (!contentType?.includes('application/json')) {
        throw new Error('Users API did not return JSON. Start user_management_server on port 5000.');
    }

    return response.json();
};

const UserPage = () => {
    return (
        <div>
            <h2>Users data coming soon:</h2>
            <Suspense fallback={<div>Loading...</div>}>
                <Users usersPromise={usersPromise} />
            </Suspense>
        </div>
    );
};

export default UserPage;