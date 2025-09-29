const Status = () => {
    return (
        <section className="bg-blue-900 text-white py-16 px-6 lg:px-24 text-center">
            <h2 className="text-teal-400 text-2xl md:text-3xl lg:text-4xl font-bold mb-4">AI That Moves Business</h2>
            <p className="text-white font-light text-base md:text-lg mb-12 max-w-sm md:max-w-lg mx-auto">Unlocking measurable business outcomes and real value across industries</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-xs md:max-w-5xl mx-auto">
                <div className="flex flex-col items-center">
                    <span className="text-3xl md:text-5xl font-extrabold text-white">74%</span>
                    <h3 className="font-['Quicksand'] text-teal-400 mt-4 text-base md:text-xl leading-7 md:leading-10 font-extralight">Faster Time-to-Value</h3>
                    <p className='font-["Quicksand"] text-xs md:text-sm'>Rapid deployment delivers AI benefits in weeks, not years.</p>
                </div>
                <div className="flex flex-col items-center">
                    <span className="text-3xl md:text-5xl font-extrabold text-white">83%</span>
                    <h3 className="font-['Quicksand'] text-teal-400 mt-4 text-base md:text-xl leading-7 md:leading-10 font-extralight">Optimized Cost Structure</h3>
                    <p className='font-["Quicksand"] text-xs md:text-sm'>Streamlined operations and automation drive efficiency.</p>
                </div>
                <div className="flex flex-col items-center">
                    <span className="text-3xl md:text-5xl font-extrabold text-white">78%</span>
                    <h3 className="font-['Quicksand'] text-teal-400 mt-4 text-base md:text-xl leading-7 md:leading-10 font-extralight">Accelerated Innovation Velocity</h3>
                    <p className='font-["Quicksand"] text-xs md:text-sm'>Teams can experiment and launch ideas faster than ever.</p>
                </div>
            </div>
        </section>
    );
};

export default Status;
