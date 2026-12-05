import React from 'react';

// Todo fetch data from an API instead of using static data
const blogsData = [
    {
        id: 1,
        title: "Getting Started With JavaScript",
        author: "Jinn Doe",
        category: "JavaScript",
        description: "Learn the basics of JavaScript and how it works."
    },
    {
        id: 2,
        title: "Getting Started With TypeScript",
        author: "Von Doe",
        category: "TypeScript",
        description: "Learn the basics of TypeScript and how it works."
    },
    {
        id: 3,
        title: "Getting Started With React",
        author: "Lone Doe",
        category: "React",
        description: "Learn the basics of React and how it works."
    },
    {
        id: 4,
        title: "Getting Started With Next.js",
        author: "Tone Doe",
        category: "Next.js",
        description: "Learn the basics of Next.js and how it works."
    },
    {
        id: 5,
        title: "Getting Started With Node.js",
        author: "Khon Doe",
        category: "Node.js",
        description: "Learn the basics of Node.js and how it works."
    },
    {
        id: 6,
        title: "Getting Started With Express.js",
        author: "Bion Doe",
        category: "Express.js",
        description: "Learn the basics of Express.js and how it works."
    },
]

const PostDetailsPage = async({params}) => {
    const {postId} = await params;
    // Load data from database
    const post = blogsData.find(post => post.id === parseInt(postId));
    return (
        <div>
            <h2>Post Details page: {postId}</h2>
            {
                post && <div>
                    <h3>{post.title}</h3>
                    <p>by {post.author}</p>
                    <p>{post.description}</p>
                </div>
            }
        </div>
    );
};

export default PostDetailsPage;