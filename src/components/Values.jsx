const valuesData = [
	{
		id: 1,
		icon: '🛡️',
		title: 'Trust by Design',
		description:
			'Enterprise-grade security and governance are built into every solution.',
		position: 'top-left',
	},
	{
		id: 2,
		icon: '🎯',
		title: 'Results Over Hype',
		description:
			'Focus on measurable business outcomes, not just AI buzzwords.',
		position: 'top-right',
	},
	{
		id: 3,
		icon: '🧑‍🤝‍🧑',
		title: 'Human-Centric Transformation',
		description: 'AI designed to augment people, not replace them.',
		position: 'center',
	},
	{
		id: 4,
		icon: '🧱',
		title: 'Modular Extensibility',
		description: 'Build what you need, then expand.',
		position: 'bottom-left',
	},
	{
		id: 5,
		icon: '🔒',
		title: 'Secure Enterprise AI Deployment',
		description: 'Deploy AI with confidence and control.',
		position: 'bottom-right',
	},
];

const Values = () => {
	return (
		<section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-900">
			<div className="max-w-7xl mx-auto">
				<div className="text-center mb-16">
					<h2 className="text-2xl sm:text-4xl lg:text-[62px] lg:leading-[41px] text-base text-teal-500 ">
						Our ‘Smart’ Values
					</h2>
				</div>
				<div className="grid grid-cols-1 sm:grid-cols-2 sm:grid-rows-3 gap-8 sm:gap-10">
					{valuesData.slice(0, 2).map((value) => (
						<div
							key={value.id}
							className="p-4 sm:p-6 border border-white rounded-xl shadow-lg transition duration-300 hover:shadow-2xl hover:bg-teal-600 bg-transparent flex flex-col items-center w-full max-w-xs mx-auto"
						>
							<span className="text-3xl sm:text-4xl mb-4">{value.icon}</span>
							<h3 className="text-lg sm:text-xl font-bold text-white mb-2 text-center">
								{value.title}
							</h3>
							<p className="text-sm sm:text-base text-white text-center">
								{value.description}
							</p>
						</div>
					))}
					<div className="col-span-1 sm:col-span-2 flex justify-center">
						<div className="p-4 sm:p-6 border border-white rounded-xl shadow-lg transition duration-300 hover:shadow-2xl hover:bg-teal-600 bg-transparent w-full max-w-xs flex flex-col items-center mx-auto">
							<span className="text-3xl sm:text-4xl mb-4">
								{valuesData[2].icon}
							</span>
							<h3 className="text-lg sm:text-xl font-bold text-white mb-2 text-center">
								{valuesData[2].title}
							</h3>
							<p className="text-sm sm:text-base text-white text-center">
								{valuesData[2].description}
							</p>
						</div>
					</div>
					{valuesData.slice(3, 5).map((value) => (
						<div
							key={value.id}
							className="p-4 sm:p-6 border border-white rounded-xl shadow-lg transition duration-300 hover:shadow-2xl hover:bg-teal-600 bg-transparent flex flex-col items-center w-full max-w-xs mx-auto"
						>
							<span className="text-3xl sm:text-4xl mb-4">{value.icon}</span>
							<h3 className="text-lg sm:text-xl font-bold text-white mb-2 text-center">
								{value.title}
							</h3>
							<p className="text-sm sm:text-base text-white text-center">
								{value.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default Values;