import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';

const RequestQuote = () => {
    return (
        <div className="pt-10">
            <section className="section bg-slate-50">
                <div className="container-custom max-w-4xl">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold mb-4">Request a Quote</h1>
                        <p className="text-lg text-slate-600">
                            Tell us about your project and we'll get back to you with a free estimate.
                        </p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="bg-white p-8 md:p-12 rounded-xl shadow-lg border border-slate-100"
                    >
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-md border border-slate-300 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all" placeholder="John" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-md border border-slate-300 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all" placeholder="Doe" />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                                    <input type="email" className="w-full px-4 py-3 rounded-md border border-slate-300 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all" placeholder="john@example.com" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                                    <input type="tel" className="w-full px-4 py-3 rounded-md border border-slate-300 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all" placeholder="(254) 000-0000" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Service Type</label>
                                <select className="w-full px-4 py-3 rounded-md border border-slate-300 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all">
                                    <option value="">Select a service...</option>
                                    <option value="carpentry">Carpentry</option>
                                    <option value="plumbing">Plumbing Fixtures</option>
                                    <option value="electrical">Electrical Fixtures</option>
                                    <option value="painting">Painting</option>
                                    <option value="assembly">Assembly</option>
                                    <option value="general">General Repair</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Project Details</label>
                                <textarea rows="5" className="w-full px-4 py-3 rounded-md border border-slate-300 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all" placeholder="Please describe your project in detail..."></textarea>
                            </div>

                            <Button type="submit" variant="primary" className="w-full py-4 text-lg">
                                Submit Request
                            </Button>
                        </form>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default RequestQuote;
