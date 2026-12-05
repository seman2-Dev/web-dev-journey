import React from 'react';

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

const UserDetailPage = async({params}) => {
    const {postId} = await params;
    // Load data from database
    // const res = await fetch (`https://jsonplaceholder.typicode.com/users/${userId}`);
    // const user = await res.json();

    const post = users.find(post => post.id === parseInt(postId));
    return (
        <div>
            <h2>user Detail page</h2>
            <h3>{post.name}</h3>
            <p>{users.category}</p>
        </div>
    );
};

export default UserDetailPage;