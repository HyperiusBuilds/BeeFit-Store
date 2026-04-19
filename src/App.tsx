import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingBag, X, Plus, Minus, ArrowRight, Star, Check } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { mensProducts, womensProducts, reviews, navItems } from '@/data/products';
import type { Product } from '@/types';
import { CartProvider } from '@/context/CartContext';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function Navigation() {
  const { totalItems, setIsCartOpen } = useCart();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (navRef.current) {
        if (window.scrollY > 100) {
          navRef.current.classList.add('bg-[#0A0A0A]/90', 'backdrop-blur-md');
        } else {
          navRef.current.classList.remove('bg-[#0A0A0A]/90', 'backdrop-blur-md');
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 px-8 py-6 flex items-center justify-between transition-all duration-300"
    >
      <a href="#" className="text-2xl font-bold tracking-tight text-[#F5F5F5]" style={{ fontFamily: 'Sora, sans-serif' }}>
        Beefit
      </a>
      
      <div className="hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <a key={item.label} href={item.href} className="nav-link">
            {item.label}
          </a>
        ))}
      </div>
      
      <button
        onClick={() => setIsCartOpen(true)}
        className="relative p-2 hover:bg-white/5 rounded-full transition-colors"
      >
        <ShoppingBag className="w-5 h-5 text-[#F5F5F5]" />
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-[#FFD700] to-[#FFC107] text-[#0A0A0A] text-xs font-bold rounded-full flex items-center justify-center">
            {totalItems}
          </span>
        )}
      </button>
    </nav>
  );
}

function CartDrawer() {
  const { items, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, totalPrice, checkout, isLoading } = useCart();
  const [email, setEmail] = useState('');
  const [checkoutError, setCheckoutError] = useState('');

  if (!isCartOpen) return null;

  const handleCheckout = async () => {
    if (!email || !email.includes('@')) {
      setCheckoutError('Please enter a valid email');
      return;
    }
    setCheckoutError('');
    
    const { url } = await checkout(email);
    if (url) {
      window.location.href = url;
    } else {
      setCheckoutError('Checkout failed. Please try again.');
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 z-50"
        onClick={() => setIsCartOpen(false)}
      />
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-[#0B0B0C] border-l border-white/10 z-50 flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="text-xl font-semibold" style={{ fontFamily: 'Sora, sans-serif' }}>Your Cart</h2>
          <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-white/5 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex-1 overflow-auto p-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-12 h-12 mx-auto mb-4 text-white/30" />
              <p className="text-[#B9B9B9]">Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                  <div className="flex-1">
                    <h3 className="font-medium text-[#F6F6F6]">{item.name}</h3>
                    <p className="text-sm text-[#B9B9B9]">${item.price}</p>
                    {item.size && <p className="text-xs text-[#B9B9B9]">Size: {item.size}</p>}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-white/10 rounded"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-white/10 rounded"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 hover:bg-white/10 rounded h-fit"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {items.length > 0 && (
          <div className="p-6 border-t border-white/10 space-y-4">
            <div className="flex justify-between text-lg">
              <span className="text-[#B9B9B9]">Subtotal</span>
              <span className="font-semibold">${totalPrice.toFixed(2)}</span>
            </div>
            <p className="text-xs text-[#B9B9B9]">Free shipping over $75</p>
            
            <div className="space-y-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded text-[#F6F6F6] placeholder:text-[#B9B9B9] focus:outline-none focus:border-[#D7FF3B]"
              />
              {checkoutError && (
                <p className="text-red-400 text-xs">{checkoutError}</p>
              )}
            </div>
            
            <button 
              onClick={handleCheckout}
              disabled={isLoading}
              className="apex-btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Processing...' : 'Checkout'}
            </button>
            <p className="text-xs text-[#B9B9B9] text-center">
              Secure checkout powered by Stripe
            </p>
          </div>
        )}
      </div>
    </>
  );
}

