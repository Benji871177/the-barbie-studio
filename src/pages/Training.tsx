import { motion } from "motion/react";
import { GraduationCap, Award, BookOpen, Users2, Briefcase } from "lucide-react";

export default function Training() {
  const steps = [
    { title: "Theoretical Base", desc: "Understanding anatomy, hygiene, and product chemistry.", icon: BookOpen },
    { title: "Hands-on Practice", desc: "Mastering isolation and placement techniques on real models.", icon: GraduationCap },
    { title: "Business Strategy", desc: "Learning how to price, market, and retain premium clients.", icon: Briefcase },
    { title: "Advanced Artistry", desc: "Styling mapping and advanced hybrid/volume techniques.", icon: Award },
  ];

  return (
    <div className="pb-40">
      <header className="bg-brand-black text-white py-40 text-center px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-brand-pink/5 blur-3xl rounded-full" />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-4xl mx-auto relative z-10 space-y-8"
        >
          <div className="text-brand-pink font-bold tracking-[0.4em] uppercase text-xs">The Academy</div>
          <h1 className="text-6xl md:text-8xl font-serif">Launch Your Beauty Career</h1>
          <p className="text-white/60 text-xl font-light leading-relaxed max-w-2xl mx-auto">
            The Barbie Studios is more than a salon — it's a training hub dedicated to empowering the next generation of beauty professionals.
          </p>
          <a 
            href="https://wa.me/27622114004?text=I%20am%20interested%20in%20information%20about%20upcoming%20training%20dates"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-brand-pink text-white px-10 py-5 rounded-full font-bold tracking-widest hover:bg-brand-black hover:scale-105 active:scale-95 transition-all"
          >
            ENQUIRE FOR UPCOMING DATES
          </a>
        </motion.div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
          <div className="space-y-4">
            <div className="text-4xl font-serif text-brand-deep">100%</div>
            <div className="text-[10px] uppercase font-bold tracking-widest text-brand-black/40">Hands-On Training</div>
          </div>
          <div className="space-y-4">
            <div className="text-4xl font-serif text-brand-deep">Industry</div>
            <div className="text-[10px] uppercase font-bold tracking-widest text-brand-black/40">Recognized Certified Courses</div>
          </div>
          <div className="space-y-4">
            <div className="text-4xl font-serif text-brand-deep">Small</div>
            <div className="text-[10px] uppercase font-bold tracking-widest text-brand-black/40">Groups Personalized Attention</div>
          </div>
          <div className="space-y-4">
            <div className="text-4xl font-serif text-brand-deep">Career</div>
            <div className="text-[10px] uppercase font-bold tracking-widest text-brand-black/40">Support Upon Completion</div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="space-y-12">
          <h2 className="text-5xl font-serif text-brand-pink underline decoration-brand-blush underline-offset-8 decoration-4">Professional Certification Programs</h2>
          <p className="text-brand-black/70 leading-relaxed font-light text-lg">
            Our curriculum is carefully crafted to ensure you master both the technical skills and the business acumen required to succeed.
          </p>
          
          <div className="space-y-6">
            {[
              "Classic, Hybrid & Volume Lash Extension Techniques",
              "Brow Shaping, Tinting & Lamination",
              "Lash Lift & Tint Certification",
              "Business Setup & Client Acquisition",
              "Pricing Strategy & Brand Building",
              "Hands-on Practice with Real Models"
            ].map((program, idx) => (
              <div key={idx} className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-brand-blush rounded-full flex items-center justify-center text-brand-deep group-hover:bg-brand-pink group-hover:text-white transition-all shrink-0">
                  <span className="font-bold text-xs">{idx + 1}</span>
                </div>
                <div className="text-xl font-serif text-brand-black/80">{program}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-12">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=1200" 
              alt="Professional Training Environment" 
              className="w-full aspect-[4/5] object-cover rounded-[100px] shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -inset-4 border-2 border-brand-pink rounded-[100px] translate-x-6 translate-y-6 z-0" />
          </div>
          
          <a 
            href="https://wa.me/27622114004?text=I%20am%20enquiring%20about%20the%20Professional%20Certification%20Programs"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-black text-white px-10 py-6 rounded-full font-bold tracking-[0.2em] uppercase hover:bg-brand-pink hover:scale-[1.02] active:scale-95 transition-all text-center shadow-xl shadow-brand-black/20"
          >
            Enquire About Training
          </a>
        </div>
      </section>

      <section className="bg-brand-blush/30 py-32 px-6 mt-32">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <h2 className="text-4xl font-serif">Ready to elevate your craft?</h2>
          <p className="text-brand-black/60 max-w-2xl mx-auto leading-relaxed">
            Spaces are limited to 4 students per session to ensure personalized attention and deep mastery of techniques. 
            Download our curriculum to see exactly what you'll learn.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-brand-pink text-white px-10 py-5 rounded-full font-bold tracking-widest hover:bg-brand-black hover:scale-105 active:scale-95 transition-all">
              DOWNLOAD BROCHURE
            </button>
            <a 
              href="https://wa.me/27622114004?text=I%20have%20some%20questions%20about%20the%20training%20programs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-brand-pink text-white px-10 py-5 rounded-full font-bold tracking-widest hover:bg-brand-black hover:scale-105 active:scale-95 transition-all"
            >
              CHAT WITH ADMISSIONS
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
