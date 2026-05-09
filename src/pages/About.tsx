import { motion } from "motion/react";

export default function About() {
  return (
    <div className="pb-40">
      <header className="relative py-40 px-6 text-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80&w=2000" 
            alt="Studio Background" 
            className="w-full h-full object-cover opacity-10"
            referrerPolicy="no-referrer"
          />
        </div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto relative z-10 space-y-8"
        >
          <div className="text-brand-pink font-bold tracking-[0.4em] uppercase text-xs">Our Founder</div>
          <h1 className="text-6xl md:text-8xl font-serif">Sarah-Jane <br /> Santa Maria</h1>
          <p className="text-brand-black/60 text-xl font-light leading-relaxed italic">
            "Beauty is not just about aesthetics; it's about the confidence that radiates when a woman knows her worth."
          </p>
        </motion.div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-8">
          <h2 className="text-4xl font-serif">The Barbie Studios Story</h2>
          <p className="text-brand-black/70 leading-relaxed font-light text-lg">
            What started as a small, passionate project in the heart of Cape Town has blossomed into a movement. I founded The Barbie Studio with a single, unwavering vision: to create a sanctuary where artistry meets empowerment.
          </p>
          <p className="text-brand-black/70 leading-relaxed font-light">
            My approach is defined by a deep-seated elegance and a unique eye for beauty that transcends the ordinary. I believe that every face is a canvas, and my passion lies in identifying and enhancing the delicate nuances that make you uniquely you. When you step into my studio, you're not just receiving a service; you're experiencing a standard of professional excellence where precision is non-negotiable and your confidence is the ultimate masterpiece.
          </p>
          <div className="grid grid-cols-2 gap-10 pt-8">
            <div>
              <div className="text-4xl font-serif text-brand-pink mb-2">10k+</div>
              <div className="text-[10px] uppercase font-bold tracking-widest text-brand-black/40">Clients Served</div>
            </div>
            <div>
              <div className="text-4xl font-serif text-brand-pink mb-2">500+</div>
              <div className="text-[10px] uppercase font-bold tracking-widest text-brand-black/40">Students Certified</div>
            </div>
          </div>
        </div>
        <div className="relative">
          <img 
            src="https://i.imgur.com/pUcpQdw.jpg" 
            alt="Sarah-Jane in the studio" 
            className="w-full aspect-square object-cover rounded-[100px] shadow-2xl relative z-10"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -inset-10 bg-brand-blush rounded-full blur-[100px] z-0 opacity-50" />
        </div>
      </section>

      <section className="bg-brand-black text-white py-32 mt-32 px-6 overflow-hidden relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-20 relative z-10">
          <div className="space-y-4">
            <h4 className="text-5xl font-serif text-brand-pink opacity-20">01</h4>
            <h3 className="text-2xl font-serif">The Artistry</h3>
            <p className="text-white/50 font-light leading-relaxed">
              We don't do "cookie-cutter" beauty. Each set of lashes is mapped specifically to your eye shape.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-5xl font-serif text-brand-pink opacity-20">02</h4>
            <h3 className="text-2xl font-serif">The Mentorship</h3>
            <p className="text-white/50 font-light leading-relaxed">
              Uplifting the community by sharing the secrets to business success in the beauty world.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-5xl font-serif text-brand-pink opacity-20">03</h4>
            <h3 className="text-2xl font-serif">The Movement</h3>
            <p className="text-white/50 font-light leading-relaxed">
              Building a sisterhood of confident, independent beauty entrepreneurs through education.
            </p>
          </div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-serif text-white/5 whitespace-nowrap z-0 select-none">
          EMPOWERMENT
        </div>
      </section>
    </div>
  );
}
