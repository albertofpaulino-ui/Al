import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Shield, Lock, Globe, Zap, Award, Users, Clock, TrendingUp, 
  CheckCircle, ChevronRight, Menu, X, Play, ArrowRight,
  Building2, Briefcase, GraduationCap, FileText, Phone, Mail,
  MapPin, Calendar, AlertTriangle, BookOpen, Target, Layers,
  Server, RefreshCw, HeadphonesIcon, Scale, Link2, Heart,
  DollarSign, BarChart3, Linkedin, Loader2
} from 'lucide-react';
import './App.css';

// API Base URL
const API_URL = process.env.REACT_APP_BACKEND_URL || '';

// X (Twitter) Icon Component
const XIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

// Premium Animated Canvas Background (Apple/Revolut Style)
const AnimatedHeroBackground = () => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0 });

  const initParticles = useCallback((canvas) => {
    const particles = [];
    const particleCount = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000));
    
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2,
        golden: Math.random() > 0.7, // 30% golden particles
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }
    return particles;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      particlesRef.current = initParticles(canvas);
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouseMove);

    const animate = (time) => {
      ctx.fillStyle = 'rgba(2, 2, 4, 0.1)';
      ctx.fillRect(0, 0, width, height);

      const particles = particlesRef.current;
      const mouse = mouseRef.current;

      // Update and draw particles
      particles.forEach((p, i) => {
        // Mouse interaction - subtle attraction
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200 && dist > 0) {
          const force = (200 - dist) / 200 * 0.02;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }

        // Apply velocity with damping
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.99;
        p.vy *= 0.99;

        // Wrap around edges
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Pulsing effect
        const pulse = Math.sin(time * 0.001 + p.pulsePhase) * 0.3 + 0.7;

        // Draw particle
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3);
        if (p.golden) {
          gradient.addColorStop(0, `rgba(212, 165, 116, ${p.opacity * pulse})`);
          gradient.addColorStop(0.5, `rgba(232, 196, 160, ${p.opacity * pulse * 0.5})`);
          gradient.addColorStop(1, 'rgba(212, 165, 116, 0)');
        } else {
          gradient.addColorStop(0, `rgba(255, 255, 255, ${p.opacity * pulse * 0.8})`);
          gradient.addColorStop(0.5, `rgba(255, 255, 255, ${p.opacity * pulse * 0.3})`);
          gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        }
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Draw connections between nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx2 = p.x - p2.x;
          const dy2 = p.y - p2.y;
          const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
          
          if (dist2 < 150) {
            const opacity = (1 - dist2 / 150) * 0.15;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            if (p.golden || p2.golden) {
              ctx.strokeStyle = `rgba(212, 165, 116, ${opacity})`;
            } else {
              ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.5})`;
            }
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      // Draw flowing light beams (Apple-style)
      const beamTime = time * 0.0003;
      for (let i = 0; i < 3; i++) {
        const beamX = (Math.sin(beamTime + i * 2) * 0.5 + 0.5) * width;
        const gradient = ctx.createLinearGradient(beamX - 100, 0, beamX + 100, height);
        gradient.addColorStop(0, 'rgba(212, 165, 116, 0)');
        gradient.addColorStop(0.3, `rgba(212, 165, 116, ${0.03 + Math.sin(beamTime * 2 + i) * 0.02})`);
        gradient.addColorStop(0.7, `rgba(212, 165, 116, ${0.03 + Math.sin(beamTime * 2 + i) * 0.02})`);
        gradient.addColorStop(1, 'rgba(212, 165, 116, 0)');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(beamX - 100, 0, 200, height);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate(0);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [initParticles]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ background: 'linear-gradient(180deg, #020204 0%, #0a0a0c 50%, #020204 100%)' }}
    />
  );
};

// Floating Orbs Component (Revolut-style abstract shapes)
const FloatingOrbs = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large ambient orb - top right */}
      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(212,165,116,0.15) 0%, rgba(212,165,116,0.05) 40%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      
      {/* Medium orb - bottom left */}
      <motion.div
        animate={{
          x: [0, -20, 0],
          y: [0, 30, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(212,165,116,0.12) 0%, rgba(140,106,66,0.05) 50%, transparent 70%)',
          filter: 'blur(50px)',
        }}
      />

      {/* Small accent orb - center */}
      <motion.div
        animate={{
          x: [0, 50, 0],
          y: [0, -40, 0],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-1/3 left-1/2 w-[200px] h-[200px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(232,196,160,0.2) 0%, transparent 60%)',
          filter: 'blur(30px)',
        }}
      />

      {/* Subtle grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(212,165,116,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212,165,116,0.5) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
        }}
      />
    </div>
  );
};

// Nuria Labs Hexagonal Mark Logo Component
const NuriaLogo = ({ size = 32, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 200 200" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Outer hexagonal AI-inspired frame */}
    <path 
      d="M100 20L160 55V130L100 165L40 130V55L100 20Z" 
      stroke="url(#gold-gradient)" 
      strokeWidth="2" 
      fill="none"
      opacity="0.3"
    />
    
    {/* Inner hexagon */}
    <path 
      d="M100 45L140 67.5V112.5L100 135L60 112.5V67.5L100 45Z" 
      stroke="url(#gold-gradient)" 
      strokeWidth="2.5" 
      fill="none"
    />
    
    {/* Stylized N letterform */}
    <path 
      d="M80 80V120M80 80L120 120M120 80V120" 
      stroke="url(#gold-gradient)" 
      strokeWidth="4" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
    
    {/* Blockchain dots */}
    <circle cx="100" cy="55" r="3" fill="url(#gold-gradient)"/>
    <circle cx="140" cy="77.5" r="3" fill="url(#gold-gradient)"/>
    <circle cx="140" cy="122.5" r="3" fill="url(#gold-gradient)"/>
    <circle cx="100" cy="145" r="3" fill="url(#gold-gradient)"/>
    <circle cx="60" cy="122.5" r="3" fill="url(#gold-gradient)"/>
    <circle cx="60" cy="77.5" r="3" fill="url(#gold-gradient)"/>
    
    <defs>
      <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#d4a574', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#e8c4a0', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
  </svg>
);

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};

// Navigation Component
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Platform', href: '#vault' },
    { name: 'Solutions', href: '#solutions' },
    { name: 'Compliance', href: '#compliance' },
    { name: 'Timeline', href: '#timeline' },
    { name: 'Academy', href: '#academy' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' }
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
          isScrolled ? 'w-[95%] md:w-auto' : 'w-[95%] md:w-auto'
        }`}
        data-testid="main-navigation"
      >
        <div className="glass rounded-full px-4 md:px-6 py-3 flex items-center justify-between md:justify-start gap-4 md:gap-8">
          {/* Logo */}
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }} className="flex items-center gap-2.5" data-testid="nav-logo">
            <NuriaLogo size={36} />
            <span className="font-semibold text-white hidden sm:block tracking-wide">NURIA LABS</span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                className="nav-link"
                data-testid={`nav-link-${link.name.toLowerCase()}`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <button 
            onClick={() => scrollToSection('#contact')}
            className="btn-gold text-sm py-2 px-4 hidden md:block"
            data-testid="nav-cta-button"
          >
            Get Started
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white p-3 -mr-2 touch-manipulation"
            style={{ minWidth: '44px', minHeight: '44px' }}
            data-testid="mobile-menu-toggle"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-4 right-4 z-40 glass rounded-2xl p-6 md:hidden"
            data-testid="mobile-menu"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                  className="text-white text-lg font-medium py-2 border-b border-white/10"
                >
                  {link.name}
                </a>
              ))}
              <button 
                onClick={() => scrollToSection('#contact')}
                className="btn-gold mt-4"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// Hero Section
