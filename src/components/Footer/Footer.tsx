import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="relative bg-[#242331] text-white pt-24 pb-8 overflow-hidden">
            {/* Background absolute shapes */}
            <div className="absolute top-0 right-0 opacity-20 hidden md:block">
                <img src="/assets/images/shape/footerShape1_1.png" alt="shape" />
            </div>
            <div className="absolute bottom-0 left-0 hidden md:block opacity-20">
                <img src="/assets/images/shape/footerShape1_2.png" alt="shape" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
                    
                    {/* Brand Widget */}
                    <div className="lg:col-span-4">
                        <Link href="/" className="inline-block mb-6">
                            <Image src="/assets/images/logo/logo.svg" alt="logo" width={177} height={54} className="brightness-0 invert" />
                        </Link>
                        <p className="text-gray-400 mb-8 leading-relaxed">
                            It is a long established fact that a reader will be distracted by the readable content when looking at its layout.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <a href="#" className="flex items-center space-x-3 bg-white text-gray-900 px-6 py-3 rounded-md hover:bg-gray-100 transition font-semibold">
                                <span className="text-xl">🍏</span>
                                <span>App Store</span>
                            </a>
                            <a href="#" className="flex items-center space-x-3 bg-gray-800 text-white border border-gray-700 px-6 py-3 rounded-md hover:bg-gray-700 transition font-semibold">
                                <span className="text-xl">▶️</span>
                                <span>Play Store</span>
                            </a>
                        </div>
                    </div>

                    {/* Pages Links */}
                    <div className="lg:col-span-2">
                        <h3 className="text-2xl font-bold mb-6 text-white">Pages</h3>
                        <ul className="space-y-4 text-gray-400 font-medium">
                            <li><Link href="/" className="hover:text-primary transition">Home</Link></li>
                            <li><Link href="/about" className="hover:text-primary transition">About Us</Link></li>
                            <li><Link href="/project" className="hover:text-primary transition">Integrations</Link></li>
                            <li><Link href="/service" className="hover:text-primary transition">Features</Link></li>
                            <li><Link href="/pricing" className="hover:text-primary transition">Pricing</Link></li>
                            <li><Link href="/contact" className="hover:text-primary transition">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Utility Pages Links */}
                    <div className="lg:col-span-2">
                        <h3 className="text-2xl font-bold mb-6 text-white">Utility Pages</h3>
                        <ul className="space-y-4 text-gray-400 font-medium">
                            <li><Link href="/project" className="hover:text-primary transition">Integrations</Link></li>
                            <li><Link href="/blog" className="hover:text-primary transition">Blog</Link></li>
                            <li><Link href="/contact" className="hover:text-primary transition">Contact Us</Link></li>
                            <li><Link href="/pricing" className="hover:text-primary transition">Pricing</Link></li>
                            <li><Link href="/project/project-details" className="hover:text-primary transition">Project details</Link></li>
                            <li><Link href="/team" className="hover:text-primary transition">Our Team</Link></li>
                        </ul>
                    </div>

                    {/* Contact Widget */}
                    <div className="lg:col-span-4">
                        <div className="p-8 bg-gray-800 rounded-2xl border border-gray-700">
                            <span className="text-primary font-bold tracking-widest uppercase mb-2 block">Address</span>
                            <h3 className="text-2xl font-bold mb-4 text-white">Ready to get started?</h3>
                            <p className="text-gray-400 mb-6">
                                It is a long established fact that a reader will be distracted layout.
                            </p>
                            
                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="text-primary mt-1">📧</div>
                                    <div>
                                        <a href="mailto:contact.tech@gmail.com" className="block hover:text-primary transition">contact.tech@gmail.com</a>
                                        <a href="mailto:info@Niotech.com" className="block hover:text-primary transition">info@Niotech.com</a>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="text-primary mt-1">📞</div>
                                    <div>
                                        <a href="tel:21314234323543" className="block hover:text-primary transition">+880 123 654 789 00</a>
                                        <a href="tel:35234523452345" className="block hover:text-primary transition">+001 6520 698 00</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-700 pt-8 mt-10">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 font-medium">
                        <p>Copyright © Niotech All rights reserved.</p>
                        <ul className="flex space-x-6 text-xl">
                            <li><a href="#" className="hover:text-white transition">FB</a></li>
                            <li><a href="#" className="hover:text-white transition">TW</a></li>
                            <li><a href="#" className="hover:text-white transition">IN</a></li>
                            <li><a href="#" className="hover:text-white transition">PI</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
