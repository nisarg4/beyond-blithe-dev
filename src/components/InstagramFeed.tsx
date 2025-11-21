import { Instagram } from "lucide-react";
import { Card } from "@/components/ui/card";

// Mock Instagram posts - in production, this would be fetched from Instagram API
const instagramPosts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=80",
    alt: "Wedding decoration"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=600&q=80",
    alt: "Birthday celebration"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=600&q=80",
    alt: "Event setup"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&q=80",
    alt: "Table decoration"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1481653125770-b78c206c59d4?w=600&q=80",
    alt: "Floral arrangement"
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1522413452208-996ff3f3e740?w=600&q=80",
    alt: "Event venue"
  }
];

export default function InstagramFeed() {
  return (
    <section className="py-20 bg-gradient-to-br from-rose-50 via-white to-amber-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Instagram className="w-8 h-8 text-rose-500" />
            <h2 className="text-4xl sm:text-5xl font-serif font-light text-gray-900">
              Follow Our Journey
            </h2>
          </div>
          <div className="w-20 h-1 bg-gradient-to-r from-rose-400 to-amber-400 mx-auto mb-6" />
          <a
            href="https://instagram.com/beyondblithe"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg text-rose-500 hover:text-rose-600 transition-colors font-light"
          >
            @beyondblithe
          </a>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramPosts.map((post) => (
            <Card
              key={post.id}
              className="group relative overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer aspect-square"
            >
              <img
                src={post.image}
                alt={post.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Instagram className="w-8 h-8 text-white" />
              </div>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="https://instagram.com/beyondblithe"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-rose-500 hover:text-rose-600 transition-colors text-lg font-light"
          >
            View More on Instagram
            <Instagram className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}