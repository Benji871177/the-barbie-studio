import { motion } from "motion/react";
import { ArrowRight, Star, GraduationCap, ShoppingBag, Users, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  const services = [
    {
      title: "Skin Care Artistry",
      desc: "Deep Cleanse · Anti Wrinkle · Dermaplaning",
      image: "https://www.revivewellnessspasa.co.za/wp-content/uploads/2020/02/Facial-Collection.jpg",
      tag: "Self Care"
    },
    {
      title: "Lash Artistry",
      desc: "Lash Extensions · Lash Lift & Tint",
      image: "https://cdn1.treatwell.net/images/view/v2.i8303550.w1280.h800.xBF0801A4/",
      tag: "Most Popular"
    },
    {
      title: "Brow Artistry",
      desc: "PMU Brows · Lamination · Shaping",
      image: "https://cdn1.treatwell.net/images/view/v2.i8303609.w1280.h800.x8AD03C6A/",
      tag: "Trending"
    }
  ];

  return (
    <div className="space-y-32">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80&w=2000" 
            alt="The Barbie Studio Interior" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-blush text-brand-deep text-xs font-bold tracking-widest uppercase">
              <Star size={14} fill="currentColor" />
              Cape Town's Premier Artistry
            </div>
            <h1 className="text-6xl md:text-8xl font-serif text-brand-black leading-[1.1]">
              Where Beauty <br />
              <span className="italic text-brand-pink underline decoration-brand-blush underline-offset-8">Becomes Art</span>
            </h1>
            <p className="text-xl text-brand-black/70 max-w-lg leading-relaxed font-light">
              From stunning lash extensions to precision brow artistry — every service is crafted with care to help you look and feel your absolute best.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                href="https://wa.me/27622114004?text=I%20would%20like%20to%20book%20an%20appointment"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-pink text-white px-8 py-5 rounded-full text-sm font-bold tracking-widest hover:bg-brand-black hover:scale-105 active:scale-95 transition-all shadow-xl shadow-brand-black/10 text-center"
              >
                BOOK AN APPOINTMENT
              </a>
              <Link to="/services" className="bg-white border-2 border-brand-pink text-brand-pink px-8 py-5 rounded-full text-sm font-bold tracking-widest hover:bg-brand-black hover:text-white hover:scale-105 active:scale-95 transition-all text-center">
                EXPLORE SERVICES
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative hidden lg:block"
          >
            <div className="aspect-[4/5] rounded-[100px] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700">
               <img 
                src="https://i.imgur.com/PliQXNh.jpg" 
                alt="The Barbie Studio Artistry Preview" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-brand-pink/20 rounded-full blur-3xl z-[-1]" />
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-blush rounded-full blur-3xl z-[-1]" />
          </motion.div>
        </div>
      </section>

      {/* Popular Services Grid */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-4xl md:text-5xl">Beauty Services & Treatments</h2>
          <div className="w-24 h-1 bg-brand-pink mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-6 shadow-lg shadow-brand-black/5 bg-white">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold tracking-widest uppercase text-brand-black">
                  {service.tag}
                </div>
              </div>
              <h3 className="text-2xl mb-2">{service.title}</h3>
              <p className="text-brand-black/60 text-sm mb-4">{service.desc}</p>
              <Link to="/services" className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-brand-pink/20 text-xs font-bold tracking-widest uppercase hover:bg-brand-pink hover:text-white hover:border-brand-pink transition-all duration-300 group/btn">
                Learn More 
                <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Treatment: Powdered Brow */}
      <section className="bg-brand-blush/30 py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 space-y-8">
            <div className="text-brand-deep font-bold tracking-widest uppercase text-sm">Featured Treatment</div>
            <h2 className="text-4xl md:text-6xl font-serif leading-tight">
              PMU Brow Artistry <br /> 
              <span className="text-brand-pink italic">Permanent Elegance</span>
            </h2>
            <p className="text-brand-black/70 leading-relaxed font-light text-lg">
              Achieve beautifully defined, naturally filled brows that last. Our Semi-Permanent PMU technique is perfect for those seeking a polished, effortless look every single day.
            </p>
            
            <div className="space-y-4 pt-4">
              <h4 className="font-serif text-xl font-bold text-brand-deep">The Art of PMU Brows</h4>
              {[
                "Semi-Permanent: Wake up with perfect brows every morning",
                "Natural Artistry: Mimics the appearance of soft brow powder",
                "Precision Expert: Tailored to your unique facial harmony",
                "Long-Lasting: Investment in your daily confidence"
              ].map(item => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-brand-pink mt-1 shrink-0" />
                  <span className="text-brand-black/80">{item}</span>
                </div>
              ))}
            </div>

            <a 
              href="https://wa.me/27622114004?text=I%20am%20interested%20in%20PMU%20Brow%20Artistry%20-%20Permanent%20Elegance"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-brand-pink text-white px-10 py-5 rounded-full text-sm font-bold tracking-widest hover:bg-brand-black hover:scale-105 active:scale-95 transition-all shadow-lg shadow-brand-pink/20"
            >
              BOOK A CONSULTATION
            </a>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative group">
              <div className="aspect-square rounded-[40px] overflow-hidden shadow-2xl z-10 relative">
                <img 
                  src="https://i.imgur.com/1pY1MVj.jpg" 
                  alt="Permanent Elegance Brow Artistry" 
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -inset-4 border-2 border-brand-pink rounded-[40px] z-0 translate-x-4 translate-y-4" />
            </div>
          </div>
        </div>
      </section>

      {/* Beauty Education Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-brand-black rounded-[60px] p-12 md:p-24 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-pink/10 blur-3xl rounded-full" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div className="flex items-center gap-4 text-brand-pink">
                <div className="w-12 h-[1px] bg-brand-pink" />
                <span className="text-xs font-bold tracking-[0.3em] uppercase">Beauty Education</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-serif">Launch Your <br /> Beauty Career</h2>
              <p className="text-white/70 text-lg font-light leading-relaxed">
                The Barbie Studios is more than a salon — it's a training hub dedicated to empowering the next generation of beauty professionals.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-8">
                <div>
                  <div className="text-brand-pink text-4xl font-serif mb-2">100%</div>
                  <div className="text-xs font-bold tracking-widest uppercase text-white/50">Hands-On Training</div>
                </div>
                <div>
                  <div className="text-brand-pink text-4xl font-serif mb-2">Small</div>
                  <div className="text-xs font-bold tracking-widest uppercase text-white/50">Groups Personalized Attention</div>
                </div>
              </div>
            </div>

            <div className="space-y-8 bg-white/5 p-10 rounded-3xl border border-white/10 backdrop-blur-sm">
              <h4 className="text-xl font-serif font-bold">Professional Certification Programs</h4>
              <ul className="space-y-4 text-white/80">
                <li className="flex gap-3 items-center"><GraduationCap size={18} className="text-brand-pink" /> Classic, Hybrid & Volume Lash Extensions</li>
                <li className="flex gap-3 items-center"><GraduationCap size={18} className="text-brand-pink" /> Brow Shaping, Tinting & Lamination</li>
                <li className="flex gap-3 items-center"><GraduationCap size={18} className="text-brand-pink" /> Lash Lift & Tint Certification</li>
                <li className="flex gap-3 items-center"><GraduationCap size={18} className="text-brand-pink" /> Business Setup & Branding</li>
              </ul>
              <a 
                href="https://wa.me/27622114004?text=I%20am%20interested%20in%20the%20beauty%20training%20certification%20programs"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center w-full bg-brand-pink text-white py-5 rounded-full font-bold tracking-widest hover:bg-brand-black hover:scale-[1.02] active:scale-95 transition-all"
              >
                ENQUIRE ABOUT TRAINING
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-brand-black py-32 text-white text-center px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-brand-pink text-7xl font-serif">"</div>
          <p className="text-2xl md:text-4xl font-serif leading-relaxed italic px-4">
            "Sarah-Jane is absolutely incredible! My lash extensions look so natural and beautiful. I get compliments everywhere I go. The studio is clean, professional, and so welcoming. I won't go anywhere else!"
          </p>
          <div className="space-y-2">
            <div className="text-xl font-bold font-serif">Amahle Dlamini</div>
            <div className="text-brand-pink text-xs tracking-widest uppercase">Volume Lash Extensions • Cape Town</div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-6 pb-40">
        <div className="bg-brand-pink rounded-[60px] p-20 text-center space-y-8 shadow-2xl shadow-brand-pink/20">
          <h2 className="text-5xl md:text-7xl font-serif text-white">Ready to Shine?</h2>
          <p className="text-white/90 text-lg max-w-xl mx-auto">
            Book your session today and discover why The Barbie Studio is the top choice for beauty artistry in Cape Town.
          </p>
          <div className="pt-8">
            <a 
              href="https://wa.me/27622114004?text=I%20would%20like%20to%20book%20an%20appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-brand-pink text-white px-12 py-6 rounded-full font-bold tracking-widest hover:bg-brand-black hover:scale-110 hover:shadow-2xl active:scale-95 transition-all"
            >
              BOOK YOUR APPOINTMENT NOW
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
