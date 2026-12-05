import React from 'react';
import UserCard from '@/components/UserCard';

const UsersPage = async () => {
    const apiUrl =
        process.env.USERS_API_URL ?? process.env.NEXT_PUBLIC_USERS_API_URL ?? 'http://localhost:5001';
    let users;
    let errorMessage;

    try {
        const response = await fetch(`${apiUrl.replace(/\/$/, '')}/users`);
        const contentType = response.headers.get('content-type') ?? '';

        if (!response.ok || !contentType.includes('application/json')) {
            const responseBody = await response.text();
            throw new Error(
                `Users API returned ${response.status} ${response.statusText}: ${responseBody.slice(0, 200)}`,
            );
        }

        users = await response.json();
        if (!Array.isArray(users)) {
            throw new Error('Users API returned an invalid response');
        }
    } catch (error) {
        console.error('Unable to load users', error);
        errorMessage = `Unable to load users from ${apiUrl}. Make sure the CRUD server is running.`;
    }

    return (
        <div className="p-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid lg:grid-cols-3 lg:gap-4">
            {errorMessage ? (
                <p role="alert">{errorMessage}</p>
            ) : (
                users.map(user => <UserCard key={user._id} user={user}></UserCard>)
            )}
        </div>
    );
};

export default UsersPage;