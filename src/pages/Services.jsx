import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, Hammer, PaintBucket, Plug, Droplet, Box, Star, CheckCircle } from 'lucide-react';
import Button from '../components/Button';

const Services = () => {
    const services = [
        {
            icon: <PaintBucket size={40} />,
            title: 'Painting',
            description: 'Interior and exterior, we thoroughly prepare the area and have equipment to make quick work of the job.',
        },
        {
            icon: <Box size={40} />,
            title: 'Exterior Features',
            description: 'Decks, landscaping, pergolas, privacy fences and more are ways we can add value to your home.',
        },
        {
            icon: <Hammer size={40} />,
            title: 'Flooring',
            description: 'Ask about projects from tile repair to new installation.',
        },
        {
            icon: <Wrench size={40} />,
            title: 'Finish Trim',
            description: 'Baseboards, crown moulding, door casings and more are carefully installed.',
        },
        {
            icon: <Droplet size={40} />,
            title: 'Refinishing',
            description: 'Bringing new life to your front door, furniture, privacy fences, and decks quickly with the proper tools.',
        },
        {
            icon: <Plug size={40} />,
            title: 'Plumbing & Electrical',
            description: 'Let us handle your leaks, appliance installations, installing light fixtures and more.',
        },
        {
            icon: <Star size={40} />,
            title: 'Christmas Lights',
            description: 'Not only do we decorate, but we will come by to take them down for you as well.',
        },
        {
            icon: <Wrench size={40} />,
            title: 'Odd Jobs',
            description: 'It never hurts to ask, just let us know what you are thinking about having done.',
        },
        {
            icon: <CheckCircle size={40} />,
            title: 'Chimney Cleaning',
            description: 'Avoid residue build up leading to a potential house fire with periodic cleanings.',
        },
    ];

    const values = [
        { number: '01.', title: 'Thorough Planning', desc: 'Refining processes with every project' },
        { number: '02.', title: 'Completion On Time', desc: 'Progress communicated throughout to avoid surprises' },
        { number: '03.', title: 'Great Execution', desc: 'Pride in every project' },
        { number: '04.', title: 'Affordable Prices', desc: 'Paying a livable wage to employees while staying very competitive' },
    ];


    return (
        <div className="pt-10">
            <section className="section bg-slate-50">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
                        <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                            Years of experience with a strong work ethic allows for expertise over a breadth of project areas. You are in good hands with us on the job.
                        </p>
                        <br />
                        <br />
                        <h1 className="text-4xl md:text-4xl font-bold mb-6">Why Choose US</h1>
                    </div>
                        
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                        {values.map((value, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                                className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 text-center"
                            >
                                <div className="text-4xl font-bold text-secondary mb-2">{value.number}</div>
                                <h3 className="text-lg font-bold mb-2">{value.title}</h3>
                                <p className="text-slate-600 text-sm">{value.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-4xl font-bold mb-6">What We Offer</h1>
                    </div>
                        
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                                className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-all hover:-translate-y-1 border border-slate-100"
                            >
                                <div className="text-secondary mb-6 bg-amber-50 w-16 h-16 flex items-center justify-center rounded-full">
                                    {service.icon}
                                </div>
                                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                                <p className="text-slate-600 mb-6">{service.description}</p>
                                <Button to="/quote" variant="outline" className="text-primary border-slate-200 hover:border-secondary hover:text-secondary w-full">
                                    Request Quote
                                </Button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-primary text-white">
                <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-8">
                    <div>
                        <h2 className="text-3xl font-bold mb-4 text-white">Need something else?</h2>
                        <p className="text-slate-300 text-lg">
                            We handle many custom projects. Contact us to discuss your specific needs.
                        </p>
                    </div>
                    <Button to="/contact" variant="primary" className="shrink-0 px-8 py-4 text-lg">
                        Contact Us
                    </Button>
                </div>
            </section>
        </div>
    );
};

export default Services;
