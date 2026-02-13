import { useEffect, useRef, useState } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  MessageCircle, 
  ChevronRight, 
  Star,
  Utensils,
  ArrowRight
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

// Hook for scroll reveal
function useScrollReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

// Navigation Component
function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-[#0B0C0F]/90 backdrop-blur-xl py-4' : 'py-6'
    }`}>
      <div className="w-full px-6 lg:px-12 flex items-center justify-between">
        <a href="#" className="font-heading text-2xl font-bold text-[#F4EFE6]">
          RR
        </a>
        <div className="flex items-center gap-8">
          <a 
            href="#menu" 
            className="font-mono text-xs uppercase tracking-[0.18em] text-[#F4EFE6]/80 hover:text-[#E9A43F] transition-colors"
          >
            Menu
          </a>
          <a 
            href="#contact" 
            className="font-mono text-xs uppercase tracking-[0.18em] text-[#F4EFE6]/80 hover:text-[#E9A43F] transition-colors"
          >
            Reserve
          </a>
        </div>
      </div>
    </nav>
  );
}

// Hero Section
function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="section-pinned relative flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/images/hero_biryani.jpg" 
          alt="Delicious Biryani"
          className={`w-full h-full object-cover transition-transform duration-1000 ${
            loaded ? 'scale-100' : 'scale-110'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0C0F]/35 via-[#0B0C0F]/50 to-[#0B0C0F]/75" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-6 lg:px-[7vw]">
        {/* Eyebrow */}
        <p className={`font-mono text-xs uppercase tracking-[0.18em] text-[#E9A43F] mb-6 transition-all duration-700 ${
          loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'
        }`}>
          RR Biryani & Family Restaurant
        </p>

        {/* Headline */}
        <h1 className={`font-heading text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-[#F4EFE6] leading-[0.95] max-w-4xl mb-8 transition-all duration-700 delay-200 ${
          loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          Authentic taste.<br />
          <span className="text-gradient">Unforgettable flavor.</span>
        </h1>

        {/* Body */}
        <p className={`text-lg md:text-xl text-[#F4EFE6]/80 max-w-xl mb-10 transition-all duration-700 delay-400 ${
          loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
        }`}>
          Hand-layered biryani, slow-cooked meats, and sides made for sharing.
        </p>

        {/* CTAs */}
        <div className={`flex flex-wrap gap-4 transition-all duration-700 delay-500 ${
          loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
        }`}>
          <a href="#menu" className="btn-secondary flex items-center gap-2">
            View Menu
            <ChevronRight className="w-4 h-4" />
          </a>
          <a href="tel:+919876543210" className="btn-primary">
            Call Now
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-700 delay-700 ${
        loaded ? 'opacity-70' : 'opacity-0'
      }`}>
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-[#F4EFE6]/60">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#E9A43F] to-transparent" />
        </div>
      </div>
    </section>
  );
}

