import { Instagram, Mail, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-serif font-light mb-2">Beyond Blithe</h3>
              <p className="text-gray-400 font-light text-sm">
                Creating unforgettable moments
              </p>
            </div>

            {/* Quick Links */}
            <div className="text-center">
              <h4 className="text-lg font-serif font-light mb-4">Connect</h4>
              <div className="flex items-center justify-center gap-6">
                <a
                  href="https://instagram.com/beyondblithe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-rose-400 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a
                  href="mailto:beyondblithe09@gmail.com"
                  className="text-gray-400 hover:text-rose-400 transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-6 h-6" />
                </a>
              </div>
            </div>

            {/* Contact */}
            <div className="text-center md:text-right">
              <h4 className="text-lg font-serif font-light mb-4">Get in Touch</h4>
              <a
                href="mailto:beyondblithe09@gmail.com"
                className="text-gray-400 hover:text-rose-400 transition-colors font-light text-sm"
              >
                beyondblithe09@gmail.com
              </a>
              <p className="text-gray-400 font-light text-sm mt-2">
                Toronto & Beyond
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-gray-400 text-sm font-light">
                © {currentYear} Beyond Blithe. All rights reserved.
              </p>
              <p className="text-gray-400 text-sm font-light flex items-center gap-2">
                Made with <Heart className="w-4 h-4 text-rose-400" /> for unforgettable celebrations
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}