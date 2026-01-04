import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import Button from '../components/Button';

const Contact = () => {
    return (
        <div className="pt-10">
            <section className="section bg-slate-50">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Have a question or need to discuss a project? We're here to help. Reach out to us using the form below or give us a call.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-1 space-y-6">
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                                <div className="flex items-start gap-4">
                                    <div className="text-secondary mt-1"><Phone size={24} /></div>
                                    <div>
                                        <div>
                                            <h3 className="font-bold text-lg mb-1">Phone</h3>
                                            <p className="text-slate-600 mb-2">Mon-Sat: 8AM-6PM</p>
                                            <a href="tel:2545410338" className="text-primary font-semibold hover:text-secondary transition-colors">(254) 541-0338</a>
                                        </div>                  </div>
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                                <div className="flex items-start gap-4">
                                    <div className="text-secondary mt-1"><Mail size={24} /></div>
                                    <div>
                                        <div>
                                            <h3 className="font-bold text-lg mb-1">Email</h3>
                                            <p className="text-slate-600 mb-2">Our friendly team is here to help.</p>
                                            <a href="mailto:Projectbydesign1@gmail.com" className="text-primary font-semibold hover:text-secondary transition-colors">Projectbydesign1@gmail.com</a>
                                        </div>                  </div>
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                                <div className="flex items-start gap-4">
                                    <div className="text-secondary mt-1"><MapPin size={24} /></div>
                                    <div>
                                        <h3 className="font-bold text-lg mb-1">Location</h3>
                                        <p className="text-slate-600">Woodway / Hewitt, TX</p>
                                        <p className="text-slate-500 text-sm mt-1">Serving the local community</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="lg:col-span-2 bg-white p-8 rounded-xl shadow-lg border border-slate-100"
                        >
                            <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
                            <form className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">Name</label>
                                        <input type="text" className="w-full px-4 py-3 rounded-md border border-slate-300 outline-none focus:border-secondary" placeholder="Your name" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                                        <input type="email" className="w-full px-4 py-3 rounded-md border border-slate-300 outline-none focus:border-secondary" placeholder="your@email.com" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-md border border-slate-300 outline-none focus:border-secondary" placeholder="How can we help?" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                                    <textarea rows="6" className="w-full px-4 py-3 rounded-md border border-slate-300 outline-none focus:border-secondary" placeholder="Your message..."></textarea>
                                </div>
                                <Button variant="primary" className="w-full py-4 text-lg">
                                    Send Message
                                </Button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
