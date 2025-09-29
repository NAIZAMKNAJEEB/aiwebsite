"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      className="relative bg-gray-50 min-h-[600px] flex items-center justify-start overflow-hidden"
      style={{ minHeight: 750 }}
    >
      <motion.div
        initial={{ scale: 1.05, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 0.8 }}
        transition={{
          duration: 1.5,
          ease: "easeOut",
          repeat: Infinity,
          repeatType: "reverse",
        }}
        className="absolute inset-0 w-full h-full z-0"
      >
        <Image
          src="/images/Hero.png"
          alt="Hero Background"
          layout="fill"
          objectFit="cover"
          quality={100}
          className="opacity-100"
          priority
        />
      </motion.div>
      <div className="relative z-10 container mx-auto flex flex-col items-start justify-center py-12 md:py-22 px-6 md:px-28 text-left w-full">
        <motion.h1
          className="text-3xl md:text-5xl text-gray-800 font-['Varela_Round']"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[36px] md:text-[70px] text-teal-600">
            Smarter AI.
          </span>
          <br />{" "}
          <span className="text-[44px] md:text-[80px] text-blue-900">
            Real Results.
          </span>
        </motion.h1>
        <p className="text-[22px] md:text-[40px] leading-[32px] md:leading-[46px] text-teal-600 mt-4">
          Fast, scalable AI solutions <br className="hidden md:block" /> built
          for real-world <br className="hidden md:block" /> enterprise impact
        </p>
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 mt-6 w-full md:w-auto">
          <a
            href="#"
            className="inline-block bg-blue-900 text-white px-4 py-2 md:px-6 md:py-3 rounded-full hover:bg-transparent hover:text-blue-900 border border-blue-900 transition text-sm md:text-base lg:text-lg w-full md:w-auto text-center"
          >
            Request a Demo
          </a>
          <a
            href="#"
            className="inline-block bg-blue-900 text-white px-4 py-2 md:px-6 md:py-3 rounded-full border border-blue-900 hover:bg-transparent hover:text-blue-900 transition text-sm md:text-base lg:text-lg w-full md:w-auto text-center"
          >
            Explore Platform
          </a>
        </div>
      </div>
    </section>
  );
}
