import { MapPin, Mail, Instagram } from "lucide-react";

export default function About() {
  return (
    <section className="py-20 bg-gradient-to-br from-amber-50 via-white to-rose-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-serif font-light text-gray-900 mb-4">
              About Beyond Blithe
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-rose-400 to-amber-400 mx-auto mb-8" />
          </div>

          {/* Content */}
          <div className="space-y-8">
            <p className="text-lg text-gray-700 leading-relaxed font-light text-center">
              At Beyond Blithe, we believe every celebration deserves to be extraordinary. 
              With meticulous attention to detail and a passion for creating unforgettable experiences, 
              we transform your vision into reality.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed font-light text-center">
              From intimate proposals to grand weddings, joyful baby showers to milestone birthdays, 
              and professional corporate events to seamless hosting services—we bring elegance, 
              creativity, and expertise to every occasion.
            </p>

            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="text-center p-6 bg-white rounded-2xl shadow-md">
                <MapPin className="w-8 h-8 text-rose-500 mx-auto mb-3" />
                <h3 className="font-serif text-lg text-gray-900 mb-2">Location</h3>
                <p className="text-gray-600 font-light">Toronto & Beyond</p>
              </div>

              <div className="text-center p-6 bg-white rounded-2xl shadow-md">
                <Mail className="w-8 h-8 text-rose-500 mx-auto mb-3" />
                <h3 className="font-serif text-lg text-gray-900 mb-2">Email</h3>
                <a
                  href="mailto:beyondblithe09@gmail.com"
                  className="text-gray-600 hover:text-rose-500 transition-colors font-light"
                >
                  beyondblithe09@gmail.com
                </a>
              </div>

              <div className="text-center p-6 bg-white rounded-2xl shadow-md">
                <Instagram className="w-8 h-8 text-rose-500 mx-auto mb-3" />
                <h3 className="font-serif text-lg text-gray-900 mb-2">Instagram</h3>
                <a
                  href="https://instagram.com/beyondblithe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-rose-500 transition-colors font-light"
                >
                  @beyondblithe
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}