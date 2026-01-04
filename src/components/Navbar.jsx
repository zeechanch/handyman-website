import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Hammer } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    const toggleMenu = () => setIsOpen(!isOpen);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: 'Request Quote', path: '/quote' },
        { name: 'Appointments', path: '/appointment' },
        { name: 'Hiring', path: '/hiring' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-200 ${scrolled ? 'bg-primary/95 backdrop-blur-md shadow-md py-2 text-white' : 'bg-transparent py-4'}`}>
            <div className="container-custom flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-white flex items-center gap-2">
                    <img src="/project-by-design-logo.png" alt="Project By Design Logo" className="h-12 w-auto" />
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`text-sm font-medium transition-colors hover:text-secondary ${location.pathname === link.path ? 'text-secondary' : '#0f172a'}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Button to="/quote" variant="primary" className="ml-4 py-2 px-4 text-sm">
                        Get a Quote
                    </Button>
                </div>

                <button className="md:hidden" onClick={toggleMenu}>
                {isOpen ? (
                    <X size={24} className={scrolled ? "text-white" : "text-primary"} />
                ) : (
                    <Menu size={24} className={scrolled ? "text-white" : "text-primary"} />
                )}
                </button>

            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-primary border-t border-slate-800 overflow-hidden"
                    >
                        <div className="container-custom py-4 flex flex-col gap-4">
                            {links.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={`text-lg font-medium py-2 border-b border-slate-800 ${location.pathname === link.path ? 'text-white' : 'text-slate-300'}`}
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Button to="/quote" variant="primary" onClick={() => setIsOpen(false)} className="w-full mt-2">
                                Get a Quote
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
