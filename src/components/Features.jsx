"use client";

import Image from "next/image";

const features = [
	{
		id: 1,
		title: "Scalable AI",
		description:
			"Enterprise-ready infrastructure designed to grow with your business.",
		image: "/images/features-1.png", // save this in /public/images
	},
	{
		id: 2,
		title: "Secure by Design",
		description:
			"Advanced security features built to protect your data and operations.",
		image: "/images/features-2.png",
	},
	{
		id: 3,
		title: "Smarter Decisions",
		description:
			"Turn complex data into actionable insights with AI-driven tools.",
		image: "/images/features-3.png",
	},
];

export default function Features() {
	return (
		<section className="py-20 bg-white">
			<div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
				{/* Section Title */}
				<h2 className="text-3xl font-bold text-blue-900 sm:text-4xl">
					Built for Enterprise.
					<br />Engineered for Impact.
				</h2>

				{/* Features Grid */}
				<div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
					{features.map((feature) => (
						<div
							key={feature.id}
							className="bg-teal-600 rounded-2xl shadow-lg hover:shadow-xl transition p-2 max-w-[300px] w-[280px] mx-auto flex flex-col items-center text-center h-[316px]"
						>
							<div className="w-60 h-40 relative mb-6">
								<Image
									src={feature.image}
									alt={feature.title}
									fill
									className="object-contain"
								/>
							</div>
							<h3 className="text-xl font-semibold text-white">
								{feature.title}
							</h3>
							<p className="mt-3 text-white text-sm">
								{feature.description}
							</p>
						</div>
					))}
				</div>
				<div className="mt-10 flex justify-center">
					<a
						href="#"
						className="inline-block bg-blue-900 text-white px-8 py-3 rounded-full shadow-lg hover:bg-transparent hover:text-blue-900 border border-blue-900 transition text-lg"
					>
						Explore our Platform
					</a>
				</div>
			</div>
		</section>
	);
}
