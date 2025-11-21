import { Card, CardContent } from "@/components/ui/card";
import { Heart, Baby, Cake, Briefcase, Sparkles, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
}

interface ServicesProps {
  onServiceClick?: (serviceId: string) => void;
}

const services: Service[] = [
  {
    id: "proposals",
    title: "Proposals",
    description: "Create the perfect moment with a beautifully orchestrated proposal that captures your unique love story.",
    icon: <Heart className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80"
  },
  {
    id: "weddings",
    title: "Weddings",
    description: "From intimate ceremonies to grand celebrations, we bring your dream wedding to life with elegance and precision.",
    icon: <Sparkles className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80"
  },
  {
    id: "baby-showers",
    title: "Baby Showers",
    description: "Celebrate new beginnings with a thoughtfully designed baby shower that honors this special milestone.",
    icon: <Baby className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&q=80"
  },
  {
    id: "birthdays",
    title: "Birthdays",
    description: "Make every birthday unforgettable with personalized themes and creative touches that delight guests of all ages.",
    icon: <Cake className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80"
  },
  {
    id: "corporate",
    title: "Corporate Events",
    description: "Elevate your corporate gatherings with professional event planning that impresses clients and inspires teams.",
    icon: <Briefcase className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80"
  },
  {
    id: "hosting",
    title: "Hosting & Entertainment",
    description: "Expert hosting services and entertainment coordination to ensure your event flows seamlessly from start to finish.",
    icon: <Users className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80"
  }
];

export default function Services({ onServiceClick }: ServicesProps) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-light text-gray-900 mb-4">
            Our Services
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-rose-400 to-amber-400 mx-auto mb-6" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light">
            We specialize in creating extraordinary experiences for every occasion
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card
              key={service.id}
              className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              onClick={() => onServiceClick?.(service.id)}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                
                {/* Icon */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-full text-rose-500 shadow-lg">
                  {service.icon}
                </div>
              </div>

              {/* Content */}
              <CardContent className="p-6">
                <h3 className="text-2xl font-serif font-light text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed font-light">
                  {service.description}
                </p>
                <Button
                  variant="ghost"
                  className="text-rose-500 hover:text-rose-600 p-0 h-auto font-light group-hover:translate-x-2 transition-transform"
                >
                  Learn More →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}