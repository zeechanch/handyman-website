import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Users, Heart } from 'lucide-react';
import Button from '../components/Button';

const Hiring = () => {
    return (
        <div className="pt-10">
            <section className="section bg-primary text-white">
                <div className="container-custom text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold mb-6"
                    >
                        Join Our Team
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-slate-300 max-w-3xl mx-auto mb-10"
                    >
                        Do you have a driver’s license and reliable transportation? Experience with caulking, hand tools, power tools, circular saw? Give Ron a call at <a href="tel:2545410338" className="text-secondary font-bold hover:underline">(254) 541-0338</a>.
                    </motion.p>
                </div>
            </section>

            <section className="section bg-white">
                <div className="container-custom">
                    <div className="grid md:grid-cols-3 gap-8 mb-16">
                        <div className="text-center p-6">
                            <div className="bg-amber-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-secondary">
                                <Briefcase size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Skilled Work</h3>
                            <p className="text-slate-600">We value craftsmanship and attention to detail in every project.</p>
                        </div>
                        <div className="text-center p-6">
                            <div className="bg-amber-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-secondary">
                                <Users size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Great Culture</h3>
                            <p className="text-slate-600">Join a supportive team that values respect and collaboration.</p>
                        </div>
                        <div className="text-center p-6">
                            <div className="bg-amber-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-secondary">
                                <Heart size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Community Focused</h3>
                            <p className="text-slate-600">Serve your local neighbors and help improve our community.</p>
                        </div>
                    </div>

                    <div className="max-w-3xl mx-auto bg-slate-50 p-8 rounded-xl border border-slate-200">
                        <h2 className="text-2xl font-bold mb-6 text-center">Apply Now</h2>
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-md border border-slate-300 outline-none focus:border-secondary" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                                    <input type="email" className="w-full px-4 py-3 rounded-md border border-slate-300 outline-none focus:border-secondary" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Phone</label>
                                <input type="tel" className="w-full px-4 py-3 rounded-md border border-slate-300 outline-none focus:border-secondary" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Experience / Skills</label>
                                <textarea rows="4" className="w-full px-4 py-3 rounded-md border border-slate-300 outline-none focus:border-secondary" placeholder="Tell us about your handyman experience..."></textarea>
                            </div>
                            <Button variant="primary" className="w-full py-3">
                                Submit Application
                            </Button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Hiring;