function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const cta = ctaRef.current;
    if (!section || !headline || !cta) return;

    const ctx = gsap.context(() => {
      // Load animation
      gsap.fromTo(
        headline.children,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, duration: 0.9, ease: 'power3.out', delay: 0.3 }
      );
      gsap.fromTo(
        cta,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out', delay: 0.8 }
      );

      // Scroll animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      scrollTl
        .fromTo(headline, { x: 0, opacity: 1 }, { x: '-18vw', opacity: 0, ease: 'power2.in' }, 0.7)
        .fromTo(cta, { y: 0, opacity: 1 }, { y: '10vh', opacity: 0, ease: 'power2.in' }, 0.7);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-pinned z-10">
      <div className="absolute inset-0">
        <img
          src="/images/hero_gym_bg.jpg"
          alt="Night gym"
          className="w-full h-full object-cover"
        />
        <div className="vignette-overlay" />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      
      <div className="relative z-10 h-full flex flex-col justify-center px-8 lg:px-[8vw]">
        <div ref={headlineRef} className="space-y-2">
          <h1 className="apex-heading apex-heading-xl text-[#F6F6F6]">TRAIN IN</h1>
          <h1 className="apex-heading apex-heading-xl text-[#F6F6F6]">THE DARK</h1>
          <h1 className="apex-heading apex-heading-xl text-[#D7FF3B]">RISE IN LIGHT</h1>
        </div>
        
        <div ref={ctaRef} className="mt-12 space-y-6">
          <a href="#shop" className="apex-btn-primary inline-flex items-center gap-2">
            Shop Now
            <ArrowRight className="w-4 h-4" />
          </a>
          <p className="apex-body max-w-md">
            Free shipping over $75. Performance-grade activewear and supplements.
          </p>
        </div>
      </div>
    </section>
  );
}

function SplitStatementSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      scrollTl
        .fromTo('.left-headline', { x: '-40vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'none' }, 0)
        .fromTo('.right-headline', { x: '40vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'none' }, 0.05)
        .fromTo('.accent-bar-left', { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left', ease: 'none' }, 0.1)
        .fromTo('.accent-bar-right', { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left', ease: 'none' }, 0.12)
        .fromTo('.athlete-image', { y: '60vh', scale: 0.92, opacity: 0 }, { y: 0, scale: 1, opacity: 1, ease: 'none' }, 0)
        .fromTo('.left-headline', { x: 0, opacity: 1 }, { x: '-12vw', opacity: 0, ease: 'power2.in' }, 0.7)
        .fromTo('.right-headline', { x: 0, opacity: 1 }, { x: '12vw', opacity: 0, ease: 'power2.in' }, 0.7)
        .fromTo('.athlete-image', { y: 0, opacity: 1 }, { y: '-18vh', opacity: 0, ease: 'power2.in' }, 0.7)
        .fromTo('.accent-bar-left', { scaleX: 1 }, { scaleX: 0, transformOrigin: 'right', ease: 'power2.in' }, 0.7)
        .fromTo('.accent-bar-right', { scaleX: 1 }, { scaleX: 0, transformOrigin: 'right', ease: 'power2.in' }, 0.7);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-pinned bg-[#0B0B0C] z-20">
      <div className="absolute top-[10vh] left-[8vw]">
        <span className="apex-label text-[#B9B9B9]">BEEFIT — EST. 2024</span>
      </div>
      
      <div className="h-full flex items-center px-8 lg:px-[8vw]">
        <div className="grid grid-cols-2 gap-8 w-full">
          <div className="left-headline">
            <h2 className="apex-heading apex-heading-lg text-[#F6F6F6]">TRAIN</h2>
            <h2 className="apex-heading apex-heading-lg text-[#F6F6F6]">HARD</h2>
            <div className="accent-bar-left accent-bar w-[34vw] mt-4" />
          </div>
          
          <div className="right-headline text-right">
            <h2 className="apex-heading apex-heading-lg text-[#F6F6F6]">STAY</h2>
            <h2 className="apex-heading apex-heading-lg text-[#F6F6F6]">TRUE</h2>
            <div className="accent-bar-right accent-bar w-[34vw] mt-4 ml-auto" />
          </div>
        </div>
      </div>
      
      <div className="athlete-image absolute left-1/2 top-[72%] -translate-x-1/2 -translate-y-1/2 w-[44vw] max-w-[500px]">
        <img
          src="/images/athlete_train_hard.jpg"
          alt="Athlete"
          className="w-full h-auto object-contain"
        />
      </div>
    </section>
  );
}

function ProductTriptychSection({ products: productList, id }: { products: Product[]; id: string }) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      scrollTl
        .fromTo('.card-1', { x: '-60vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'none' }, 0)
        .fromTo('.card-2', { y: '100vh', opacity: 0 }, { y: 0, opacity: 1, ease: 'none' }, 0.05)
        .fromTo('.card-3', { x: '60vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'none' }, 0.08)
        .fromTo('.card-content', { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.02, ease: 'none' }, 0.15)
        .fromTo('.card-1', { x: 0, opacity: 1 }, { x: '-18vw', opacity: 0, ease: 'power2.in' }, 0.7)
        .fromTo('.card-2', { y: 0, opacity: 1 }, { y: '-12vh', opacity: 0, ease: 'power2.in' }, 0.7)
        .fromTo('.card-3', { x: 0, opacity: 1 }, { x: '18vw', opacity: 0, ease: 'power2.in' }, 0.7);
    }, section);

    return () => ctx.revert();
  }, []);

  const { addToCart } = useCart();

  return (
    <section ref={sectionRef} id={id} className="section-pinned bg-[#0B0B0C] z-30">
      <div className="h-full flex">
        {productList.map((product, index) => (
          <div
            key={product.id}
            className={`card-${index + 1} flex-1 h-full border-r border-white/5 last:border-r-0 flex flex-col`}
          >
            <div className="flex-1 flex items-center justify-center p-8 overflow-hidden">
              {product.video ? (
                <video
                  src={product.video}
                  poster={product.image}
                  muted
                  loop
                  playsInline
                  autoPlay
                  className="max-w-[70%] max-h-[60%] object-contain product-float"
                />
              ) : (
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-w-[70%] max-h-[60%] object-contain product-float"
                />
              )}
            </div>
            <div className={`card-content p-8 space-y-2`}>
              <h3 className="text-lg font-medium text-[#F6F6F6]" style={{ fontFamily: 'Sora, sans-serif' }}>
                {product.name}
              </h3>
              <p className="text-[#B9B9B9]">${product.price}</p>
              <button
                onClick={() => addToCart(product)}
                className="text-sm text-[#D7FF3B] hover:underline flex items-center gap-1"
              >
                Add to Cart <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function BrandStatementSection({ className = '' }: { className?: string }) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        },
      });

      scrollTl
        .fromTo('.brand-word', { scale: 0.86, y: '10vh', opacity: 0 }, { scale: 1, y: 0, opacity: 1, ease: 'none' }, 0)
        .fromTo('.brand-subline', { y: 18, opacity: 0 }, { y: 0, opacity: 1, ease: 'none' }, 0.12)
        .fromTo('.brand-word', { scale: 1, opacity: 1 }, { scale: 0.95, y: '-8vh', opacity: 0, ease: 'power2.in' }, 0.7)
        .fromTo('.brand-subline', { opacity: 1 }, { opacity: 0, ease: 'power2.in' }, 0.7);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={`section-pinned bg-[#0B0B0C] flex items-center justify-center ${className}`}>
      <div className="text-center">
        <h2 className="brand-word apex-heading apex-heading-xl text-[#F6F6F6] mb-6">BEEFIT</h2>
        <p className="brand-subline text-[#B9B9B9] text-lg">
          Built for the work. Designed for the street.
        </p>
      </div>
    </section>
  );
}

function LightBreakSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      scrollTl
        .fromTo('.light-text', { x: '-50vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'none' }, 0)
        .fromTo('.light-image', { x: '50vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'none' }, 0.05)
        .fromTo('.light-cta', { scale: 0.96, opacity: 0 }, { scale: 1, opacity: 1, ease: 'none' }, 0.15)
        .fromTo('.light-text', { x: 0, opacity: 1 }, { x: '-10vw', opacity: 0, ease: 'power2.in' }, 0.7)
        .fromTo('.light-image', { x: 0, opacity: 1 }, { x: '10vw', opacity: 0, ease: 'power2.in' }, 0.7)
        .fromTo('.light-cta', { y: 0, opacity: 1 }, { y: '6vh', opacity: 0, ease: 'power2.in' }, 0.7);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-pinned bg-[#F4F4F2] z-50">
      <div className="h-full flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 px-8 lg:px-[8vw] w-full">
          <div className="light-text space-y-6">
            <h2 className="apex-heading apex-heading-lg text-[#0B0B0C]">
              DISCIPLINE IS<br />THE BRIDGE.
            </h2>
            <p className="text-[#4a4a4a] text-lg max-w-md leading-relaxed">
              Show up when it's quiet. Move when it's hard. Beefit is built for the ones who train before the world wakes up.
            </p>
            <a href="#collections" className="light-cta inline-flex items-center gap-2 px-8 py-4 bg-[#0B0B0C] text-[#F6F6F6] font-semibold hover:bg-[#1a1a1a] transition-colors">
              Explore the System
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          
          <div className="light-image hidden lg:block">
            <img
              src="/images/light_break_runner.jpg"
              alt="Runner tying shoe"
              className="w-full h-[64vh] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function BackToDarkSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        },
      });

      scrollTl
        .fromTo('.btd-headline', { y: '40vh', opacity: 0 }, { y: 0, opacity: 1, ease: 'none' }, 0)
        .fromTo('.btd-caption', { y: 20, opacity: 0 }, { y: 0, opacity: 1, ease: 'none' }, 0.1)
        .fromTo('.btd-headline', { y: 0, opacity: 1 }, { y: '-18vh', opacity: 0, ease: 'power2.in' }, 0.7)
        .fromTo('.btd-caption', { opacity: 1 }, { opacity: 0, ease: 'power2.in' }, 0.7);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-pinned bg-[#0B0B0C] z-[60] flex items-center justify-center">
      <div className="text-center">
        <h2 className="btd-headline apex-heading apex-heading-lg text-[#F6F6F6] mb-4">BACK TO THE DARK</h2>
        <p className="btd-caption text-[#B9B9B9] text-lg">
          Performance isn't a trend. It's a habit.
        </p>
      </div>
    </section>
  );
}

function ShopCollectionSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      scrollTl
        .fromTo('.shop-headline', { x: '-45vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'none' }, 0)
        .fromTo('.shop-bar', { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left', ease: 'none' }, 0.08)
        .fromTo('.shop-card', { x: '55vw', rotate: 2, opacity: 0 }, { x: 0, rotate: 0, opacity: 1, ease: 'none' }, 0.05)
        .fromTo('.shop-headline', { x: 0, opacity: 1 }, { x: '-10vw', opacity: 0, ease: 'power2.in' }, 0.7)
        .fromTo('.shop-bar', { scaleX: 1 }, { scaleX: 0, transformOrigin: 'right', ease: 'power2.in' }, 0.7)
        .fromTo('.shop-card', { x: 0, opacity: 1 }, { x: '12vw', opacity: 0, ease: 'power2.in' }, 0.7);
    }, section);

    return () => ctx.revert();
  }, []);

  const product = mensProducts[4]; // Performance Tee

  return (
    <section ref={sectionRef} id="collections" className="section-pinned bg-[#0B0B0C] z-[70]">
      <div className="h-full flex items-center px-8 lg:px-[8vw]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full">
          <div className="shop-headline">
            <h2 className="apex-heading apex-heading-lg text-[#F6F6F6]">SHOP THE</h2>
            <h2 className="apex-heading apex-heading-lg text-[#F6F6F6]">COLLECTION</h2>
            <div className="shop-bar accent-bar w-[38vw] mt-4" />
          </div>
          
          <div className="shop-card product-card rounded-xl p-8">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[40vh] object-contain mb-6"
            />
            <h3 className="text-xl font-medium text-[#F6F6F6]" style={{ fontFamily: 'Sora, sans-serif' }}>
              {product.name}
            </h3>
            <p className="text-[#B9B9B9] mb-4">${product.price}</p>
            <button
              onClick={() => addToCart(product)}
              className="apex-btn-primary"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function MotivationSection({ headline, subline, className = '' }: { headline: string; subline: string; className?: string }) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        },
      });

      scrollTl
        .fromTo('.motivation-headline', { y: '30vh', opacity: 0 }, { y: 0, opacity: 1, ease: 'none' }, 0)
        .fromTo('.motivation-subline', { y: 20, opacity: 0 }, { y: 0, opacity: 1, ease: 'none' }, 0.12)
        .fromTo('.motivation-headline', { y: 0, opacity: 1 }, { y: '-10vh', opacity: 0, ease: 'power2.in' }, 0.7)
        .fromTo('.motivation-subline', { opacity: 1 }, { opacity: 0, ease: 'power2.in' }, 0.7);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={`section-pinned bg-[#0B0B0C] flex items-center justify-center ${className}`}>
      <div className="text-center px-8">
        <h2 className="motivation-headline apex-heading apex-heading-xl text-[#F6F6F6] mb-4">{headline}</h2>
        <p className="motivation-subline text-[#B9B9B9] text-lg">{subline}</p>
      </div>
    </section>
  );
}

function ShopSupplementsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      scrollTl
        .fromTo('.supp-headline', { x: '-45vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'none' }, 0)
        .fromTo('.supp-bar', { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left', ease: 'none' }, 0.08)
        .fromTo('.supp-card', { x: '55vw', rotate: 2, opacity: 0 }, { x: 0, rotate: 0, opacity: 1, ease: 'none' }, 0.05)
        .fromTo('.supp-headline', { x: 0, opacity: 1 }, { x: '-10vw', opacity: 0, ease: 'power2.in' }, 0.7)
        .fromTo('.supp-bar', { scaleX: 1 }, { scaleX: 0, transformOrigin: 'right', ease: 'power2.in' }, 0.7)
        .fromTo('.supp-card', { x: 0, opacity: 1 }, { x: '12vw', opacity: 0, ease: 'power2.in' }, 0.7);
    }, section);

    return () => ctx.revert();
  }, []);

  const product = mensProducts[0]; // Base Tee

  return (
    <section ref={sectionRef} id="supplements" className="section-pinned bg-[#0B0B0C] z-[110]">
      <div className="h-full flex items-center px-8 lg:px-[8vw]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full">
          <div className="supp-headline">
            <h2 className="apex-heading apex-heading-lg text-[#F6F6F6]">SHOP</h2>
            <h2 className="apex-heading apex-heading-lg text-[#F6F6F6]">SUPPLEMENTS</h2>
            <div className="supp-bar accent-bar w-[38vw] mt-4" />
          </div>
          
          <div className="supp-card product-card rounded-xl p-8">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[40vh] object-contain mb-6"
            />
            <h3 className="text-xl font-medium text-[#F6F6F6]" style={{ fontFamily: 'Sora, sans-serif' }}>
              {product.name}
            </h3>
            <p className="text-[#B9B9B9] mb-4">${product.price}</p>
            <button
              onClick={() => addToCart(product)}
              className="apex-btn-primary"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ClosingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      scrollTl
        .fromTo('.closing-headline', { x: '-45vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'none' }, 0)
        .fromTo('.closing-bar', { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left', ease: 'none' }, 0.08)
        .fromTo('.closing-image', { x: '55vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'none' }, 0.05)
        .fromTo('.closing-cta', { y: 20, opacity: 0 }, { y: 0, opacity: 1, ease: 'none' }, 0.15)
        .fromTo('.closing-headline', { x: 0, opacity: 1 }, { x: '-10vw', opacity: 0, ease: 'power2.in' }, 0.7)
        .fromTo('.closing-bar', { scaleX: 1 }, { scaleX: 0, transformOrigin: 'right', ease: 'power2.in' }, 0.7)
        .fromTo('.closing-image', { x: 0, opacity: 1 }, { x: '12vw', opacity: 0, ease: 'power2.in' }, 0.7)
        .fromTo('.closing-cta', { opacity: 1 }, { opacity: 0, ease: 'power2.in' }, 0.7);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-pinned bg-[#0B0B0C] z-[140]">
      <div className="h-full flex items-center px-8 lg:px-[8vw]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full">
          <div>
            <div className="closing-headline">
              <h2 className="apex-heading apex-heading-lg text-[#F6F6F6]">YOUR ONLY</h2>
              <h2 className="apex-heading apex-heading-lg text-[#F6F6F6]">LIMIT IS</h2>
              <h2 className="apex-heading apex-heading-lg text-[#D7FF3B]">YOU</h2>
            </div>
            <div className="closing-bar accent-bar w-[34vw] mt-4" />
            <div className="closing-cta mt-8">
              <a href="#newsletter" className="apex-btn-primary">
                Join the Newsletter
              </a>
            </div>
          </div>
          
          <div className="closing-image hidden lg:block">
            <img
              src="/images/athlete_limit_you.jpg"
              alt="Athlete with wrist wraps"
              className="w-full h-[56vh] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.reviews-title',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 55%',
            scrub: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>('.review-card').forEach((card) => {
        gsap.fromTo(
          card,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              end: 'top 60%',
              scrub: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#0B0B0C] py-24 px-8 lg:px-[8vw] z-[150]">
      <h2 className="reviews-title apex-heading apex-heading-md text-[#F6F6F6] mb-16">
        WHAT THE CREW SAYS
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((review) => (
          <div key={review.id} className="review-card product-card rounded-xl p-6">
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < review.rating ? 'text-[#D7FF3B] fill-[#D7FF3B]' : 'text-white/20'}`}
                />
              ))}
            </div>
            <p className="text-[#F6F6F6] mb-4 leading-relaxed">"{review.text}"</p>
            <div className="flex items-center justify-between">
              <span className="text-[#B9B9B9] text-sm">{review.author}</span>
              {review.verified && (
                <span className="flex items-center gap-1 text-xs text-[#D7FF3B]">
                  <Check className="w-3 h-3" /> Verified
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4">
        <img src="/images/community_01.jpg" alt="Community" className="w-full h-48 object-cover rounded-lg" />
        <img src="/images/community_02.jpg" alt="Community" className="w-full h-48 object-cover rounded-lg" />
        <img src="/images/community_03.jpg" alt="Community" className="w-full h-48 object-cover rounded-lg" />
      </div>
    </section>
  );
}

function FooterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer id="about" className="bg-[#0B0B0C] border-t border-white/10 py-16 px-8 lg:px-[8vw] z-[160]">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16">
        <div className="lg:col-span-2">
          <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>Beefit</h3>
          <p className="text-[#B9B9B9] mb-6 max-w-md">
            Train in the dark. Rise in light. Premium activewear and supplements for those who demand more.
          </p>
          <div id="newsletter" className="max-w-md">
            <p className="text-sm text-[#B9B9B9] mb-3">Get drops, recipes, and early access.</p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-[#D7FF3B]">
                <Check className="w-5 h-5" />
                <span>You're subscribed!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded text-[#F6F6F6] placeholder:text-[#B9B9B9] focus:outline-none focus:border-[#D7FF3B]"
                />
                <button type="submit" className="apex-btn-primary">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
        
        <div>
          <h4 className="font-semibold mb-4 text-[#F6F6F6]">Shop</h4>
          <ul className="space-y-3">
            <li><a href="#shop" className="text-[#B9B9B9] hover:text-[#F6F6F6] transition-colors">All Products</a></li>
            <li><a href="#collections" className="text-[#B9B9B9] hover:text-[#F6F6F6] transition-colors">Collections</a></li>
            <li><a href="#supplements" className="text-[#B9B9B9] hover:text-[#F6F6F6] transition-colors">Supplements</a></li>
            <li><a href="#" className="text-[#B9B9B9] hover:text-[#F6F6F6] transition-colors">New Arrivals</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold mb-4 text-[#F6F6F6]">Support</h4>
          <ul className="space-y-3">
            <li><a href="#" className="text-[#B9B9B9] hover:text-[#F6F6F6] transition-colors">Shipping</a></li>
            <li><a href="#" className="text-[#B9B9B9] hover:text-[#F6F6F6] transition-colors">Returns</a></li>
            <li><a href="#" className="text-[#B9B9B9] hover:text-[#F6F6F6] transition-colors">FAQ</a></li>
            <li><a href="#" className="text-[#B9B9B9] hover:text-[#F6F6F6] transition-colors">Contact</a></li>
          </ul>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10">
        <p className="text-[#B9B9B9] text-sm">
          © 2024 Beefit. All rights reserved.
        </p>
        <div className="flex items-center gap-6 mt-4 md:mt-0">
          <a href="#" className="text-[#B9B9B9] text-sm hover:text-[#F6F6F6] transition-colors">Privacy</a>
          <a href="#" className="text-[#B9B9B9] text-sm hover:text-[#F6F6F6] transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}

import { useState } from 'react';

function App() {
  useEffect(() => {
    // Global snap for pinned sections
    const setupSnap = () => {
      const pinned = ScrollTrigger.getAll()
        .filter((st) => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map((st) => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      ScrollTrigger.create({
        snap: {
          snapTo: (value) => {
            const inPinned = pinnedRanges.some(
              (r) => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            if (!inPinned) return value;

            const target = pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            );
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        },
      });
    };

    // Delay to ensure all ScrollTriggers are created
    const timer = setTimeout(setupSnap, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <CartProvider>
      <div className="relative">
        <div className="grain-overlay" />
        <Navigation />
        <CartDrawer />
        
        <main className="relative">
          <HeroSection />
          <VideoBlock src="/videos/Beeclips86.mp4" />
          <SplitStatementSection />
          <ProductTriptychSection products={mensProducts.slice(0, 3)} id="mens" />
          <VideoBlock src="/videos/Beeclips49.mp4" />
          <BrandStatementSection />
          <ShopWomenSection />
          <VideoBlock src="/videos/Beeclips90.mp4" />
          <LightBreakSection />
          <BackToDarkSection />
          <ShopCollectionSection />
          <MotivationSection headline="NO BAD DAYS" subline="Only excuses you outlasted." />
          <ProductTriptychSection products={womensProducts.slice(0, 3)} id="shop-women" />
          <BrandStatementSection />
          <MotivationSection headline="SORE TODAY" subline="STRONG TOMORROW" />
          <ShopSupplementsSection />
          <BrandStatementSection />
          <ClosingSection />
          <ReviewsSection />
          <FooterSection />
        </main>
      </div>
    </CartProvider>
  );
}

function VideoBlock({ src, poster }: { src: string; poster?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play();
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/20" />
    </section>
  );
}

function ShopWomenSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      scrollTl
        .fromTo('.women-headline', { x: 0, opacity: 1 }, { x: '-10vw', opacity: 0, ease: 'power2.in' }, 0.7)
        .fromTo('.women-bar', { scaleX: 1 }, { scaleX: 0, transformOrigin: 'right', ease: 'power2.in' }, 0.7)
        .fromTo('.women-card', { x: 0, opacity: 1 }, { x: '12vw', opacity: 0, ease: 'power2.in' }, 0.7);
    }, section);

    return () => ctx.revert();
  }, []);

  const product = womensProducts[1]; // Performance Shorts

  return (
    <section ref={sectionRef} id="womens" className="section-pinned bg-[#0B0B0C] z-[80]">
      <div className="h-full flex items-center px-8 lg:px-[8vw]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full">
          <div className="women-headline">
            <h2 className="apex-heading apex-heading-lg text-[#F6F6F6]">WOMEN'S</h2>
            <h2 className="apex-heading apex-heading-lg text-[#F6F6F6]">COLLECTION</h2>
            <div className="women-bar accent-bar w-[38vw] mt-4" />
            <p className="mt-6 text-[#B9B9B9] max-w-md">
              Engineered for movement. Designed for her. Premium activewear that performs as hard as you do.
            </p>
          </div>
          
          <div className="women-card relative">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#141414] rounded-sm">
              {product.video ? (
                <video
                  src={product.video}
                  poster={product.image}
                  muted
                  loop
                  playsInline
                  autoPlay
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="mt-4 space-y-1">
              <h3 className="text-xl font-medium text-[#F6F6F6]" style={{ fontFamily: 'Sora, sans-serif' }}>
                {product.name}
              </h3>
              <p className="text-[#B9B9B9]">${product.price}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default App;
