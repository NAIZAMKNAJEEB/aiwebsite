"use client";

import Image from "next/image";
import { SlControlPlay } from "react-icons/sl";

export default function Platform() {
    return (
        <section className="py-20 bg-slate-300 relative overflow-hidden">
            <div className="absolute inset-0 w-full h-full bg-gray-500/60 backdrop-blur-2xl z-10 pointer-events-none"></div>
            <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 flex justify-center items-center" style={{ minHeight: 500 }}>
                <div className="relative flex justify-center items-center w-full h-[400px] lg:h-[500px]">
                    <div className="absolute inset-0 z-0 flex justify-center items-center">
                        <Image
                            src="/images/platform.png"
                            alt="Explore our Smarter AI Platform"
                            width={700}
                            height={120}
                            priority
                            className="object-cover blur-sm scale-105"
                        />
                    </div>
                    <div className="absolute inset-0 flex flex-col justify-center items-center z-10 gap-6">
                        <h2 className="text-[40px] md:text-[60px] lg:text-[80px] text-blue-900 text-center">
                            Explore our Smarter AI Platform
                        </h2>
                        <button
                            className="w-14 h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-full flex items-center justify-center text-white text-xl md:text-2xl shadow-lg transition hover:scale-105"
                            style={{
                                background: "linear-gradient(180deg, #004487 0%, #009588 100%)"
                            }}
                        >
                            <SlControlPlay />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
