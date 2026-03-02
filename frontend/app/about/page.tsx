import Image from 'next/image';
import { Navbar } from '@/components/navbar';
import { FlowerChatbot } from '@/components/flower-chatbot';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Heart, Leaf, Award, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <FlowerChatbot />

      {/* Hero Section */}
      <div className="relative h-96 md:h-[500px] overflow-hidden bg-card border-b border-border">
        <Image
          src="/hero-flowers.jpg"
          alt="Blossom Story"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />

        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
              <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-4">
                Our Story
              </h1>
              <p className="text-xl text-white/90">
                Crafting beautiful moments, one bloom at a time.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* About Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          <div>
            <h2 className="text-4xl font-display font-bold text-foreground mb-6">
              Welcome to Blossom
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                At Blossom, we believe that flowers are more than just beautiful decorations—they are
                messengers of emotion, symbols of love, and expressions of the heart. Founded with a
                passion for connecting people through the language of flowers, we've been delivering
                premium arrangements for over a decade.
              </p>
              <p>
                Every bouquet we create is a masterpiece, carefully curated by our expert florists
                using only the freshest flowers sourced from the finest growers around the world. From
                romantic red roses to exotic orchids, each arrangement tells a story and carries your
                deepest sentiments.
              </p>
              <p>
                We're committed to making every moment special, whether it's a birthday, anniversary,
                celebration, or simply a gesture to say "I care." Our dedication to quality, creativity,
                and customer satisfaction has made us the trusted choice for thousands of satisfied
                customers.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { number: '5K+', label: 'Happy Customers' },
              { number: '10+', label: 'Years Experience' },
              { number: '100%', label: 'Fresh Guarantee' },
              { number: '24/7', label: 'Customer Support' },
            ].map((stat, idx) => (
              <div key={idx} className="bg-card border border-border rounded-lg p-6 text-center">
                <p className="text-4xl font-display font-bold text-primary mb-2">{stat.number}</p>
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-24">
          <h2 className="text-4xl font-display font-bold text-foreground mb-12 text-center">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                icon: Heart,
                title: 'Love & Care',
                description:
                  'Every flower is handled with love, ensuring it reaches you in perfect condition.',
              },
              {
                icon: Award,
                title: 'Premium Quality',
                description:
                  'We source only the finest blooms and work with expert florists for perfection.',
              },
              {
                icon: Leaf,
                title: 'Sustainability',
                description:
                  'Eco-friendly practices and sustainable sourcing are at the heart of our business.',
              },
              {
                icon: Users,
                title: 'Community',
                description:
                  'We believe in supporting local growers and building lasting relationships.',
              },
            ].map((value, idx) => {
              const Icon = value.icon;
              return (
                <div
                  key={idx}
                  className="bg-card border border-border rounded-lg p-8 text-center hover:border-primary transition-colors"
                >
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon className="text-primary" size={32} />
                  </div>
                  <h3 className="text-xl font-display font-semibold mb-3 text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-24 bg-card border border-border rounded-lg p-12">
          <h2 className="text-4xl font-display font-bold text-foreground mb-4 text-center">
            Meet Our Expert Florists
          </h2>
          <p className="text-center text-muted-foreground text-lg mb-12 max-w-3xl mx-auto">
            Our team consists of award-winning florists with decades of combined experience in creating
            unforgettable floral arrangements.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Chen',
                role: 'Head Florist & Founder',
                bio: 'With 15 years of experience, Sarah brings artistry and passion to every arrangement.',
              },
              {
                name: 'Marcus Johnson',
                role: 'Senior Floral Designer',
                bio: 'Marcus specializes in luxury arrangements and has won multiple design awards.',
              },
              {
                name: 'Emma Rodriguez',
                role: 'Floral Specialist',
                bio: 'Emma ensures every flower meets our premium quality standards before arrangement.',
              },
            ].map((member, idx) => (
              <div
                key={idx}
                className="text-center p-6 bg-background rounded-lg border border-border"
              >
                <div className="w-24 h-24 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center text-4xl">
                  👩‍🌾
                </div>
                <h3 className="text-xl font-display font-semibold text-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-sm font-medium text-primary mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Process Section */}
        <div className="mb-24">
          <h2 className="text-4xl font-display font-bold text-foreground mb-12 text-center">
            Our Process
          </h2>
          <div className="space-y-4">
            {[
              {
                step: '01',
                title: 'Fresh Selection',
                desc: 'We hand-pick the finest flowers at peak freshness each morning.',
              },
              {
                step: '02',
                title: 'Expert Design',
                desc: 'Our master florists craft each arrangement with precision and creativity.',
              },
              {
                step: '03',
                title: 'Quality Check',
                desc: 'Every bouquet undergoes rigorous quality inspection before delivery.',
              },
              {
                step: '04',
                title: 'Same-Day Delivery',
                desc: 'We ensure your flowers arrive fresh and beautiful on the same day.',
              },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6 p-6 bg-card border border-border rounded-lg hover:border-primary transition-colors">
                <div className="flex-shrink-0 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-display font-bold text-primary">{item.step}</span>
                </div>
                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-lg p-12">
          <h2 className="text-4xl font-display font-bold mb-4">Ready to Share Joy?</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Browse our beautiful collection and find the perfect arrangement to express your feelings.
          </p>
          <Link href="/products">
            <Button
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              Explore Collection
            </Button>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-foreground/5 border-t border-border py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-display font-semibold mb-4">About</h3>
              <p className="text-sm text-muted-foreground">
                Blossom delivers premium flowers for every occasion.
              </p>
            </div>
            <div>
              <h3 className="font-display font-semibold mb-4">Contact</h3>
              <p className="text-sm text-muted-foreground">
                📞 1-800-BLOSSOM
                <br />
                📧 hello@blossom.com
              </p>
            </div>
            <div>
              <h3 className="font-display font-semibold mb-4">Hours</h3>
              <p className="text-sm text-muted-foreground">
                Mon-Fri: 8AM - 8PM
                <br />
                Sat-Sun: 9AM - 6PM
              </p>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Blossom. Premium Flowers Delivered with Love.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
