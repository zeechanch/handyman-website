import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle, Star, Shield, Clock, ThumbsUp, ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '../components/Button';

const Home = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);
    const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
    const [reviewDirection, setReviewDirection] = useState(0);

    const features = [
        { icon: <Shield size={32} />, title: 'Reputable & Trusted', description: 'Thousands of neighbors have trusted us with their projects.' },
        { icon: <Star size={32} />, title: 'Sterling Reputation', description: 'We rely on maintaining a 5-star reputation in the community.' },
        { icon: <Clock size={32} />, title: 'Timely Service', description: 'We respect your time and complete projects efficiently.' },
        { icon: <ThumbsUp size={32} />, title: 'Quality Work', description: 'We take immense pride in our work and attention to detail.' },
    ];

    const reviews = [
        {
            id: 1,
            name: "Marsha Gilliam",
            content: "Project by Design. We just had our house painted by Ron Harris - Project by Design. He and his crew did an amazing job with great attention to detail. He is easy to work with as well as his crew - very respectful of you and your home. We are very happy with his work and would highly recommend him."
        },
        {
            id: 2,
            name: "Theresa Farrell",
            content: "I have enjoyed working with Ron over the past three years. He is very professional. He put up and removed my Christmas lights and reorganized my garage. He also moved furniture from storage to my home. I recommend using Project By Design!"
        },
        {
            id: 3,
            name: "Kim Kohler",
            content: "Ron Harris - Project by Design. He can be found on nextdoor.com. He is reliable and reasonable. He painted the exterior of our house and we were satisfied with his work."
        },
        {
            id: 4,
            name: "Marsha Gilliam",
            content: "Ron Harris Project by Design 254 541-0338. He has done several paint jobs for me and has done great work. He just did my doors and they are perfect. I highly recommend him. He is easy to work with and very honest."
        },
        {
            id: 5,
            name: "Emily Offill",
            content: "Ron Harris did ours in June and we were so pleased. He is so thorough and works so hard and is very detailed. We love him and will use him again. His business is called Project By Design. 254-541-0338"
        },
        {
            id: 6,
            name: "Michelle Bazan",
            content: "Handyman. I'd just like to let everyone know how thrilled I am to have finally found a handyman that follows through and finishes a job as discussed. Ron Harris, owner of Project by design and the young man working with him are both knowledgeable, thorough, courteous and reasonable."
        }
    ];

    const projects = [
        { title: 'Backyard Paradise', image: '/nice-pool.jpg', details: 'Creating a relaxing outdoor oasis.' },
        { title: 'Sliding Barn Door', image: '/building-barn-door-1.jpg', details: 'Custom built and installed barn door.' },
        { title: 'Custom Bookcases', image: '/building-custom-cabinets.jpg-2.jpeg', details: 'Tailored storage solutions for your home.' },
        { title: 'Crafting Paradise', image: '/painting-crafts-1.jpg', details: 'Detailed painting and crafting work.' },
        { title: 'Restoration Needed', image: '/painting-restoration-before-1.jpg.jpeg', details: 'Before: Preparing for a transformation.' },
        { title: 'Like New', image: '/painting-restoration-after-1.jpg', details: 'Restored to its former glory.' },
        { title: 'Finish Updates', image: '/door-5-after.jpg', details: 'Modernizing home accents and finishes.' },
        { title: 'Paint Updates', image: '/painting-doors-outside.jpg', details: 'Fresh coat of paint for curb appeal.' },
    ];

    const slideVariants = {
        enter: (direction) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1
        },
        exit: (direction) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0
        })
    };

    const cardVariants = {
        initial: (direction) => ({
            opacity: 0,
            x: direction > 0 ? 50 : -50,
            scale: 0.9
        }),
        animate: {
            opacity: 1,
            x: 0,
            scale: 1
        },
        exit: (direction) => ({
            opacity: 0,
            x: direction > 0 ? -50 : 50,
            scale: 0.9
        })
    };

    const swipeConfidenceThreshold = 10000;
    const swipePower = (offset, velocity) => {
        return Math.abs(offset) * velocity;
    };

    const paginate = (newDirection) => {
        setDirection(newDirection);
        setCurrentIndex((prevIndex) => (prevIndex + newDirection + projects.length) % projects.length);
    };

    const paginateReviews = (newDirection) => {
        setReviewDirection(newDirection);
        setCurrentReviewIndex((prevIndex) => (prevIndex + newDirection + reviews.length) % reviews.length);
    };

    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center justify-center bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img src="/hero-section.jpg" alt="Handyman working" className="w-full h-full object-cover opacity-40" />
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/80 to-primary/40"></div>
                </div>
                <div className="container-custom relative z-10 text-center text-white px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
                    >
                        <span className="text-white">Welcome To </span><span className="text-secondary">Project By Design</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto"
                    >
                        Your Local Woodway/Hewitt Handyman Team
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <Button to="/quote" variant="primary" className="text-lg px-8 py-4">
                            Request a Quote
                        </Button>
                        <Button to="/services" variant="outline" className="text-lg px-8 py-4">
                            Explore Services
                        </Button>
                    </motion.div>
                </div>
            </section>

            {/* Intro Section */}
            <section className="section bg-white">
                <div className="container-custom grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">
                            Your Home, In Good Hands
                        </h2>
                        <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                            When it comes to your home, you need to know you are in good hands with a local and reputable handyman. Thousands of your neighbors have trusted Project by Design with their project and we look forward to helping with your next project as well.
                        </p>
                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            Not only do we take pride in our work, but we rely on maintaining a sterling reputation in the community so rest assured that your home will be treated with care and our full attention. Ask your neighbors on Nextdoor and Facebook to see how we helped them out.
                        </p>
                        <div className="mb-8">
                            <h3 className="text-2xl font-bold text-primary mb-2">Call Us Today</h3>
                            <a href="tel:2545410338" className="text-3xl font-bold text-secondary hover:text-secondary-hover transition-colors">
                                (254) 541-0338
                            </a>
                        </div>
                        <Button to="/contact" variant="primary">
                            Contact Us Today <ArrowRight size={20} className="ml-2" />
                        </Button>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative h-[400px] bg-slate-100 rounded-2xl overflow-hidden shadow-xl"
                    >
                        {/* Placeholder for an image */}
                        <div className="w-full h-full flex items-center justify-center bg-slate-200 text-slate-400">
                            <img src="/about-us.jpg" alt="about project by design" />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section bg-slate-50">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us?</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">
                            We bring professionalism, quality, and reliability to every project, big or small.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className="text-secondary mb-4">{feature.icon}</div>
                                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                                <p className="text-slate-600">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Projects Section - Slider */}
            <section className="section bg-white">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Projects</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">
                            Some highlights to inspire you.
                        </p>
                    </div>

                    <div className="relative max-w-4xl mx-auto h-[600px] rounded-2xl overflow-hidden shadow-2xl group bg-slate-900">
                        <AnimatePresence initial={false} custom={direction}>
                            <motion.div
                                key={currentIndex}
                                custom={direction}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{
                                    x: { type: "spring", stiffness: 300, damping: 30 },
                                    opacity: { duration: 0.2 }
                                }}
                                drag="x"
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={1}
                                onDragEnd={(e, { offset, velocity }) => {
                                    const swipe = swipePower(offset.x, velocity.x);

                                    if (swipe < -swipeConfidenceThreshold) {
                                        paginate(1);
                                    } else if (swipe > swipeConfidenceThreshold) {
                                        paginate(-1);
                                    }
                                }}
                                className="absolute inset-0 w-full h-full"
                            >
                                <img
                                    src={projects[currentIndex].image}
                                    alt={projects[currentIndex].title}
                                    className="w-full h-full object-contain bg-slate-900"
                                />
                                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/90 via-black/60 to-transparent p-8 text-white">
                                    <h3 className="text-3xl font-bold text-secondary mb-2">{projects[currentIndex].title}</h3>
                                    <p className="text-lg text-slate-200">{projects[currentIndex].details}</p>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Navigation Buttons */}
                        <button
                            onClick={() => paginate(-1)}
                            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-3 rounded-full text-white transition-all z-10"
                        >
                            <ChevronLeft size={32} />
                        </button>
                        <button
                            onClick={() => paginate(1)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-3 rounded-full text-white transition-all z-10"
                        >
                            <ChevronRight size={32} />
                        </button>

                        {/* Dots */}
                        <div className="absolute bottom-4 right-4 flex gap-2 z-10">
                            {projects.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => {
                                        setDirection(index > currentIndex ? 1 : -1);
                                        setCurrentIndex(index);
                                    }}
                                    className={`w-3 h-3 rounded-full transition-all ${index === currentIndex ? 'bg-secondary w-6' : 'bg-white/50 hover:bg-white'}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Reviews Section */}
            <section className="section bg-slate-50">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">
                            Don't just take our word for it.
                        </p>
                    </div>

                    <div className="relative max-w-7xl mx-auto">
                        <div className="overflow-hidden px-4 py-8">
                            <div className="flex md:grid md:grid-cols-3 gap-8">
                                <AnimatePresence mode='popLayout' custom={reviewDirection}>
                                    {(() => {
                                        const visibleReviews = [];
                                        for (let i = 0; i < 3; i++) {
                                            visibleReviews.push(reviews[(currentReviewIndex + i) % reviews.length]);
                                        }
                                        return visibleReviews.map((review) => (
                                            <motion.div
                                                key={review.id}
                                                layout
                                                custom={reviewDirection}
                                                variants={cardVariants}
                                                initial="initial"
                                                animate="animate"
                                                exit="exit"
                                                transition={{
                                                    x: { type: "spring", stiffness: 300, damping: 30 },
                                                    opacity: { duration: 0.2 },
                                                    layout: { duration: 0.3 }
                                                }}
                                                className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 h-full flex flex-col w-full"
                                            >
                                                <div className="flex items-center gap-4 mb-6">
                                                    <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl shrink-0">
                                                        {review.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-slate-900 text-base">{review.name}</h4>
                                                    </div>
                                                </div>
                                                <div className="flex text-yellow-400 mb-4">
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star key={i} size={16} fill="currentColor" />
                                                    ))}
                                                </div>
                                                <p className="text-slate-700 text-sm leading-relaxed italic flex-grow">
                                                    "{review.content}"
                                                </p>
                                            </motion.div>
                                        ));
                                    })()}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Navigation Buttons */}
                        <button
                            onClick={() => paginateReviews(-1)}
                            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-6 bg-white hover:bg-slate-50 p-3 rounded-full text-primary shadow-md transition-all z-10 border border-slate-100"
                            aria-label="Previous review"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            onClick={() => paginateReviews(1)}
                            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-6 bg-white hover:bg-slate-50 p-3 rounded-full text-primary shadow-md transition-all z-10 border border-slate-100"
                            aria-label="Next review"
                        >
                            <ChevronRight size={24} />
                        </button>

                        {/* Dots */}
                        <div className="flex justify-center gap-2 mt-8">
                            {reviews.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => {
                                        setReviewDirection(index > currentReviewIndex ? 1 : -1);
                                        setCurrentReviewIndex(index);
                                    }}
                                    className={`w-2.5 h-2.5 rounded-full transition-all ${index === currentReviewIndex ? 'bg-secondary w-6' : 'bg-slate-300 hover:bg-slate-400'}`}
                                    aria-label={`Go to review ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-primary text-white text-center">
                <div className="container-custom">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Ready to Start Your Project?</h2>
                    <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                        Let us help you transform your home. Contact us today for a free quote.
                    </p>
                    <Button to="/quote" variant="primary" className="text-lg px-8 py-4">
                        Get Your Free Quote
                    </Button>
                </div>
            </section>
        </div>
    );
};

export default Home;
