import React from 'react';
import { Link } from 'react-router-dom';
import { Hammer, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary text-slate-300 pt-16 pb-8">
            <div className="container-custom grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                {/* Brand */}
                <div>
                    <Link to="/" className="text-2xl font-bold text-white flex items-center gap-2 mb-4">
                        <img src="/project-by-design-logo.png" alt="Project By Design Logo" className="h-10 w-auto" />
                    </Link>
                    <p className="text-sm leading-relaxed mb-6">
                        Your local and reputable handyman team in Woodway/Hewitt. We take pride in our work and rely on maintaining a sterling reputation in the community.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-secondary transition-colors"><Facebook size={20} /></a>
                        <a href="#" className="hover:text-secondary transition-colors"><Instagram size={20} /></a>
                        <a href="#" className="hover:text-secondary transition-colors"><Twitter size={20} /></a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-white text-lg font-semibold mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                        <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                        <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
                        <li><Link to="/quote" className="hover:text-white transition-colors">Request Quote</Link></li>
                        <li><Link to="/appointment" className="hover:text-white transition-colors">Book Appointment</Link></li>
                        <li><Link to="/hiring" className="hover:text-white transition-colors">Join Our Team</Link></li>
                        <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                    </ul>
                </div>

                {/* Services */}
                <div>
                    <h3 className="text-white text-lg font-semibold mb-4">Our Services</h3>
                    <ul className="space-y-2">
                        <li><Link to="/services" className="hover:text-white transition-colors">General Repairs</Link></li>
                        <li><Link to="/services" className="hover:text-white transition-colors">Carpentry</Link></li>
                        <li><Link to="/services" className="hover:text-white transition-colors">Plumbing Fixtures</Link></li>
                        <li><Link to="/services" className="hover:text-white transition-colors">Electrical Fixtures</Link></li>
                        <li><Link to="/services" className="hover:text-white transition-colors">Painting</Link></li>
                        <li><Link to="/services" className="hover:text-white transition-colors">Assembly</Link></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h3 className="text-white text-lg font-semibold mb-4">Contact Us</h3>
                    <ul className="space-y-4">
                        <li className="flex items-start gap-3">
                            <MapPin size={20} className="text-secondary shrink-0 mt-1" />
                            <span>Woodway / Hewitt, TX<br />Serving the local community</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone size={20} className="text-secondary shrink-0" />
                            <a href="tel:2545410338" className="hover:text-white transition-colors">(254) 541-0338</a>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail size={20} className="text-secondary shrink-0" />
                            <a href="mailto:Projectbydesign1@gmail.com" className="hover:text-white transition-colors">Projectbydesign1@gmail.com</a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="container-custom pt-8 border-t border-slate-800 text-center text-sm">
                <p>&copy; {new Date().getFullYear()} Project By Design. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