const HeroSection = () => {
  return (
    <section id="home" className="section-dark min-h-screen relative overflow-hidden" data-testid="hero-section">
      {/* Premium Animated Canvas Background */}
      <AnimatedHeroBackground />
      
      {/* Floating Orbs Overlay */}
      <FloatingOrbs />
      
      {/* Vignette Effect */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(2,2,4,0.4) 70%, rgba(2,2,4,0.8) 100%)',
        }}
      />

      <div className="container-custom relative z-10 pt-32 pb-20 flex flex-col items-center justify-center min-h-screen text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-5xl mx-auto"
        >
          {/* Eyebrow */}
          <motion.div variants={fadeInUp} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Complete AI Transformation Platform
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1 
            variants={fadeInUp}
            className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight mb-6"
            data-testid="hero-headline"
          >
            The All-In-One
            <br />
            <span className="gold-text">AI Solution</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p variants={fadeInUp} className="accent-font text-lg md:text-xl text-[#D4A574] mb-4">
            Architecture of Intent
          </motion.p>

          {/* Key Benefits */}
          <motion.div variants={fadeInUp} className="flex items-center justify-center gap-4 md:gap-8 mb-8 flex-wrap">
            {['Safe', 'Compliant', 'R.O.I. Guaranteed'].map((benefit, i) => (
              <span key={benefit} className="flex items-center gap-2 text-white/60">
                {i > 0 && <span className="w-1 h-1 rounded-full bg-white/40 hidden md:block" />}
                <span>{benefit}</span>
              </span>
            ))}
          </motion.div>

          {/* Description */}
          <motion.p 
            variants={fadeInUp}
            className="text-lg md:text-xl text-white/60 max-w-3xl mx-auto mb-10 leading-relaxed"
            data-testid="hero-description"
          >
            EU AI Act ready. 12 integrated layers. 99.999% uptime guaranteed. Everything you need for AI transformation—assessment, governance, compliance, security, and business continuity—all in one platform.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              className="btn-gold flex items-center gap-2 group"
              onClick={() => document.querySelector('#vault').scrollIntoView({ behavior: 'smooth' })}
              data-testid="hero-cta-vault"
            >
              Explore The Vault
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              className="btn-secondary flex items-center gap-2"
              onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
              data-testid="hero-cta-demo"
            >
              <Play className="w-4 h-4" />
              Request Demo
            </button>
          </motion.div>

          {/* Stats Preview */}
          <motion.div 
            variants={fadeInUp}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { value: '12', label: 'Integrated Layers' },
              { value: '10+', label: 'Jurisdictions' },
              { value: '99.999%', label: 'Uptime SLA' },
              { value: '€100K+', label: 'ROI Guarantee' }
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold gold-text mb-1">{stat.value}</div>
                <div className="text-sm text-white/50">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-[#D4A574]"
          />
        </div>
      </motion.div>
    </section>
  );
};

