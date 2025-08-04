import React from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const footerLinks = {
  shop: [
    { href: "/products", label: "All Products" },
    { href: "/categories", label: "Categories" },
    { href: "/brands", label: "Brands" },
    { href: "/new-arrivals", label: "New Arrivals" },
    { href: "/sale", label: "Sale Items" },
  ],
  support: [
    { href: "/contact", label: "Contact Us" },
    { href: "/faq", label: "FAQ" },
    { href: "/returns", label: "Returns & Warranty" },
    { href: "/shipping", label: "Shipping Info" },
    { href: "/size-guide", label: "Tyre Size Guide" },
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/blog", label: "Blog" },
    { href: "/careers", label: "Careers" },
    { href: "/press", label: "Press" },
    { href: "/sustainability", label: "Sustainability" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
    { href: "/cookies", label: "Cookie Policy" },
    { href: "/accessibility", label: "Accessibility" },
  ],
};

const socialLinks = [
  { href: "https://facebook.com/tyrevision", label: "Facebook", icon: "📘" },
  { href: "https://twitter.com/tyrevision", label: "Twitter", icon: "🐦" },
  { href: "https://instagram.com/tyrevision", label: "Instagram", icon: "📷" },
  { href: "https://youtube.com/tyrevision", label: "YouTube", icon: "📺" },
  { href: "https://linkedin.com/company/tyrevision", label: "LinkedIn", icon: "💼" },
];

const trustBadges = [
  { icon: "🔒", text: "SSL Secured" },
  { icon: "🚚", text: "Free Shipping" },
  { icon: "↩️", text: "Easy Returns" },
  { icon: "💬", text: "24/7 Support" },
];

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-gradient-to-b from-gray-900 to-gray-950 text-white ">
      {/* Trust Badges Section */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {trustBadges.map((badge, index) => (
              <div key={index} className="flex items-center justify-center space-x-2 text-center">
                <span className="text-2xl" role="img" aria-hidden="true">{badge.icon}</span>
                <span className="text-sm font-medium text-gray-300">{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h2 className="font-bold text-3xl mb-3 bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                Aiana Tyre Vision
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Your trusted partner for premium tyres, wheels, and automotive accessories. 
                We deliver quality, expertise, and exceptional service to keep you moving safely.
              </p>
              
              {/* Newsletter Signup */}
              <div className="mb-4">
                <h3 className="font-semibold text-sm mb-2">Stay Updated</h3>
                <div className="flex">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-l-md text-sm focus:outline-none focus:ring-2 rounded-r-none"
                  />
                  <Button className="px-4 py-2 rounded-none rounded-r-md text-sm font-medium transition-colors">
                    Subscribe
                  </Button>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="font-semibold text-sm mb-3">Follow Us</h3>
                <div className="flex space-x-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-full flex items-center justify-center transition-colors"
                      aria-label={social.label}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="text-lg" role="img" aria-hidden="true">{social.icon}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Link Sections */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-blue-300">Shop</h3>
            <nav aria-label="Shop Links">
              <ul className="space-y-2">
                {footerLinks.shop.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-blue-300">Support</h3>
            <nav aria-label="Support Links">
              <ul className="space-y-2">
                {footerLinks.support.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-blue-300">Company</h3>
            <nav aria-label="Company Links">
              <ul className="space-y-2">
                {footerLinks.company.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-blue-300">Legal</h3>
            <nav aria-label="Legal Links">
              <ul className="space-y-2">
                {footerLinks.legal.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-lg mb-3 text-blue-300">Contact Info</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <p>
                  Email: <a href="mailto:info@tyrevision.com" className="hover:text-white transition-colors">info@tyrevision.com</a>
                </p>
                <p>
                  Phone: <a href="tel:+1234567890" className="hover:text-white transition-colors">+1 (234) 567-8900</a>
                </p>
                <p>Address: 123 Tyre Street, Auto City, AC 12345</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-3 text-blue-300">Business Hours</h3>
              <div className="space-y-1 text-sm text-gray-400">
                <p>Monday - Friday: 8:00 AM - 7:00 PM</p>
                <p>Saturday: 9:00 AM - 6:00 PM</p>
                <p>Sunday: 10:00 AM - 5:00 PM</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-3 text-blue-300">Payment Methods</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-gray-800 rounded text-xs">💳 Visa</span>
                <span className="px-2 py-1 bg-gray-800 rounded text-xs">💳 Mastercard</span>
                <span className="px-2 py-1 bg-gray-800 rounded text-xs">🅿️ PayPal</span>
                <span className="px-2 py-1 bg-gray-800 rounded text-xs">🍎 Apple Pay</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
            <p>© {currentYear} Tyre Vision. All rights reserved.</p>
            <div className="flex space-x-4 mt-2 md:mt-0">
              <span>Built with ❤️ for automotive enthusiasts</span>
              <span>•</span>
              <a href="/sitemap" className="hover:text-gray-300 transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;