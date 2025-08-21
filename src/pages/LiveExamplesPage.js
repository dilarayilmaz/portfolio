import React from 'react';
import { getOptimizedImageUrl } from '../utils/imageOptimization';

const liveExamples = [
    {
        title: 'Agacla',
        image: '/images/agacla.png',
        url: 'https://agacla.com',
    },
    {
        title: 'Agacla Social Media',
        image: '/images/agaclasocial.png',
        url: 'https://www.instagram.com/agaclaapp/',
    },
    {
        title: 'Aptlytic',
        image: '/images/aptlytic.png',
        url: 'https://aptlytic.web.app',
    },
    {
        title: 'Moodin',
        image: '/images/moodin.png',
        url: 'https://moodin-4b020.web.app',
    },
    {
        title: 'Social Media Management Dashboard',
        image: '/images/socialdashboard.png',
        url: 'https://socialmediadashboardx.web.app',
    },
    {
        title: 'Bizlinker',
        image: '/images/bizlinker.png',
        url: 'https://getbizlinker.site',
    },
];

const LiveExamplesPage = () => {
    return (
        <section className="min-h-screen py-20 px-6 bg-gradient-to-br from-[#F5F5F5] via-[#F5F5F5] to-[#F5F5F5] dark:from-[#1C1C1E] dark:via-[#1A1A1C] dark:to-[#18181A] transition-colors duration-500">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-[#262626] dark:text-white" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
                Live Examples
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
                {liveExamples.map((ex, idx) => (
                    <div key={idx} className="bg-white/80 dark:bg-[#2C2C2E]/80 rounded-2xl shadow-xl p-6 flex flex-col items-center border border-gray-200/50 dark:border-[#3A3A3C]/50 backdrop-blur-sm">
                        <img
                            src={getOptimizedImageUrl(ex.image, 800)}
                            alt={ex.title}
                            className="w-full h-64 object-cover rounded-xl mb-6 shadow-md"
                            style={{ maxWidth: 400 }}
                            loading="lazy"
                        />
                        <h3 className="text-xl font-bold mb-3 text-[#262626] dark:text-white text-center" style={{ fontFamily: 'Poppins' }}>
                            {ex.title}
                        </h3>
                        <a
                            href={ex.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-6 py-3 bg-gradient-to-r from-[#B2F142] to-[#A0E034] text-[#262626] font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 mt-2"
                            style={{ fontFamily: 'Poppins' }}
                        >
                            See the Website
                        </a>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default LiveExamplesPage; 