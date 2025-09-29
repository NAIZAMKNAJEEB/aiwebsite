"use client";

import Image from "next/image";
import { IoPersonCircleSharp } from "react-icons/io5";
import { SlCalender } from "react-icons/sl";

const Blogs = [
    {
        id: 1,
        title: "Scalable AI",
        description:
            "Enterprise-ready infrastructure designed to grow with your business.",
        image: "/images/Blog1.png", // save this in /public/images
    },
    {
        id: 2,
        title: "Secure by Design",
        description:
            "Advanced security features built to protect your data and operations.",
        image: "/images/Blog2.png",
    },
    {
        id: 3,
        title: "Smarter Decisions",
        description:
            "Turn complex data into actionable insights with AI-driven tools.",
        image: "/images/Blog3.png",
    },
];

export default function Blog() {
    return (
        <section className="py-20 bg-blue-900">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
                {/* Section Title */}
                <h2 className="text-4xl font-bold text-teal-500 sm:text-5xl max-w-xl mx-auto">
                    Insights That Power Action.
                </h2>
                <p className="text-lg max-w-4xl mx-auto mt-4 text-white">
                    Stay ahead with expert articles on AI, business automation, and actionable intelligence. Discover trends, tips, and real-world strategies to drive smarter decisions and better outcomes.
                </p>

                {/* Features Grid */}
                <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {Blogs.map((feature) => (
                        <div
                            key={feature.id}
                            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition p-2 max-w-[300px] w-[280px] mx-auto flex flex-col items-center text-center h-[316px]"
                        >
                            <div className="w-60 h-40 relative ">
                                <Image
                                    src={feature.image}
                                    alt={feature.title}
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <div className="mt-4 flex gap-3 justify-center w-full items-center">
                                <div className="flex items-center px-2 py-1 rounded-full bg-zinc-100 text-teal-600 font-semibold shadow hover:bg-teal-900 transition text-[11px]">
                                    <IoPersonCircleSharp size={18} className="mr-1" /> Luca
                                    Borreani
                                </div>
                                <div className="flex items-center px-2 py-1 rounded-full bg-zinc-100 text-teal-600 font-semibold shadow hover:bg-teal-900 transition text-[11px]">
                                    <SlCalender  size={16} className="mr-1" /> March 17, 2025
                                </div>
                            </div>

                            <p className="mt-3 text-blue-900 text-sm">
                                {feature.description}
                            </p>
                            <div className="mt-4 flex gap-3 justify-start w-full">
                                <button className="mx-3 px-6 py-1 rounded-full bg-teal-600 text-white font-semibold shadow hover:bg-teal-900 transition">
                                    View
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-10 flex justify-center">
                    <a
                        href="#"
                        className="inline-block bg-white text-blue-900 px-8 py-3 rounded-full shadow-lg hover:bg-teal-600 hover:text-blue-900 border border-blue-900 transition text-lg"
                    >
                        Read More
                    </a>
                </div>
            </div>
        </section>
    );
}
