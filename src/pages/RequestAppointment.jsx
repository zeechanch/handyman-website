import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, CheckCircle } from 'lucide-react';
import Button from '../components/Button';

const RequestAppointment = () => {
    return (
        <div className="pt-10">
            <section className="section bg-white">
                <div className="container-custom max-w-5xl">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h1 className="text-4xl font-bold mb-6">Schedule Your Appointment</h1>
                            <p className="text-lg text-slate-600 mb-8">
                                Ready to get started? Book a time that works for you. We value your time and ensure punctual, efficient service.
                            </p>

                            <div className="space-y-6 mb-8">
                                <div className="flex items-start gap-4">
                                    <div className="bg-amber-50 p-3 rounded-full text-secondary">
                                        <Calendar size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">Flexible Scheduling</h3>
                                        <p className="text-slate-600">We work around your busy schedule to find a time that fits.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-amber-50 p-3 rounded-full text-secondary">
                                        <Clock size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">Punctual Service</h3>
                                        <p className="text-slate-600">We arrive on time and complete the job efficiently.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-amber-50 p-3 rounded-full text-secondary">
                                        <CheckCircle size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">Satisfaction Guaranteed</h3>
                                        <p className="text-slate-600">We don't leave until you're happy with the work.</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="bg-slate-50 p-8 rounded-xl border border-slate-200"
                        >
                            <h3 className="text-2xl font-bold mb-6">Book Now</h3>
                            {/* Placeholder for booking form or calendar widget */}
                            <form className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Preferred Date</label>
                                    <input type="date" className="w-full px-4 py-2 rounded-md border border-slate-300 outline-none focus:border-secondary" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Preferred Time</label>
                                    <select className="w-full px-4 py-2 rounded-md border border-slate-300 outline-none focus:border-secondary">
                                        <option>Morning (8am - 12pm)</option>
                                        <option>Afternoon (12pm - 4pm)</option>
                                        <option>Evening (4pm - 6pm)</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Service Needed</label>
                                    <input type="text" className="w-full px-4 py-2 rounded-md border border-slate-300 outline-none focus:border-secondary" placeholder="e.g. Faucet Repair" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Contact Details</label>
                                    <input type="text" className="w-full px-4 py-2 rounded-md border border-slate-300 outline-none focus:border-secondary" placeholder="Name & Phone" />
                                </div>
                                <Button variant="primary" className="w-full mt-4">
                                    Request Appointment
                                </Button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default RequestAppointment;
