'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

interface ArticleCardProps {
    id: string
    title: string
    excerpt?: string
    category: string
    image: string
    date: string
    link: string
}

export default function ArticleCard({
    id,
    title,
    category,
    image,
    date,
    link
}: ArticleCardProps) {
    const [imageError, setImageError] = useState(false)

    return (
        <div className="block group">
            <div
                className="relative w-full max-w-[456px] h-[400px] md:h-[600px] transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl mx-auto">
                {/* SVG Background avec coin coupé */}
                <svg
                    className="absolute inset-0 w-full h-full"
                    viewBox="0 0 456 756"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0 12C0 5.3726 5.37258 0 12 0H443.603C450.231 0 455.603 5.37258 455.603 12V655.215C455.603 658.123 454.547 660.932 452.631 663.12L374.273 752.611C371.995 755.213 368.704 756.706 365.245 756.706H12C5.3726 756.706 0 751.333 0 744.706V12Z"
                        fill="#DAEEF2"
                    />
                </svg>

                {/* Triangle noir animé au hover dans le coin coupé */}
                <Link href={link} className="absolute bottom-0 right-0 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-500 ease-out transform translate-y-full translate-x-full group-hover:translate-y-0 group-hover:translate-x-0">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="83"
                        height="94"
                        viewBox="0 0 83 94"
                        fill="none"
                        className="transition-all duration-500"
                    >
                        <path
                            d="M83 82C83 88.6274 77.6274 94 71 94H0L83 0V82ZM52.3779 59.1025C51.8833 58.5533 51.0376 58.5085 50.4883 59.0029C49.9389 59.4976 49.895 60.3442 50.3896 60.8936L60.8926 72.5586L50.7529 72.0273C50.015 71.9889 49.3855 72.556 49.3467 73.2939C49.3081 74.0321 49.8752 74.6615 50.6133 74.7002L63.9795 75.4004C64.0236 75.4027 64.0681 75.4034 64.1123 75.4014C64.1242 75.4008 64.1366 75.3973 64.1484 75.3965C64.1807 75.3941 64.213 75.3924 64.2451 75.3877C64.254 75.3864 64.2636 75.3843 64.2725 75.3828C64.3919 75.3628 64.5092 75.3273 64.6211 75.2744C64.6293 75.2705 64.6374 75.2658 64.6455 75.2617C64.7515 75.2089 64.853 75.1426 64.9453 75.0596C65.2199 74.8123 65.3678 74.4768 65.3857 74.1348L66.0859 60.7686C66.1246 60.0304 65.5584 59.4001 64.8203 59.3613C64.0822 59.3226 63.4519 59.8899 63.4131 60.6279L62.8818 70.7676L52.3779 59.1025Z"
                            fill="#2F2F2F"
                        />
                    </svg>
                </Link>

                {/* Contenu de la carte */}
                <div className="relative z-10 h-full flex flex-col gap-[20px] md:gap-[30px] p-[20px] md:p-[40px]">
                    {/* Image de l'article */}
                    <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-white">
                        {!imageError ? (
                            <Image
                                src={image}
                                alt={title}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                onError={() => setImageError(true)}
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-100">
                                <span className="text-sm">Image</span>
                            </div>
                        )}
                    </div>

                    {/* Badge de catégorie */}
                    <div
                        className="inline-flex items-center justify-center h-6 px-2 rounded-full bg-[#FCE8E1] self-start">
                        <span
                            style={{
                                color: '#FF6B35',
                                fontFamily: 'Inter, sans-serif',
                                fontSize: '14px',
                                fontWeight: 600,
                                lineHeight: '20px'
                            }}
                        >
                            {category}
                        </span>
                    </div>

                    {/* Titre/Description */}
                    <h3
                        className="text-lg md:text-xl font-normal text-black leading-tight"
                    >
                        {title}
                    </h3>

                    {/* Spacer pour pousser la date en bas */}
                    <div className="flex-grow" />

                    {/* Date de publication */}
                    <time
                        className="mt-auto text-sm md:text-base text-gray-600 italic"
                    >
                        {date}
                    </time>
                </div>
            </div>
        </div>
    )
}
