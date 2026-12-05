import React from 'react';
import Link from 'next/link';

const users = [
    {
        id: 1,
        title: "Getting Started With JavaScript",
        name: "Jinn Doe",
        category: "JavaScript",
        description: "Learn the basics of JavaScript and how it works."
    },
    {
        id: 2,
        title: "Getting Started With TypeScript",
        name: "Von Doe",
        category: "TypeScript",
        description: "Learn the basics of TypeScript and how it works."
    },
    {
        id: 3,
        title: "Getting Started With React",
        name: "Lone Doe",
        category: "React",
        description: "Learn the basics of React and how it works."
    },
    {
        id: 4,
        title: "Getting Started With Next.js",
        name: "Tone Doe",
        category: "Next.js",
        description: "Learn the basics of Next.js and how it works."
    },
    {
        id: 5,
        title: "Getting Started With Node.js",
        name: "Khon Doe",
        category: "Node.js",
        description: "Learn the basics of Node.js and how it works."
    },
    {
        id: 6,
        title: "Getting Started With Express.js",
        name: "Bion Doe",
        category: "Express.js",
        description: "Learn the basics of Express.js and how it works."
    },
    {
        id: 7,
        title: "Getting Started With React",
        name: "Lone Doe",
        category: "React",
        description: "Learn the basics of React and how it works."
    },
    {
        id: 8,
        title: "Getting Started With Node.js",
        name: "Khon Doe",
        category: "Node.js",
        description: "Learn the basics of Node.js and how it works."
    },
    {
        id: 9,
        title: "Getting Started With Express.js",
        name: "Bion Doe",
        category: "Express.js",
        description: "Learn the basics of Express.js and how it works."
    },
    {
        id: 10,
        title: "Getting Started With Express.js",
        name: "Bion Doe",
        category: "Express.js",
        description: "Learn the basics of Express.js and how it works."
    },
    {
        id: 11,
        title: "Getting Started With JavaScript",
        name: "Jinn Doe",
        category: "JavaScript",
        description: "Learn the basics of JavaScript and how it works."
    },
    {
        id: 12,
        title: "Getting Started With TypeScript",
        name: "Von Doe",
        category: "TypeScript",
        description: "Learn the basics of TypeScript and how it works."
    },
    {
        id: 13,
        title: "Getting Started With React",
        name: "Lone Doe",
        category: "React",
        description: "Learn the basics of React and how it works."
    },
    {
        id: 14,
        title: "Getting Started With Next.js",
        name: "Tone Doe",
        category: "Next.js",
        description: "Learn the basics of Next.js and how it works."
    },
    {
        id: 15,
        title: "Getting Started With Node.js",
        name: "Khon Doe",
        category: "Node.js",
        description: "Learn the basics of Node.js and how it works."
    },
    {
        id: 16,
        title: "Getting Started With Express.js",
        name: "Bion Doe",
        category: "Express.js",
        description: "Learn the basics of Express.js and how it works."
    },
    {
        id: 17,
        title: "Getting Started With React",
        name: "Lone Doe",
        category: "React",
        description: "Learn the basics of React and how it works."
    },
    {
        id: 18,
        title: "Getting Started With Node.js",
        name: "Khon Doe",
        category: "Node.js",
        description: "Learn the basics of Node.js and how it works."
    },
    {
        id: 19,
        title: "Getting Started With Express.js",
        name: "Bion Doe",
        category: "Express.js",
        description: "Learn the basics of Express.js and how it works."
    },
    {
        id: 20,
        title: "Getting Started With Express.js",
        name: "Bion Doe",
        category: "Express.js",
        description: "Learn the basics of Express.js and how it works."
    }
]


// const UsersPage = async() => {
//     const res = await fetch(blogsData);
//     const users = await res.json();

const UsersPage = () => {
    return (
        <div>
            <h2>Users Page: {users.length}</h2>

            <div className='grid grid-cols-3 gap-4'>
                {
                    users.map(user => 
                    <div key={user.id} className='card bg-base-100 shadow-sm'>
                        <div className='card-body'>
                            <h2 className='card-title'>{users.title}</h2>
                            <p></p>
                            <div className='card-actions justify-end'>
                                <Link href={`/users/${user.id}`}>
                                    <button className='btn btn-primary'>Show More</button>
                                </Link>
                            </div>
                        </div> 
                    </div>)
                }
            </div>
        </div>
    );
};

export default UsersPage;