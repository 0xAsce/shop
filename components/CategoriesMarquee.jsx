import { categories } from "@/assets/assets";
import { useTranslations } from 'next-intl';

const CategoriesMarquee = () => {
    const t = useTranslations('Categories');

    return (
        <div className="overflow-hidden w-full relative max-w-7xl mx-auto select-none group sm:my-20">
            <div className="absolute start-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent rtl:bg-gradient-to-l" />
            <div className="flex min-w-[200%] animate-[marqueeScroll_10s_linear_infinite] sm:animate-[marqueeScroll_40s_linear_infinite] rtl:animate-[marqueeScrollRtl_10s_linear_infinite] rtl:sm:animate-[marqueeScrollRtl_40s_linear_infinite] group-hover:[animation-play-state:paused] gap-4" >
                {[...categories, ...categories, ...categories, ...categories].map((category, index) => (
                    <button key={index} className="px-5 py-2 bg-slate-100 rounded-lg text-slate-500 text-xs sm:text-sm hover:bg-slate-600 hover:text-white active:scale-95 transition-all duration-300">
                        {t(category)}
                    </button>
                ))}
            </div>
            <div className="absolute end-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent rtl:bg-gradient-to-r" />
        </div>
    );
    
};

export default CategoriesMarquee;