// Welcome Section
function WelcomeSection() {
  const { ref, isVisible } = useScrollReveal(0.3);

  return (
    <section ref={ref} className="section-pinned flex items-center justify-center bg-[#0B0C0F] vignette">
      <div className={`text-center max-w-4xl px-6 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}>
        <blockquote className="font-heading text-3xl md:text-4xl lg:text-5xl text-[#F4EFE6] leading-snug mb-8">
          "Great food is the foundation of genuine happiness—and the best meals are the ones we share."
        </blockquote>
        <cite className="font-mono text-sm uppercase tracking-[0.18em] text-[#E9A43F] not-italic">
          — RR Family Restaurant
        </cite>
      </div>
    </section>
  );
}

// Signature Dishes Section
function SignatureDishesSection() {
  const { ref, isVisible } = useScrollReveal(0.2);
  const [selectedDish, setSelectedDish] = useState<null | { name: string; price: string; image: string; description: string }>(null);

  const dishes = [
    { 
      name: 'Chicken Biryani', 
      price: '₹180', 
      image: '/images/sig_chicken_biryani.jpg',
      description: 'Fragrant basmati rice layered with tender chicken, aromatic spices, and saffron. Served with raita and salan.'
    },
    { 
      name: 'Mutton Biryani', 
      price: '₹220', 
      image: '/images/sig_mutton_biryani.jpg',
      description: 'Succulent mutton pieces slow-cooked with premium basmati rice and our secret blend of spices.'
    },
    { 
      name: 'Family Pack', 
      price: '₹450', 
      image: '/images/sig_family_pack.jpg',
      description: 'Generous portion perfect for 4-5 people. Includes biryani, raita, salan, and complimentary drinks.'
    },
  ];

  return (
    <section ref={ref} className="section-pinned bg-[#0B0C0F] flex flex-col justify-center py-20">
      <div className="px-6 lg:px-[7vw]">
        {/* Title */}
        <div className={`flex items-end justify-between mb-10 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
        }`}>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-[#F4EFE6]">
            Signature Dishes
          </h2>
          <a href="#menu" className="hidden md:flex items-center gap-2 font-mono text-sm uppercase tracking-[0.18em] text-[#E9A43F] hover:underline">
            See full menu
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dishes.map((dish, index) => (
            <div
              key={dish.name}
              onClick={() => setSelectedDish(dish)}
              className={`glass-card overflow-hidden cursor-pointer card-lift group transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              <div className="relative h-[50vh] md:h-[55vh] overflow-hidden">
                <img 
                  src={dish.image} 
                  alt={dish.name}
                  className="w-full h-full object-cover image-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0F] via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-heading text-2xl md:text-3xl font-bold text-[#F4EFE6] mb-2">
                    {dish.name}
                  </h3>
                  <p className="font-mono text-lg text-[#E9A43F]">{dish.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <Dialog open={!!selectedDish} onOpenChange={() => setSelectedDish(null)}>
        <DialogContent className="bg-[#0B0C0F] border border-[#F4EFE6]/10 max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-heading text-3xl text-[#F4EFE6]">{selectedDish?.name}</DialogTitle>
            <DialogDescription className="text-[#F4EFE6]/60">
              {selectedDish?.description}
            </DialogDescription>
          </DialogHeader>
          {selectedDish && (
            <div className="mt-4">
              <img 
                src={selectedDish.image} 
                alt={selectedDish.name}
                className="w-full h-64 object-cover rounded-2xl mb-4"
              />
              <div className="flex items-center justify-between">
                <span className="font-mono text-2xl text-[#E9A43F]">{selectedDish.price}</span>
                <a 
                  href="https://wa.me/919876543210" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order Now
                </a>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

// Full Menu Section
function FullMenuSection() {
  const { ref, isVisible } = useScrollReveal(0.2);

  const categories = [
    { name: 'Starters', image: '/images/menu_starters.jpg', items: '8 items' },
    { name: 'Bread', image: '/images/menu_bread.jpg', items: '6 items' },
    { name: 'Curries', image: '/images/menu_curries.jpg', items: '10 items' },
    { name: 'Drinks', image: '/images/menu_drinks.jpg', items: '5 items' },
  ];

  return (
    <section id="menu" ref={ref} className="section-pinned bg-[#0B0C0F] flex flex-col justify-center py-20">
      <div className="px-6 lg:px-[7vw]">
        {/* Title */}
        <div className={`mb-10 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
        }`}>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-[#F4EFE6] mb-4">
            Explore the Menu
          </h2>
          <a href="#" className="font-mono text-sm uppercase tracking-[0.18em] text-[#E9A43F] hover:underline">
            Download menu PDF
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <div
              key={category.name}
              className={`glass-card overflow-hidden cursor-pointer card-lift group transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
              }`}
              style={{ transitionDelay: `${(index + 1) * 100}ms` }}
            >
              <div className="relative h-40 md:h-48 overflow-hidden">
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-full object-cover image-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0F] via-[#0B0C0F]/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-heading text-xl md:text-2xl font-bold text-[#F4EFE6]">
                    {category.name}
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#F4EFE6]/60">
                    {category.items}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Experience Section
function ExperienceSection() {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <section ref={ref} className="section-pinned bg-[#0B0C0F] flex items-center">
      <div className="w-full px-6 lg:px-[7vw] grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Text Content */}
        <div className={`transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
        }`}>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E9A43F] mb-4">
            Experience
          </p>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-[#F4EFE6] mb-6">
            Dine with us.
          </h2>
          <p className="text-lg text-[#F4EFE6]/80 mb-8 max-w-md">
            Warm lights, familiar faces, and the smell of spices in the air—every visit feels like a celebration.
          </p>
          <a href="#contact" className="btn-secondary inline-flex items-center gap-2">
            Reserve a table
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        {/* Image Card */}
        <div className={`transition-all duration-700 delay-200 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
        }`}>
          <div className="glass-card overflow-hidden">
            <div className="relative h-[50vh] lg:h-[60vh]">
              <img 
                src="/images/experience_ambiance.jpg" 
                alt="Restaurant Ambiance"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0F]/50 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Visit Section
function VisitSection() {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <section ref={ref} className="section-pinned bg-[#6B2A2A] flex items-center">
      <div className="w-full px-6 lg:px-[7vw] grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Image Card */}
        <div className={`order-2 lg:order-1 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
        }`}>
          <div className="glass-card overflow-hidden">
            <div className="relative h-[50vh] lg:h-[60vh]">
              <img 
                src="/images/visit_location.jpg" 
                alt="Family Dining"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0F]/50 to-transparent" />
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className={`order-1 lg:order-2 transition-all duration-700 delay-200 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
        }`}>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E9A43F] mb-4">
            Visit
          </p>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-[#F4EFE6] mb-6">
            Come say hello.
          </h2>
          <p className="text-lg text-[#F4EFE6]/80 mb-8 max-w-md">
            We're easy to find and hard to forget. Drop in for lunch, dinner, or a midnight biryani craving.
          </p>

          {/* Address */}
          <div className="flex items-start gap-4 mb-6">
            <MapPin className="w-5 h-5 text-[#E9A43F] mt-1 flex-shrink-0" />
            <p className="text-[#F4EFE6]/80">
              Samart Hospital, Near Sangli - Miraj Rd,<br />
              Samastanagar, Sangli, Maharashtra 416414
            </p>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-4 mb-6">
            <Phone className="w-5 h-5 text-[#E9A43F] flex-shrink-0" />
            <a href="tel:+919876543210" className="text-[#F4EFE6]/80 hover:text-[#E9A43F] transition-colors">
              +91 98765 43210
            </a>
          </div>

          {/* WhatsApp */}
          <a 
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2 animate-pulse-glow"
          >
            <MessageCircle className="w-4 h-4" />
            Order on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

// Reviews Section
function ReviewsSection() {
  const { ref, isVisible } = useScrollReveal(0.2);
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews = [
    {
      name: 'Rahul Sharma',
      rating: 5,
      text: 'Best biryani in Sangli! The flavors are authentic and the portions are generous. A must-visit for biryani lovers.',
    },
    {
      name: 'Priya Patel',
      rating: 5,
      text: 'Amazing family restaurant. The ambiance is perfect and the staff is very courteous. Family pack is great value!',
    },
    {
      name: 'Amit Deshmukh',
      rating: 5,
      text: 'Finally found a place that serves authentic Hyderabadi biryani. The mutton biryani is to die for!',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [reviews.length]);

  return (
    <section ref={ref} className="bg-[#0B0C0F] py-20 lg:py-32">
      <div className="px-6 lg:px-[7vw]">
        <div className={`text-center mb-12 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#F4EFE6] mb-4">
            What Our Customers Say
          </h2>
          <div className="flex items-center justify-center gap-2">
            <Star className="w-6 h-6 text-[#E9A43F] fill-[#E9A43F]" />
            <span className="font-heading text-2xl text-[#F4EFE6]">5.0</span>
            <span className="text-[#F4EFE6]/60">Rated by Customers</span>
          </div>
        </div>

        {/* Review Carousel */}
        <div className={`max-w-3xl mx-auto transition-all duration-700 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="glass-card p-8 md:p-12 text-center">
            <div className="flex items-center justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-5 h-5 transition-all duration-300 ${
                    i < reviews[activeIndex].rating 
                      ? 'text-[#E9A43F] fill-[#E9A43F]' 
                      : 'text-[#F4EFE6]/20'
                  }`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                />
              ))}
            </div>
            <p className="font-heading text-xl md:text-2xl text-[#F4EFE6] mb-6 leading-relaxed">
              "{reviews[activeIndex].text}"
            </p>
            <p className="font-mono text-sm uppercase tracking-[0.18em] text-[#E9A43F]">
              — {reviews[activeIndex].name}
            </p>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === activeIndex ? 'bg-[#E9A43F] w-6' : 'bg-[#F4EFE6]/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Contact/Footer Section
function ContactSection() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section id="contact" ref={ref} className="bg-[#0B0C0F] py-20 lg:py-32">
      <div className="px-6 lg:px-[7vw]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
          {/* Left - CTA */}
          <div className={`transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-[#F4EFE6] mb-6">
              Ready to eat?
            </h2>
            <p className="text-lg text-[#F4EFE6]/80 mb-8">
              Call ahead, walk in, or message us—we'll keep a plate warm.
            </p>

            {/* Contact Info */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-[#E9A43F]" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#F4EFE6]/60">Phone</p>
                  <a href="tel:+919876543210" className="text-[#F4EFE6] hover:text-[#E9A43F] transition-colors">
                    +91 98765 43210
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <MessageCircle className="w-5 h-5 text-[#E9A43F]" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#F4EFE6]/60">WhatsApp</p>
                  <a href="https://wa.me/919876543210" className="text-[#F4EFE6] hover:text-[#E9A43F] transition-colors">
                    +91 98765 43210
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Clock className="w-5 h-5 text-[#E9A43F]" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#F4EFE6]/60">Hours</p>
                  <p className="text-[#F4EFE6]">Mon–Sun: 11:00 AM – 11:00 PM</p>
                  <p className="text-[#F4EFE6]/60 text-sm">Friday: 2:00 PM – 11:00 PM</p>
                </div>
              </div>
            </div>

            <a 
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-2"
            >
              <MapPin className="w-4 h-4" />
              Get Directions
            </a>
          </div>

          {/* Right - Map */}
          <div className={`transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <div className="glass-card overflow-hidden h-full min-h-[300px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3818.293684822!2d74.6036!3d16.8568!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDUxJzI0LjUiTiA3NMKwMzYnMTIuNiJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '350px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-[30%]"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-[#F4EFE6]/10 pt-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-8">
              <span className="font-heading text-2xl font-bold text-[#F4EFE6]">RR</span>
              <div className="flex items-center gap-6">
                <a href="#" className="text-sm text-[#F4EFE6]/60 hover:text-[#E9A43F] transition-colors">Privacy</a>
                <a href="#" className="text-sm text-[#F4EFE6]/60 hover:text-[#E9A43F] transition-colors">Terms</a>
              </div>
            </div>
            <p className="text-sm text-[#F4EFE6]/40">
              © RR Biryani & Family Restaurant. All rights reserved.
            </p>
          </div>
        </footer>
      </div>

      {/* Floating CTA (Mobile) */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#0B0C0F]/95 backdrop-blur-xl border-t border-[#F4EFE6]/10 p-4 md:hidden z-40">
        <div className="flex items-center gap-4">
          <a 
            href="tel:+919876543210"
            className="flex-1 btn-primary text-center py-3 text-sm"
          >
            Call Now
          </a>
          <a 
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 btn-secondary text-center py-3 text-sm flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

// Floating Order Button (Desktop)
function FloatingOrderButton() {
  return (
    <a
      href="https://wa.me/919876543210"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 hidden md:flex items-center gap-3 bg-[#E9A43F] text-[#0B0C0F] px-6 py-4 rounded-full font-medium shadow-2xl hover:bg-[#d49335] transition-all duration-300 hover:scale-105 animate-float"
    >
      <Utensils className="w-5 h-5" />
      Order Now
    </a>
  );
}

// Main App
function App() {
  return (
    <div className="relative">
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Sections */}
      <main className="relative">
        <HeroSection />
        <WelcomeSection />
        <SignatureDishesSection />
        <FullMenuSection />
        <ExperienceSection />
        <VisitSection />
        <ReviewsSection />
        <ContactSection />
      </main>
      
      {/* Floating Order Button */}
      <FloatingOrderButton />
    </div>
  );
}

export default App;
