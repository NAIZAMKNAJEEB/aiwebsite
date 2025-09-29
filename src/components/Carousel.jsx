"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { GoArrowUpRight, GoChevronLeft, GoChevronRight } from "react-icons/go";
import { useRef } from "react";
import "swiper/css";
import Image from "next/image";

const testimonials = [
	{
		head:"Banking & Finance",
		para: "Automate document processing, fraud detection & compliance with AI-built for financial workflows.",
		image: "/images/Carousel1.png", // Place image in public/images/
	},
	{
		head:"Healthcare & Insurance",
		para: "Accelerate claims, improve patient experiences & reduce errors using healthcare-grade AI.",
		image: "/images/Carousel2.png",
	},
	{
		head:"Banking & Finance",
		para: "Automate document processing, fraud detection & compliance with AI-built for financial workflows.",
		image: "/images/Carousel1.png", // Place image in public/images/
	},
	{
		head:"Healthcare & Insurance",
		para: "Accelerate claims, improve patient experiences & reduce errors using healthcare-grade AI.",
		image: "/images/Carousel2.png",
	},
	
];

export default function Carousel() {
	const swiperRef = useRef(null);
	return (
		<div className="py-16 relative">
			<h2 className="text-3xl md:text-4xl font-bold text-center text-teal-600 mb-4">
				Smart Solutions. Real Impact.
			</h2>
			<h3 className="font-['Quicksand'] text-blue-900 text-center text-base md:text-lg lg:text-xl font-medium mb-5">
				From Finance to Healthcare, Legal to Ops - We Power It All.
			</h3>
			<p className="font-['Quicksand'] text-blue-900 text-center text-xs md:text-sm lg:text-base max-w-2xl mx-auto mb-8">
				Whether you're automating compliance in banking, streamlining claims in
				healthcare, accelerating legal reviews, or optimizing enterprise
				workflows — our platform adapts to your domain and delivers real,
				measurable outcomes.
			</p>
			<Swiper
				slidesPerView={1}
				breakpoints={{
					640: { slidesPerView: 1 },
					768: { slidesPerView: 2 },
					1024: { slidesPerView: 2 }
				}}
				loop
				spaceBetween={-100}
				onSwiper={(swiper) => {
					swiperRef.current = swiper;
				}}
			>
				{testimonials.map((testimonial, index) => (
					<SwiperSlide key={index}>
						<section className="bg-white py-20 px-6 lg:px-24">
							<div className="rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl bg-gray-100 flex flex-col md:flex-row justify-center items-start gap-0 text-center md:text-left w-full max-w-2xl mx-auto min-h-[350px] relative overflow-hidden">
								{/* Image row */}
								<div className="flex justify-center items-center w-full md:w-2/5 md:justify-center md:items-center md:pl-6 md:ml-4 min-h-[350px]">
									<Image
										src={testimonial.image}
										alt={testimonial.head}
										width={360}
										height={280}
										className="w-[360px] h-[280px] object-center md:mb-0"
									/>
								</div>
								{/* Text row */}
								<div className="p-8 pt-10 flex flex-col items-start text-left w-full max-w-xl mx-auto md:w-3/5 justify-start">
									<h1 className="text-[30px] text-center text-teal-600 mb-4 ">
										{testimonial.head}
									</h1>
									<p className="font-['Quicksand'] text-blue-900">
										{testimonial.para}
									</p>
								</div>
								{/* Inner curved effect at bottom right */}
								<div className="absolute bottom-0 right-0 w-20 h-20 bg-white rounded-tl-[10px] flex items-center justify-center" style={{ boxShadow: '0 0 0 0' }}>
									<button className="w-16 h-16 rounded-full bg-transparent border-2 border-teal-400 flex items-center justify-center shadow hover:bg-teal-50 transition-all duration-300 z-10" aria-label="View Details">
										<GoArrowUpRight className="text-teal-400 text-4xl" />
									</button>
								</div>
							</div>
						</section>
					</SwiperSlide>
				))}
			</Swiper>

			{/* Carousel navigation buttons */}
			<div className="absolute left-1/2 bottom-4 z-20 flex gap-4 -translate-x-1/2 mb-8">
				<button
					className="w-12 h-12 rounded-full bg-white border-2 border-teal-400 flex items-center justify-center shadow hover:bg-teal-50 transition-all duration-300"
					aria-label="Previous Slide"
					onClick={() => swiperRef.current?.slidePrev()}
				>
					<GoChevronLeft className="text-teal-400 text-3xl" />
				</button>
				<button
					className="w-12 h-12 rounded-full bg-white border-2 border-teal-400 flex items-center justify-center shadow hover:bg-teal-50 transition-all duration-300"
					aria-label="Next Slide"
					onClick={() => swiperRef.current?.slideNext()}
				>
					<GoChevronRight className="text-teal-400 text-3xl" />
				</button>
			</div>
		</div>
	);
}
