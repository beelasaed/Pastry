const Hero = () => {
    return (
        <div className="relative min-h-[35vh] flex items-center py-6 overflow-hidden bg-secondary">
            {/* Decorative background shapes */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[#ffedd5]/50 skew-x-12 translate-x-32" />

            <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center relative z-10">
                <div className="space-y-4">
                    <div className="inline-block px-4 py-1.5 bg-[#ffedd5] text-primary rounded-full text-sm font-semibold tracking-wide uppercase">
                        Freshly Baked Every Morning
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-stone-950 leading-tight">
                        Artisan <span className="text-brand font-cursive">Pastries</span> & Coffee
                    </h1>
                    <p className="text-base text-stone-600 max-w-md leading-relaxed">
                        Experience the harmony of traditional French techniques and locally sourced ingredients in every bite.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <button className="px-6 py-3 bg-brand text-white rounded-full font-bold text-sm hover:bg-primary transition-all active:scale-95 shadow-lg shadow-brand/10">
                            Our Story
                        </button>
                    </div>
                </div>

                <div className="hidden md:block relative">
                    <div className="absolute -inset-4 bg-[#fed7aa]/50 rounded-[40px] blur-3xl" />
                    <img
                        src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1200"
                        alt="Fresh Bakery"
                        className="rounded-[40px] shadow-2xl relative z-10 transform -rotate-3 hover:rotate-0 transition-transform duration-700"
                    />
                </div>
            </div>
        </div>
    );
};

export default Hero;
