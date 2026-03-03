import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const Contact = () => {
    return (
        <div className="pt-32 pb-20 max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-16">
                {/* Info */}
                <div className="space-y-12">
                    <div>
                        <h1 className="text-5xl font-black text-primary mb-6">Visit Us</h1>
                        <p className="text-xl text-stone-600 leading-relaxed">
                            We'd love to see you! Stop by for a fresh pastry or a perfectly brewed cup of coffee.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-stone-100">
                                <MapPin className="text-brand w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-primary">Location</h4>
                                <p className="text-stone-500">123 Artisan Lane, Bakery District, NY 10001</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-stone-100">
                                <Clock className="text-brand w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-primary">Hours</h4>
                                <p className="text-stone-500">Mon - Fri: 7:00 AM - 7:00 PM</p>
                                <p className="text-stone-500">Sat - Sun: 8:00 AM - 8:00 PM</p>
                            </div>
                        </div>
                    </div>

                    <div className="h-64 bg-stone-200 rounded-[40px] overflow-hidden relative border-4 border-white shadow-xl">
                        <div className="absolute inset-0 flex items-center justify-center text-stone-400 font-medium">
                            [ Embedded Map Placeholder ]
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-white p-10 rounded-[40px] shadow-sm border border-stone-50">
                    <h2 className="text-3xl font-bold text-primary mb-8">Send a Message</h2>
                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-stone-700 ml-1">Full Name</label>
                            <input
                                type="text"
                                placeholder="John Doe"
                                className="w-full bg-stone-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-brand/20 outline-none transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-stone-700 ml-1">Email Address</label>
                            <input
                                type="email"
                                placeholder="john@example.com"
                                className="w-full bg-stone-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-brand/20 outline-none transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-stone-700 ml-1">Message</label>
                            <textarea
                                rows="4"
                                placeholder="Tell us what's on your mind..."
                                className="w-full bg-stone-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-brand/20 outline-none transition-all resize-none"
                            />
                        </div>
                        <button className="w-full bg-brand text-white py-4 rounded-2xl font-bold transition-all hover:bg-primary active:scale-95 shadow-lg shadow-brand/10">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
