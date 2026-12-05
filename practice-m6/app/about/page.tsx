import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const AboutPage = () => {
    return (
            <div>
                <h2>About US</h2>
                <div className='grid grid-cols-3'>
                    <Image src="/Figma.svg" alt='Figma Logo' width={100} height={100}></Image>
                    <Image src="/Git.png" alt='Figma Logo' width={100} height={100}></Image>
                    <Image src="/Redis.svg" alt='Figma Logo' width={100} height={100}></Image>
                </div>
            </div>
    );
};

export default AboutPage;