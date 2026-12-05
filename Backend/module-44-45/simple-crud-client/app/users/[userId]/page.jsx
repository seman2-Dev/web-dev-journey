import React from 'react';

const userDetailsPage = async({params}) => {
    const {userId} = await params;
    const apiUrl =
        process.env.USERS_API_URL ?? process.env.NEXT_PUBLIC_USERS_API_URL ?? 'http://localhost:5001';
    const res = await fetch(`${apiUrl.replace(/\/$/, '')}/users/${encodeURIComponent(userId)}`);
    const contentType = res.headers.get('content-type') ?? '';

    if (!res.ok || !contentType.includes('application/json')) {
        const responseBody = await res.text();
        return (
            <div>
                <h2>User Details</h2>
                <p role="alert">
                    Unable to load user: {responseBody.slice(0, 200)}
                </p>
            </div>
        );
    }

    const user = await res.json();
    return (
        <div>
            <h2>User Details</h2>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
        </div>
    );
};

export default userDetailsPage;