// Trust Badges Section (Compliance & Security Certifications)
const TrustBadgesSection = () => {
  const badges = [
    { 
      name: 'GDPR Compliant', 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      desc: 'EU Data Protection'
    },
    { 
      name: 'ISO 27001', 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 6v6l4 2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      desc: 'Information Security'
    },
    { 
      name: 'SOC 2 Type II', 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
          <path d="M7 11V7a5 5 0 0110 0v4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      desc: 'Security & Availability'
    },
    { 
      name: 'EU AI Act Ready', 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
          <path d="M12 2L2 7l10 5 10-5-10-5z" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      desc: 'Regulatory Compliance'
    },
    { 
      name: 'HIPAA Compliant', 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      desc: 'Healthcare Data'
    },
    { 
      name: '99.999% SLA', 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
          <path d="M22 11.08V12a10 10 0 11-5.93-9.14" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M22 4L12 14.01l-3-3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      desc: 'Uptime Guarantee'
    },
  ];

  return (
    <section className="section-dark py-16 border-t border-white/5" data-testid="trust-badges-section">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm text-white/40 uppercase tracking-widest mb-8">
            Enterprise-Grade Security & Compliance
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
            {badges.map((badge, i) => (
              <motion.div
                key={badge.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group"
              >
                <div className="flex flex-col items-center gap-2 px-6 py-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#D4A574]/40 transition-all duration-300 hover:bg-white/[0.08] min-w-[140px]">
                  <div className="text-[#D4A574] group-hover:scale-110 transition-transform">
                    {badge.icon}
                  </div>
                  <span className="text-sm font-semibold text-white/80 group-hover:text-white transition-colors">
                    {badge.name}
                  </span>
                  <span className="text-xs text-white/40">
                    {badge.desc}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Testimonials Section (Social Proof - Executive Quotes)
const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const testimonials = [
    {
      quote: "Nuria Labs transformed our entire approach to AI governance. Within 12 weeks, we went from compliance uncertainty to complete EU AI Act readiness. The ROI exceeded our projections by 40%.",
      author: "Dr. Sarah Chen",
      role: "Chief Digital Officer",
      company: "Global Financial Services Firm",
      metric: "€2.4M saved in Year 1"
    },
    {
      quote: "The Vault platform is exceptional. What used to take our team weeks of manual compliance work now happens in seconds. The automated audit trail alone has been invaluable for our regulators.",
      author: "Marcus Weber",
      role: "VP of AI Strategy",
      company: "Fortune 500 Healthcare",
      metric: "98% faster compliance checks"
    },
    {
      quote: "As a CTO, I've seen many AI platforms promise the moon. Nuria Labs actually delivered. Their 12-layer approach covers every aspect of AI transformation we needed.",
      author: "Jennifer Morrison",
      role: "Chief Technology Officer",
      company: "European Tech Scale-up",
      metric: "100% audit pass rate"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="section-dark py-24 relative overflow-hidden" data-testid="testimonials-section">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-radial from-[#D4A574]/10 to-transparent rounded-full blur-3xl" />
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-[#D4A574] text-sm font-medium mb-4">
            Client Success
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            What Leaders Say
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              {/* Quote */}
              <div className="mb-8">
                <svg className="w-12 h-12 mx-auto mb-6 text-[#D4A574]/40" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-xl md:text-2xl text-white/90 leading-relaxed font-light italic">
                  "{testimonials[activeIndex].quote}"
                </p>
              </div>

              {/* Author */}
              <div className="mb-6">
                <p className="text-lg font-semibold text-white">
                  {testimonials[activeIndex].author}
                </p>
                <p className="text-white/50">
                  {testimonials[activeIndex].role}
                </p>
                <p className="text-white/40 text-sm">
                  {testimonials[activeIndex].company}
                </p>
              </div>

              {/* Metric Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4A574]/10 border border-[#D4A574]/20">
                <TrendingUp className="w-4 h-4 text-[#D4A574]" />
                <span className="text-[#D4A574] font-medium">
                  {testimonials[activeIndex].metric}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Indicators */}
          <div className="flex items-center justify-center gap-2 mt-10">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === activeIndex 
                    ? 'w-8 bg-[#D4A574]' 
                    : 'bg-white/20 hover:bg-white/40'
                }`}
                data-testid={`testimonial-indicator-${i}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Floating CTA Button (Appears on scroll)
const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-6 right-6"
          style={{ zIndex: 99999 }}
        >
          <button
            onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
            className="group flex items-center gap-3 bg-gradient-to-r from-[#D4A574] to-[#E8C4A0] text-black px-6 py-4 rounded-full font-semibold shadow-2xl hover:shadow-[0_0_30px_rgba(212,165,116,0.4)] transition-all duration-300"
            data-testid="floating-cta"
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Section Divider (Gradient transition between sections)
const SectionDivider = ({ from = 'dark', to = 'light' }) => {
  const gradients = {
    'dark-light': 'from-[#020204] to-white',
    'light-dark': 'from-white to-[#020204]',
    'dark-gray': 'from-[#020204] to-[#F9F9FB]',
    'gray-dark': 'from-[#F9F9FB] to-[#020204]',
    'light-gray': 'from-white to-[#F9F9FB]',
    'gray-light': 'from-[#F9F9FB] to-white',
  };
  
  return (
    <div className={`h-24 bg-gradient-to-b ${gradients[`${from}-${to}`] || gradients['dark-light']}`} />
  );
};

// The Vault Section (EMPHASIZED)
const VaultSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3], [0.8, 1]);

  const markets = [
    { code: 'EU', name: 'European Union', desc: 'AI Act, High-Risk Framework', flag: '🇪🇺' },
    { code: 'UK', name: 'United Kingdom', desc: 'AI Bill, Post-Brexit Path', flag: '🇬🇧' },
    { code: 'US', name: 'United States', desc: 'State Laws, Multi-State CPA', flag: '🇺🇸' },
    { code: 'CA', name: 'Canada', desc: 'AIDA, Impact Assessments', flag: '🇨🇦' },
    { code: 'SG', name: 'Singapore', desc: 'Framework, APAC Hub', flag: '🇸🇬' },
    { code: 'CN', name: 'China', desc: 'AI Rules, CAC Compliance', flag: '🇨🇳' },
    { code: 'BR', name: 'Brazil', desc: 'LGPD+AI, LATAM Hub', flag: '🇧🇷' },
    { code: 'IN', name: 'India', desc: 'IT Rules, 1.4B Market', flag: '🇮🇳' },
    { code: 'ME', name: 'Middle East', desc: 'AI Ethics, UAE/KSA Focus', flag: '🇦🇪' },
    { code: 'GL', name: 'Global', desc: 'Universal, 10 Jurisdictions', flag: '🌍' }
  ];

  const capabilities = [
    { icon: Zap, title: 'Real-Time Processing', desc: '< 2 seconds for any compliance check' },
    { icon: FileText, title: 'Immutable Audit Trail', desc: 'Perfect record-keeping for regulators' },
    { icon: Globe, title: 'Multi-Jurisdictional', desc: '10+ regulatory frameworks built-in' },
    { icon: Target, title: 'AI-Powered Analysis', desc: 'Intelligent risk assessment' },
    { icon: BarChart3, title: 'Automated Reporting', desc: 'Export-ready compliance reports' },
    { icon: RefreshCw, title: 'Continuous Monitoring', desc: '24/7 compliance surveillance' }
  ];

  return (
    <section id="vault" ref={ref} className="section-dark relative py-32 overflow-hidden" data-testid="vault-section">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-[#D4A574]/20 via-transparent to-transparent rounded-full blur-3xl" />
      
      <motion.div style={{ opacity }} className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-20"
        >
          <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full glass text-[#D4A574] text-sm font-medium mb-6">
            Flagship Product
          </motion.span>
          
          <motion.h2 
            variants={fadeInUp}
            className="text-5xl md:text-7xl font-semibold tracking-tight mb-6"
            data-testid="vault-headline"
          >
            <span className="gold-text">The Vault</span>™
          </motion.h2>
          
          <motion.p variants={fadeInUp} className="text-xl text-white/60 max-w-3xl mx-auto">
            Automated compliance platform for EU AI Act, HIPAA, GDPR, UK AI Bill. 4 regulatory frameworks. &lt; 2 seconds processing. Perfect audit trail. Export-ready reports.
          </motion.p>
        </motion.div>

        {/* Vault Visual - 3D-like representation */}
        <motion.div 
          style={{ scale }}
          className="relative flex justify-center mb-24"
        >
          <div className="relative">
            {/* Main Vault Visual */}
            <div className="w-64 h-64 md:w-80 md:h-80 relative animate-float">
              {/* Outer Ring */}
              <div className="absolute inset-0 rounded-3xl border-2 border-[#D4A574]/30 animate-rotate-slow" style={{ animationDuration: '30s' }} />
              
              {/* Middle Ring */}
              <div className="absolute inset-4 rounded-2xl border border-[#D4A574]/50 animate-rotate-slow" style={{ animationDuration: '20s', animationDirection: 'reverse' }} />
              
              {/* Inner Vault */}
              <div className="absolute inset-8 rounded-xl bg-gradient-to-br from-[#D4A574] via-[#E8C4A0] to-[#8C6A42] flex items-center justify-center animate-pulse-glow">
                <Lock className="w-16 h-16 md:w-20 md:h-20 text-black" />
              </div>
              
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-3xl bg-[#D4A574]/20 blur-3xl -z-10" />
            </div>

            {/* Stats around vault */}
            <div className="absolute -top-4 -right-4 glass rounded-xl px-4 py-2">
              <span className="text-[#D4A574] font-bold">4</span>
              <span className="text-white/60 text-sm ml-1">Frameworks</span>
            </div>
            <div className="absolute -bottom-4 -left-4 glass rounded-xl px-4 py-2">
              <span className="text-[#D4A574] font-bold">&lt;2s</span>
              <span className="text-white/60 text-sm ml-1">Processing</span>
            </div>
          </div>
        </motion.div>

        {/* Covered Markets */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mb-24"
        >
          <motion.h3 variants={fadeInUp} className="text-2xl md:text-3xl font-semibold text-center mb-12">
            Global Market Coverage
          </motion.h3>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {markets.map((market, index) => (
              <motion.div
                key={market.code}
                variants={fadeInUp}
                whileHover={{ scale: 1.05, borderColor: 'rgba(212, 165, 116, 0.5)' }}
                className="card-dark p-6 text-center cursor-pointer group"
                data-testid={`market-${market.code.toLowerCase()}`}
              >
                <div className="text-4xl mb-3">{market.flag}</div>
                <div className="font-semibold text-white mb-1">{market.code}</div>
                <div className="text-sm text-white/40 group-hover:text-white/60 transition-colors">{market.name}</div>
                <div className="text-xs text-[#D4A574] mt-2 opacity-0 group-hover:opacity-100 transition-opacity">{market.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Vault Capabilities */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.h3 variants={fadeInUp} className="text-2xl md:text-3xl font-semibold text-center mb-12">
            Vault™ Capabilities
          </motion.h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap, index) => (
              <motion.div
                key={cap.title}
                variants={fadeInUp}
                className="card-dark p-8 group"
                data-testid={`capability-${index}`}
              >
                <div className="w-12 h-12 rounded-xl bg-[#D4A574]/10 flex items-center justify-center mb-4 group-hover:bg-[#D4A574]/20 transition-colors">
                  <cap.icon className="w-6 h-6 text-[#D4A574]" />
                </div>
                <h4 className="text-lg font-semibold mb-2">{cap.title}</h4>
                <p className="text-white/50">{cap.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

// Solutions Section (12 Layers)
const SolutionsSection = () => {
  const solutions = [
    { icon: Target, num: '01', title: 'AI Readiness Assessment', desc: '5-pillar diagnostic: organizational, technical, process, financial, regulatory. Know exactly where you stand.' },
    { icon: Scale, num: '02', title: 'AI Governance Framework', desc: 'Complete governance methodology for safe, compliant, profitable AI. Governance boards, risk management, decision frameworks.' },
    { icon: Users, num: '03', title: 'AI Change Management', desc: '5-phase transformation: awareness, skill building, organizational redesign, pilots, scaling. Culture + skills + processes.' },
    { icon: Lock, num: '04', title: 'The Vault™ Compliance', desc: 'Automated EU AI Act, HIPAA, GDPR, UK AI Bill compliance. 4 frameworks, < 2 seconds, perfect audit trail.' },
    { icon: GraduationCap, num: '05', title: 'Academy LMS & Certifications', desc: '3 certification programs. 20+ modules. Annual renewals create recurring revenue.' },
    { icon: Briefcase, num: '06', title: 'Implementation Services', desc: 'Expert guidance. Dedicated implementation managers. 12-week ROI guarantee. €100K+ cost savings proven.' },
    { icon: Shield, num: '07', title: 'AI Security Module', desc: '24/7 protection: DDoS (1 Tbps+), ransomware, intrusions, supply chain. Penetration testing quarterly.' },
    { icon: Server, num: '08', title: 'Business Continuity & DR', desc: '99.999% uptime SLA with refund. Multi-region redundancy. Active-active failover (< 1 sec). 3-2-1 backup.' },
    { icon: HeadphonesIcon, num: '09', title: '24/7 Incident Response', desc: 'SOC team. Threat detection < 1 minute. Containment < 15 minutes. Recovery < 4 hours. Forensic analysis.' },
    { icon: Globe, num: '10', title: 'Geopolitical Resilience', desc: 'Multi-country deployment. Data sovereignty. No single point of failure. Neutral infrastructure. Multi-national team.' },
    { icon: Link2, num: '11', title: 'Supply Chain Security', desc: 'Vendor vetting (SOC 2 Type II). Dependency scanning. Software composition analysis. Quarterly vulnerability scans.' },
    { icon: Heart, num: '12', title: 'Forever Partnership', desc: 'We stay with you. Continuous optimization. Automatic updates. Ongoing support. Your success = our success.' }
  ];

  return (
    <section id="solutions" className="section-light py-32" data-testid="solutions-section">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full bg-black/5 text-black/60 text-sm font-medium mb-6">
            Platform Overview
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">
            12 Integrated Layers
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-xl text-black/50 max-w-3xl mx-auto">
            Complete AI transformation from assessment through ongoing security and optimization
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.title}
              variants={fadeInUp}
              className="card-light p-6 group hover:shadow-lg"
              data-testid={`solution-${solution.num}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-black/5 flex items-center justify-center group-hover:bg-[#D4A574]/10 transition-colors">
                  <solution.icon className="w-5 h-5 text-black/70 group-hover:text-[#D4A574] transition-colors" />
                </div>
                <span className="accent-font text-sm text-black/30">{solution.num}</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">{solution.title}</h3>
              <p className="text-sm text-black/50 leading-relaxed">{solution.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Compliance Section
const ComplianceSection = () => {
  const complianceData = [
    { 
      title: '🇪🇺 EU AI Act', 
      items: ['High-risk app framework', 'Risk management system', 'Data governance & quality', 'Technical documentation', 'Human oversight mechanisms'] 
    },
    { 
      title: '🇬🇧 UK AI Bill', 
      items: ['Risk-based approach', 'AI Safety Institute integration', 'Sector-specific guidelines', 'Dual-path compliance (EU + UK)', 'Financial services regulation'] 
    },
    { 
      title: '🇺🇸 US State Laws', 
      items: ['California CPA compliance', 'Colorado CPA requirements', 'Virginia VAMIA compliance', 'FTC bias/transparency enforcement', 'Consumer rights (access, deletion)'] 
    },
    { 
      title: '🇨🇦 Canada AIDA', 
      items: ['Impact assessments', 'Bias & fairness testing', 'Indigenous data sovereignty', 'Transparency requirements', 'Administrative penalties avoidance'] 
    },
    { 
      title: '🇸🇬 Singapore Framework', 
      items: ['Risk-based governance', 'PDPA integration', 'Sector-specific guidelines', 'AI TCS certification ready', 'APAC regional hub'] 
    },
    { 
      title: '🇨🇳 China AI Regs', 
      items: ['Content review & approval', 'CAC compliance', 'Data localization (in-country)', 'Security assessments', 'Separate governance framework'] 
    },
    { 
      title: '🇧🇷 Brazil LGPD+AI', 
      items: ['LGPD compliance foundational', 'Risk assessments (high-impact)', 'Explainability requirements', 'Bias & fairness testing', 'Latin American alignment'] 
    },
    { 
      title: '🇮🇳 India Digital Rules', 
      items: ['IT Rules 2021 compliance', 'Data localization (sensitive data)', 'Content moderation requirements', 'Bias & discrimination prevention', 'Grievance redressal mechanism'] 
    },
    { 
      title: '🇦🇪 Middle East (UAE/KSA)', 
      items: ['UAE AI Ethics Framework', 'Data localization (Sharia compliance)', 'Responsible AI principles', 'Cultural sensitivity requirements', 'Regional governance standards'] 
    },
    { 
      title: '🌍 Cross-Border (All)', 
      items: ['Data minimization & privacy', 'Bias detection & mitigation', 'Explainability & transparency', 'Audit trail & records', 'Multi-jurisdictional governance'] 
    }
  ];

  return (
    <section id="compliance" className="section-dark py-32" data-testid="compliance-section">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full glass text-[#D4A574] text-sm font-medium mb-6">
            Regulatory Excellence
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">
            Complete Compliance Coverage
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-xl text-white/50 max-w-3xl mx-auto">
            Complete compliance across EU, UK, US, Canada, Singapore, China, India, Middle East, and Brazil—all built-in from day one
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4"
        >
          {complianceData.map((item, index) => (
            <motion.div
              key={item.title}
              variants={fadeInUp}
              className="card-dark p-6 group"
              data-testid={`compliance-${index}`}
            >
              <h3 className="font-semibold mb-4 text-lg">{item.title}</h3>
              <ul className="space-y-2">
                {item.items.map((listItem, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-white/50">
                    <CheckCircle className="w-4 h-4 text-[#D4A574] flex-shrink-0 mt-0.5" />
                    <span>{listItem}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Timeline Section
const TimelineSection = () => {
  const timelineEvents = [
    { date: 'Q4 2024', status: 'live', region: 'EU', title: 'EU AI Act: Prohibited Practices (Phase 1)', desc: 'Banned AI practices take effect immediately. Social credit systems, emotion recognition in workplace/education, real-time biometric identification in public spaces.', implication: '€30M+ fines (6% of global revenue) for prohibited practices.' },
    { date: 'Q2 2025', status: 'upcoming', region: 'EU', title: 'EU AI Act: High-Risk Requirements', desc: 'Critical deadline. High-risk AI systems (hiring, lending, healthcare, criminal justice) must comply with full framework: risk assessments, data governance, technical documentation, human oversight, bias testing, audit trails.', implication: '€20M or 4% of global revenue for non-compliance.' },
    { date: 'Q4 2025', status: 'upcoming', region: 'UK', title: 'UK AI Bill: Regulation (Post-Brexit)', desc: 'UK\'s own framework. Risk-based approach similar to EU but with UK-specific requirements. AI Safety Institute oversight. Sector-specific regulations (healthcare, finance, government).', implication: 'Dual frameworks required for UK + EU operations.' },
    { date: '2026+', status: 'future', region: 'US', title: 'US AI Regulation: Fragmented (State-Led)', desc: 'No federal standard yet. California (CPA), Colorado (CPA), Virginia (VAMIA) leading. FTC aggressive enforcement on bias/transparency. NIST AI RMF guidance (voluntary).', implication: 'Multi-state compliance required. Consumer rights mandatory.' },
    { date: '2025+', status: 'future', region: 'CA', title: 'Canada AIDA: Artificial Intelligence & Data Act', desc: 'Phased implementation. High-impact AI systems require impact assessments. Transparency, bias testing, human oversight. Indigenous data sovereignty. Federal oversight.', implication: 'Administrative monetary penalties for violations. Aligns with EU model.' },
    { date: '2024+', status: 'live', region: 'SG', title: 'Singapore AI Governance Framework', desc: 'Progressive approach. Risk-based framework emphasizing responsible innovation. PDPA integration. AI TCS certification available.', implication: 'APAC regional hub. Competitive advantage through certification.' },
    { date: '2024+', status: 'live', region: 'CN', title: 'China Generative AI Regulations', desc: 'Content control & security. CAC strict oversight. Content filtering, data localization mandatory. State-approved safety assessments required. Socialist values alignment enforced.', implication: 'Separate compliance framework essential. China servers required.' },
    { date: '2026+', status: 'future', region: 'BR', title: 'Brazil AI Law: Balancing Innovation & Protection', desc: 'Risk-based approach for high-impact AI. LGPD integration mandatory. Consumer protection & transparency requirements. Focus on fairness & non-discrimination.', implication: 'LGPD compliance foundational. LATAM hub opportunity.' },
    { date: '2024+', status: 'live', region: 'IN', title: 'India IT Rules 2021 & Digital Governance', desc: 'Active enforcement. IT Rules mandate content moderation, grievance redressal, data localization for sensitive data. Non-discriminatory AI deployment. DPIA requirements.', implication: 'South Asian hub opportunity. Market of 1.4B people.' },
    { date: '2025+', status: 'future', region: 'ME', title: 'Middle East AI Ethics & Governance (UAE/KSA)', desc: 'Emerging leadership. UAE AI Ethics Framework. Data localization & Sharia-compliant processing. Regional governance standards. Saudi Arabia & GCC alignment.', implication: 'Fastest-growing AI market. Sovereign wealth funds investing heavily.' }
  ];

  return (
    <section id="timeline" className="section-gray py-32" data-testid="timeline-section">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full bg-black/5 text-black/60 text-sm font-medium mb-6">
            Regulatory Landscape
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-semibold tracking-tight mb-6 text-black">
            Global AI Regulation Timeline
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-xl text-black/50 max-w-3xl mx-auto">
            Understand the critical deadlines and implications across global jurisdictions
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="relative"
        >
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#D4A574] via-[#D4A574]/50 to-transparent" />

          <div className="space-y-8">
            {timelineEvents.map((event, index) => (
              <motion.div
                key={event.title}
                variants={fadeInUp}
                className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                data-testid={`timeline-${index}`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <div className="card-light p-6 inline-block">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-3 h-3 rounded-full ${
                        event.status === 'live' ? 'status-live' : 
                        event.status === 'upcoming' ? 'status-upcoming' : 'status-future'
                      }`} />
                      <span className="text-sm font-medium text-black/60">{event.date} • {event.region}</span>
                    </div>
                    <h3 className="font-semibold text-lg mb-2 text-black">{event.title}</h3>
                    <p className="text-sm text-black/50 mb-4">{event.desc}</p>
                    <div className="bg-[#D4A574]/10 rounded-lg p-3">
                      <p className="text-sm text-[#8C6A42] font-medium">
                        <AlertTriangle className="w-4 h-4 inline mr-1" />
                        {event.implication}
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Center dot */}
                <div className="hidden md:flex w-12 h-12 rounded-full bg-white border-4 border-[#D4A574] items-center justify-center z-10">
                  <Calendar className="w-5 h-5 text-[#D4A574]" />
                </div>
                
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          {/* Global Critical Dates Summary */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="card-light p-4 text-center">
              <p className="text-sm font-semibold text-black mb-2">Q4 2024 (NOW)</p>
              <ul className="text-xs text-black/60 space-y-1">
                <li>🇪🇺 EU AI Act Prohibited</li>
                <li>🇸🇬 Singapore Framework Live</li>
                <li>🇨🇳 China Generative AI Rules</li>
                <li>🇮🇳 India IT Rules Active</li>
              </ul>
            </div>
            <div className="card-light p-4 text-center">
              <p className="text-sm font-semibold text-black mb-2">Q2 2025 (3 months)</p>
              <ul className="text-xs text-black/60 space-y-1">
                <li>🇪🇺 EU High-Risk Deadline</li>
                <li>🇨🇦 Canada AIDA Rolling Out</li>
                <li>🌍 Middle East Framework</li>
              </ul>
            </div>
            <div className="card-light p-4 text-center">
              <p className="text-sm font-semibold text-black mb-2">Q4 2025 (9 months)</p>
              <ul className="text-xs text-black/60 space-y-1">
                <li>🇬🇧 UK AI Bill Enforcement</li>
                <li>🇺🇸 State Compliance Deadline</li>
                <li>🌍 Middle East Enforcement</li>
              </ul>
            </div>
            <div className="card-light p-4 text-center">
              <p className="text-sm font-semibold text-black mb-2">2026+ (Ongoing)</p>
              <ul className="text-xs text-black/60 space-y-1">
                <li>🇧🇷 Brazil AI Law</li>
                <li>🌐 Global Enforcement Escalates</li>
                <li>✓ 10 Jurisdictions Covered</li>
              </ul>
            </div>
          </div>
          
          <p className="text-black/60 mb-6 max-w-2xl mx-auto">
            <strong>Global operations require multi-jurisdictional compliance.</strong> Organizations that establish governance frameworks NOW will have competitive advantage across EU, UK, US, Canada, Singapore, China, India, Middle East, and Brazil.
          </p>
          <button 
            onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
            className="bg-black text-white px-8 py-4 rounded-full font-medium hover:bg-black/90 transition-colors"
            data-testid="timeline-cta"
          >
            Start Your Global Compliance Journey
          </button>
        </motion.div>
      </div>
    </section>
  );
};

// Governance Section
const GovernanceSection = () => {
  const features = [
    { icon: Shield, title: 'Risk Management System', desc: 'Identify, assess, mitigate AI risks. Risk register. Mitigation tracking. Executive dashboards. Quarterly reviews.' },
    { icon: Users, title: 'AI Governance Board', desc: 'Executive oversight structure. Roles & responsibilities defined. Decision authority clear. Meeting cadence established.' },
    { icon: FileText, title: 'Data Governance', desc: 'Data classification. Quality standards. Provenance tracking. Lineage documentation. Access controls. Retention policies.' },
    { icon: Link2, title: 'Vendor Management', desc: 'Vetting (SOC 2, security certs). Data processing agreements. SLAs negotiated. Incident response requirements.' },
    { icon: BookOpen, title: 'Documentation', desc: 'Technical specifications. Model cards. Data sheets. Risk assessments. Implementation guides. All audit-ready.' },
    { icon: RefreshCw, title: 'Continuous Improvement', desc: 'Regular reviews. Metric tracking. Incident learning. Policy updates. Training refreshes. ROI optimization.' }
  ];

  return (
    <section id="governance" className="section-light py-32" data-testid="governance-section">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full bg-black/5 text-black/60 text-sm font-medium mb-6">
            Governance Framework
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">
            Enterprise-Grade AI Governance
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-xl text-black/50 max-w-3xl mx-auto">
            Risk management, decision frameworks, board structures, organizational design
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={fadeInUp}
              className="card-light p-8 group"
              data-testid={`governance-${index}`}
            >
              <div className="w-14 h-14 rounded-2xl bg-black/5 flex items-center justify-center mb-6 group-hover:bg-[#D4A574]/10 transition-colors">
                <feature.icon className="w-7 h-7 text-black/70 group-hover:text-[#D4A574] transition-colors" />
              </div>
              <h3 className="font-semibold text-xl mb-3">{feature.title}</h3>
              <p className="text-black/50 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Academy Section
const AcademySection = () => {
  const certifications = [
    { 
      icon: BookOpen,
      title: 'AI Readiness Certified', 
      price: '€249', 
      renewal: '€99/year', 
      duration: '4-week course', 
      description: 'Perfect for leaders evaluating AI potential',
      features: ['AI fundamentals', 'Readiness assessment frameworks', 'Organizational preparation', 'ROI justification', 'Digital badge', 'LinkedIn integration'] 
    },
    { 
      icon: GraduationCap,
      title: 'AI Governance Professional', 
      price: '€499', 
      renewal: '€149/year', 
      duration: '8-week advanced', 
      description: 'For governance and compliance professionals',
      features: ['Governance frameworks', 'Risk management', 'EU AI Act, HIPAA, GDPR', 'Audit procedures', 'Board-level decisions', 'Professional credential'], 
      featured: true 
    },
    { 
      icon: Award,
      title: 'AI Transformation Executive', 
      price: '€799', 
      renewal: '€249/year', 
      duration: '12-week executive', 
      description: 'For C-suite and board members',
      features: ['C-suite strategy', 'Organizational design', 'Change management', 'Board oversight', 'Stakeholder communication', 'Executive credential'] 
    }
  ];

  const additionalPrograms = [
    {
      icon: Target,
      title: 'Academy Pass',
      price: '€99/month',
      altPrice: '€999/year (save €189)',
      description: 'Unlimited access to ALL academy content',
      features: ['All courses included', 'Monthly new content', 'Certification exams', 'Community access']
    },
    {
      icon: Building2,
      title: 'Academy Enterprise',
      price: '€5K/year for 50 users',
      altPrice: 'Additional users €100/each',
      description: 'Perfect for organizations scaling AI skills',
      features: ['Up to 50 users', 'Custom training paths', 'Admin dashboard', 'Performance tracking', 'Certification management']
    },
    {
      icon: Layers,
      title: '20+ Academy Modules',
      price: 'Included',
      altPrice: 'With any program',
      description: 'Comprehensive AI curriculum',
      features: ['Videos & interactive content', 'Quizzes & assessments', 'Downloadable resources', 'Industry-specific applications']
    }
  ];

  return (
    <section id="academy" className="section-dark py-32" data-testid="academy-section">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full glass text-[#D4A574] text-sm font-medium mb-6">
            Learn & Grow
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">
            Nuria Labs Academy
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-xl text-white/50 max-w-3xl mx-auto">
            20+ modules across 3 certification programs. Train your team. Build certified talent. Create industry standards.
          </motion.p>
        </motion.div>

        {/* Main Certifications */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
        >
          {certifications.map((program, index) => (
            <motion.div
              key={program.title}
              variants={fadeInUp}
              className={`card-dark p-8 relative ${program.featured ? 'border-[#D4A574] glow-gold' : ''}`}
              data-testid={`academy-cert-${index}`}
            >
              {program.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#D4A574] text-black text-xs font-bold rounded-full">
                  MOST POPULAR
                </div>
              )}
              <div className="text-center mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#D4A574]/10 flex items-center justify-center mx-auto mb-4">
                  <program.icon className="w-6 h-6 text-[#D4A574]" />
                </div>
                <h3 className="font-semibold text-xl mb-2">{program.title}</h3>
                <div className="text-3xl font-bold gold-text">{program.price}</div>
                <div className="text-sm text-white/40">{program.renewal} renewal</div>
                <div className="text-sm text-white/60 mt-2">{program.duration}</div>
                <p className="text-xs text-white/40 mt-2">{program.description}</p>
              </div>
              <ul className="space-y-3">
                {program.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-white/70 text-sm">
                    <CheckCircle className="w-4 h-4 text-[#D4A574] flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`w-full mt-6 py-3 rounded-full font-medium transition-all ${
                program.featured ? 'btn-gold' : 'btn-secondary'
              }`}>
                Enroll Now
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Programs */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {additionalPrograms.map((program, index) => (
            <motion.div
              key={program.title}
              variants={fadeInUp}
              className="card-dark p-6 border-white/5"
              data-testid={`academy-extra-${index}`}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#D4A574]/10 flex items-center justify-center flex-shrink-0">
                  <program.icon className="w-5 h-5 text-[#D4A574]" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-lg mb-1">{program.title}</h4>
                  <div className="text-[#D4A574] font-bold">{program.price}</div>
                  <div className="text-xs text-white/40">{program.altPrice}</div>
                  <p className="text-sm text-white/50 mt-2 mb-3">{program.description}</p>
                  <ul className="space-y-1">
                    {program.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-white/60 text-xs">
                        <CheckCircle className="w-3 h-3 text-[#D4A574]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Academy Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-white/10"
        >
          {[
            { value: '20+', label: 'Modules covering all AI topics' },
            { value: '3', label: 'Certification programs' },
            { value: '100%', label: 'Self-paced learning' },
            { value: '24/7', label: 'Access anytime, anywhere' }
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold gold-text mb-1">{stat.value}</div>
              <div className="text-sm text-white/50">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// ROI Calculator Section
const ROICalculatorSection = () => {
  const [companySize, setCompanySize] = useState('500-1000');
  const [revenue, setRevenue] = useState('50-100');
  const [aiSpend, setAiSpend] = useState('100-500');

  const calculateROI = () => {
    const sizeMultiplier = {
      '100-500': 0.8,
      '500-1000': 1,
      '1000-5000': 1.5,
      '5000+': 2
    };
    const revenueMultiplier = {
      '10-50': 0.8,
      '50-100': 1,
      '100-500': 1.5,
      '500+': 2
    };
    const spendMultiplier = {
      '0-100': 0.5,
      '100-500': 1,
      '500-1000': 1.5,
      '1000+': 2
    };

    const base = 150000;
    const savings = Math.round(base * sizeMultiplier[companySize] * revenueMultiplier[revenue] * spendMultiplier[aiSpend]);
    const investment = 40000;
    const netROI = savings - investment;
    const roiPercent = Math.round((netROI / investment) * 100);

    return { savings, investment, netROI, roiPercent };
  };

  const roi = calculateROI();

  return (
    <section id="roi-calculator" className="section-gray py-32" data-testid="roi-calculator-section">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full bg-black/5 text-black/60 text-sm font-medium mb-6">
            Calculate Your Value
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-semibold tracking-tight mb-6 text-black">
            ROI Calculator
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-xl text-black/50 max-w-3xl mx-auto">
            See your potential savings and ROI with Nuria Labs
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="card-light p-8 md:p-12">
            {/* Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div>
                <label className="block text-sm font-medium text-black/60 mb-2">Company Size</label>
                <select 
                  value={companySize}
                  onChange={(e) => setCompanySize(e.target.value)}
                  className="w-full p-4 rounded-xl border border-black/10 bg-white focus:outline-none focus:border-[#D4A574] text-black"
                  data-testid="roi-company-size"
                >
                  <option value="100-500">100-500 employees</option>
                  <option value="500-1000">500-1,000 employees</option>
                  <option value="1000-5000">1,000-5,000 employees</option>
                  <option value="5000+">5,000+ employees</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-black/60 mb-2">Annual Revenue</label>
                <select 
                  value={revenue}
                  onChange={(e) => setRevenue(e.target.value)}
                  className="w-full p-4 rounded-xl border border-black/10 bg-white focus:outline-none focus:border-[#D4A574] text-black"
                  data-testid="roi-revenue"
                >
                  <option value="10-50">€10M - €50M</option>
                  <option value="50-100">€50M - €100M</option>
                  <option value="100-500">€100M - €500M</option>
                  <option value="500+">€500M+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-black/60 mb-2">Current AI Spend</label>
                <select 
                  value={aiSpend}
                  onChange={(e) => setAiSpend(e.target.value)}
                  className="w-full p-4 rounded-xl border border-black/10 bg-white focus:outline-none focus:border-[#D4A574] text-black"
                  data-testid="roi-ai-spend"
                >
                  <option value="0-100">€0 - €100K</option>
                  <option value="100-500">€100K - €500K</option>
                  <option value="500-1000">€500K - €1M</option>
                  <option value="1000+">€1M+</option>
                </select>
              </div>
            </div>

            {/* Results */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 bg-black/5 rounded-2xl">
              <div className="text-center">
                <div className="text-sm text-black/50 mb-1">Year 1 Savings</div>
                <div className="text-2xl md:text-3xl font-bold text-black" data-testid="roi-savings">€{roi.savings.toLocaleString()}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-black/50 mb-1">Investment</div>
                <div className="text-2xl md:text-3xl font-bold text-black">€{roi.investment.toLocaleString()}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-black/50 mb-1">Net ROI</div>
                <div className="text-2xl md:text-3xl font-bold text-green-600" data-testid="roi-net">€{roi.netROI.toLocaleString()}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-black/50 mb-1">ROI %</div>
                <div className="text-2xl md:text-3xl font-bold gold-text" data-testid="roi-percent">{roi.roiPercent}%</div>
              </div>
            </div>

            {/* Payback */}
            <div className="mt-8 p-6 bg-[#D4A574]/10 rounded-2xl text-center">
              <TrendingUp className="w-8 h-8 text-[#D4A574] mx-auto mb-2" />
              <p className="text-black/70">
                <strong>Payback Period:</strong> Nuria Labs typically pays for itself within <span className="gold-text font-bold">3-4 months</span>
              </p>
            </div>

            <div className="mt-8 text-center">
              <button 
                onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
                className="bg-black text-white px-8 py-4 rounded-full font-medium hover:bg-black/90 transition-colors"
                data-testid="roi-cta"
              >
                Get Detailed ROI Analysis
              </button>
              <p className="text-sm text-black/40 mt-4">
                This calculator uses industry benchmarks. Contact our team for a custom analysis.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Pricing Section
const PricingSection = () => {
  const tiers = [
    {
      name: 'Startup',
      price: '€5K',
      period: 'one-time',
      features: [
        'Free AI readiness assessment',
        'AI Readiness Toolkit',
        '1 certification course (€249 value)',
        '4-week implementation',
        '3 months free software trial'
      ],
      cta: 'Get Started'
    },
    {
      name: 'Growth',
      price: '€40K',
      period: 'one-time',
      features: [
        'All 3 toolkits included',
        '3 certification courses (full academy)',
        '8-week guided implementation',
        '6 months software subscription',
        'Dedicated account manager',
        '€100K+ ROI guarantee'
      ],
      featured: true,
      cta: 'Start Growing'
    },
    {
      name: 'Enterprise',
      price: '€150K',
      period: 'one-time',
      features: [
        'Customized all toolkits',
        'Full certification programs',
        '12-week full implementation',
        '12 months software + white-label',
        'Dedicated team + 24/7 support',
        '99.999% uptime SLA with refund'
      ],
      cta: 'Contact Sales'
    }
  ];

  return (
    <section id="pricing" className="section-dark py-32" data-testid="pricing-section">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full glass text-[#D4A574] text-sm font-medium mb-6">
            Investment
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">
            Transparent Pricing
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-xl text-white/50 max-w-3xl mx-auto">
            From startups to enterprises
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              variants={fadeInUp}
              className={`card-dark p-8 relative ${tier.featured ? 'border-[#D4A574] glow-gold' : ''}`}
              data-testid={`pricing-${tier.name.toLowerCase()}`}
            >
              {tier.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#D4A574] text-black text-xs font-bold rounded-full">
                  MOST POPULAR
                </div>
              )}
              <div className="text-center mb-8">
                <h3 className="font-semibold text-xl mb-4">{tier.name}</h3>
                <div className="text-4xl font-bold gold-text mb-1">{tier.price}</div>
                <div className="text-sm text-white/40">{tier.period}</div>
              </div>
              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-white/70">
                    <CheckCircle className="w-5 h-5 text-[#D4A574] flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
                className={`w-full py-4 rounded-full font-medium transition-all ${
                  tier.featured ? 'btn-gold' : 'btn-secondary'
                }`}
              >
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* Premium Tier */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card-dark p-8 md:p-12 border-[#D4A574]/30"
        >
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <span className="text-[#D4A574] text-sm font-medium">Premium + Custom</span>
              <h3 className="text-3xl font-bold mt-2 mb-6">Enterprise Scale</h3>
              <div className="space-y-6">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-3xl font-bold gold-text">€500K+</span>
                  <p className="text-white/70 mt-2">Multi-department AI transformation with complete organizational restructuring</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-3xl font-bold gold-text">€1M+</span>
                  <p className="text-white/70 mt-2">Global enterprise AI ecosystem spanning 50+ countries with dedicated research labs</p>
                </div>
              </div>
            </div>
            <div>
              <p className="text-white/50 mb-4">Includes:</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Dedicated C-suite advisory board',
                  'Custom research & development',
                  'Global deployment across regions',
                  'Strategic partnership program',
                  '24/7 executive hotline',
                  'Proprietary IP & white-label',
                  'Board-level governance integration',
                  'Government regulatory relationships'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-white/70 text-sm">
                    <CheckCircle className="w-4 h-4 text-[#D4A574]" />
                    {item}
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
                className="btn-gold mt-8"
              >
                Contact Sales
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Results Section
const ResultsSection = () => {
  const cases = [
    { category: 'Financial Services', title: 'Compliance Audit Ready in 24 Hours', stat: '€500K', context: 'audit cost savings through automated compliance' },
    { category: 'Healthcare', title: 'HIPAA Compliance Automated', stat: '€2.8M', context: 'annual savings from automated processing' },
    { category: 'Technology', title: 'AI Governance Framework Deployed', stat: '12 weeks', context: 'from assessment to full governance' },
    { category: 'Government', title: 'EU AI Act Ready', stat: '100%', context: 'compliance across all high-risk AI apps' },
    { category: 'Enterprise', title: 'Security & Business Continuity', stat: '99.999%', context: 'uptime with multi-region failover' },
    { category: 'Organization-Wide', title: 'Workforce Certification', stat: '2000+', context: 'employees certified in AI governance' }
  ];

  return (
    <section id="results" className="section-gray py-32" data-testid="results-section">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full bg-black/5 text-black/60 text-sm font-medium mb-6">
            Proven Impact
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-semibold tracking-tight mb-6 text-black">
            Real Results
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-xl text-black/50 max-w-3xl mx-auto">
            Companies transforming with Nuria Labs
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {cases.map((caseItem, index) => (
            <motion.div
              key={caseItem.title}
              variants={fadeInUp}
              className="card-light p-8 group"
              data-testid={`result-${index}`}
            >
              <span className="text-sm text-[#D4A574] font-medium">{caseItem.category}</span>
              <h3 className="font-semibold text-xl mt-2 mb-4 text-black">{caseItem.title}</h3>
              <div className="text-4xl font-bold gold-text mb-2">{caseItem.stat}</div>
              <p className="text-black/50">{caseItem.context}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    interest: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          phone: formData.phone || null,
          company: formData.company,
          interest: formData.interest,
          message: formData.message || null,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      setSubmitStatus('success');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        company: '',
        interest: '',
        message: ''
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-dark py-32" data-testid="contact-section">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full glass text-[#D4A574] text-sm font-medium mb-6">
            Begin Your Transformation
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">
            Let's Build Your AI Strategy
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-xl text-white/50 max-w-3xl mx-auto">
            Our team is ready to assess your opportunities and design a custom solution
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* Success Message */}
            {submitStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-green-500/10 border border-green-500/30 rounded-xl text-green-400 flex items-center gap-3"
              >
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
                <span>Thank you! We'll respond within 24 hours.</span>
              </motion.div>
            )}

            {/* Error Message */}
            {submitStatus === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 flex items-center gap-3"
              >
                <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                <span>Something went wrong. Please try again.</span>
              </motion.div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="input-dark"
                value={formData.firstName}
                onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                required
                disabled={isSubmitting}
                data-testid="contact-first-name"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="input-dark"
                value={formData.lastName}
                onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                required
                disabled={isSubmitting}
                data-testid="contact-last-name"
              />
            </div>
            <input
              type="email"
              placeholder="Work Email"
              className="input-dark"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
              disabled={isSubmitting}
              data-testid="contact-email"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="input-dark"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              disabled={isSubmitting}
              data-testid="contact-phone"
            />
            <input
              type="text"
              placeholder="Company Name"
              className="input-dark"
              value={formData.company}
              onChange={(e) => setFormData({...formData, company: e.target.value})}
              required
              disabled={isSubmitting}
              data-testid="contact-company"
            />
            <select
              className="input-dark"
              value={formData.interest}
              onChange={(e) => setFormData({...formData, interest: e.target.value})}
              required
              disabled={isSubmitting}
              data-testid="contact-interest"
            >
              <option value="">Primary Interest</option>
              <option value="governance">AI Governance</option>
              <option value="assessment">AI Readiness Assessment</option>
              <option value="change">Change Management</option>
              <option value="compliance">Compliance & Security</option>
              <option value="academy">Academy & Training</option>
              <option value="custom">Custom Solution</option>
            </select>
            <textarea
              placeholder="Tell us about your AI challenges and goals"
              className="input-dark min-h-[120px] resize-none"
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              disabled={isSubmitting}
              data-testid="contact-message"
            />
            <button 
              type="submit" 
              className="btn-gold w-full flex items-center justify-center gap-2" 
              disabled={isSubmitting}
              data-testid="contact-submit"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Request Consultation'
              )}
            </button>
            <p className="text-sm text-white/40 text-center">We'll respond within 24 hours</p>
          </motion.form>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="card-dark p-8">
              <h3 className="font-semibold text-xl mb-6">Global Headquarters</h3>
              <div className="flex items-start gap-4 text-white/60">
                <MapPin className="w-5 h-5 text-[#D4A574] flex-shrink-0 mt-1" />
                <div>
                  <p>Rue Honore Longtin 76</p>
                  <p>1090 Brussels</p>
                  <p>Belgium 🇧🇪</p>
                </div>
              </div>
            </div>

            <div className="card-dark p-8">
              <h3 className="font-semibold text-xl mb-6">Get In Touch</h3>
              <div className="space-y-4">
                <a href="mailto:info@nurialabs.com" className="flex items-center gap-4 text-white/60 hover:text-[#D4A574] transition-colors">
                  <Mail className="w-5 h-5 text-[#D4A574]" />
                  <span>info@nurialabs.com</span>
                </a>
                <a href="tel:+32485264181" className="flex items-center gap-4 text-white/60 hover:text-[#D4A574] transition-colors">
                  <Phone className="w-5 h-5 text-[#D4A574]" />
                  <span>+32 485 264 181</span>
                </a>
                <a href="https://www.nurialabs.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-white/60 hover:text-[#D4A574] transition-colors">
                  <Globe className="w-5 h-5 text-[#D4A574]" />
                  <span>www.nurialabs.com</span>
                </a>
                <div className="flex items-center gap-4 text-white/60">
                  <Clock className="w-5 h-5 text-[#D4A574]" />
                  <div>
                    <p>Monday–Friday: 9:00–18:00 CET</p>
                    <p className="text-sm">24/7 Support: Enterprise clients</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-dark p-8">
              <h3 className="font-semibold text-xl mb-4">Partnerships</h3>
              <p className="text-white/60 mb-4">Interested in partnerships, integrations, or reseller opportunities?</p>
              <a href="mailto:partners@nurialabs.com" className="text-[#D4A574] hover:underline">
                partners@nurialabs.com
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="section-dark py-16 border-t border-white/10" data-testid="footer">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Logo & Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <NuriaLogo size={48} />
              <div>
                <div className="font-semibold text-lg">NURIA LABS</div>
                <div className="text-sm text-white/40 accent-font">Architecture of Intent</div>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              The All-In-One AI Solution for enterprise transformation, governance, and EU AI Act compliance.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Platform</h4>
            <ul className="space-y-2 text-white/50 text-sm">
              <li><a href="#vault" className="hover:text-[#D4A574] transition-colors">The Vault™</a></li>
              <li><a href="#solutions" className="hover:text-[#D4A574] transition-colors">12 Integrated Layers</a></li>
              <li><a href="#compliance" className="hover:text-[#D4A574] transition-colors">Compliance Coverage</a></li>
              <li><a href="#governance" className="hover:text-[#D4A574] transition-colors">Governance Framework</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Resources</h4>
            <ul className="space-y-2 text-white/50 text-sm">
              <li><a href="#academy" className="hover:text-[#D4A574] transition-colors">Academy</a></li>
              <li><a href="#timeline" className="hover:text-[#D4A574] transition-colors">Regulatory Timeline</a></li>
              <li><a href="#roi-calculator" className="hover:text-[#D4A574] transition-colors">ROI Calculator</a></li>
              <li><a href="#pricing" className="hover:text-[#D4A574] transition-colors">Pricing</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Contact</h4>
            <ul className="space-y-3 text-white/50 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D4A574] flex-shrink-0 mt-0.5" />
                <span>Rue Honore Longtin 76<br />1090 Brussels, Belgium</span>
              </li>
              <li>
                <a href="mailto:info@nurialabs.com" className="flex items-center gap-2 hover:text-[#D4A574] transition-colors">
                  <Mail className="w-4 h-4 text-[#D4A574]" />
                  info@nurialabs.com
                </a>
              </li>
              <li>
                <a href="tel:+32485264181" className="flex items-center gap-2 hover:text-[#D4A574] transition-colors">
                  <Phone className="w-4 h-4 text-[#D4A574]" />
                  +32 485 264 181
                </a>
              </li>
              <li>
                <a href="https://www.nurialabs.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#D4A574] transition-colors">
                  <Globe className="w-4 h-4 text-[#D4A574]" />
                  www.nurialabs.com
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="mt-6 pt-4 border-t border-white/10">
              <p className="text-white/40 text-xs mb-3">Follow Us</p>
              <div className="flex items-center gap-3">
                <a 
                  href="https://www.linkedin.com/company/nurialabs" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#D4A574] hover:border-[#D4A574]/30 transition-all"
                  data-testid="social-linkedin"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href="https://x.com/nurialabs" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#D4A574] hover:border-[#D4A574]/30 transition-all"
                  data-testid="social-x"
                  aria-label="X (Twitter)"
                >
                  <XIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-white/40 text-sm">
            © 2025 Nuria Labs. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-white/40 text-sm">
            <span className="text-white/60">Safe • Compliant • R.O.I. Guaranteed</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
function App() {
  return (
    <div className="App">
      {/* Noise Overlay */}
      <div className="noise-overlay" />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Floating CTA */}
      <FloatingCTA />

      {/* Main Content */}
      <main>
        <HeroSection />
        <TrustBadgesSection />
        <VaultSection />
        <SolutionsSection />
        <ComplianceSection />
        <TimelineSection />
        <GovernanceSection />
        <AcademySection />
        <ROICalculatorSection />
        <PricingSection />
        <TestimonialsSection />
        <ResultsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
