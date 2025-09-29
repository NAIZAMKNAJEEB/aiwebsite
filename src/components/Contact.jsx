import React from 'react';
import Link from 'next/link';

const Contact = () => {
    return (
        <section className="py-10 px-4 sm:px-6 lg:px-8 text-center border-b">
            <div className="max-w-7xl mx-auto">
                <p className="text-base sm:text-xl lg:text-3xl lg:leading-tight text-blue-900 mb-8 max-w-md sm:max-w-2xl lg:max-w-4xl mx-auto font-['Quicksand']">
                    Ready to transform your enterprise with smarter AI?
                    Contact us to schedule a personalized demo or discuss your use case with our experts.
                </p>
                <Link href="/contact">
                    <button className="bg-blue-900 text-base sm:text-lg lg:text-xl text-white px-6 py-3 rounded-full w-full sm:w-auto max-w-xs mx-auto block">
                        Contact Now
                    </button>
                </Link>
            </div>
        </section>
    );
};

export default Contact;