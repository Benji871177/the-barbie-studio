import { motion } from "motion/react";
import { CheckCircle2, Star } from "lucide-react";

const serviceCategories = [
  {
    id: "skin",
    category: "Skin Care Artistry",
    description: "Revitalize your complexion with our professional skin treatments, designed for deep rejuvenation and a radiant, youthful glow.",
    image: "https://www.revivewellnessspasa.co.za/wp-content/uploads/2020/02/Facial-Collection.jpg",
    services: [
      { name: "Deep Cleanse", price: "R580", time: "60 min" },
      { name: "Anti Wrinkle Treatment", price: "R780", time: "45 min" },
      { name: "Dermaplaning", price: "R520", time: "45 min" }
    ]
  },
  {
    id: "brows",
    category: "Brow Artistry",
    description: "Every face is a canvas. We frame your features with precision brow artistry, from long-lasting PMU to elegant lamination.",
    image: "https://cdn1.treatwell.net/images/view/v2.i8303609.w1280.h800.x8AD03C6A/",
    services: [
      { name: "PMU Brows", price: "R1250 - R1750", time: "180 min" },
      { name: "Brow Lamination", price: "R450", time: "60 min" },
      { id: "consultations", name: "Beauty Consultation", price: "Free", time: "15 min" }
    ]
  },
  {
    id: "lashes",
    category: "Lash Artistry",
    description: "Enhance your gaze with our signature lash services. From natural lifts to dramatic extensions, we prioritize your lash health.",
    image: "https://cdn1.treatwell.net/images/view/v2.i8303550.w1280.h800.xBF0801A4/",
    services: [
      { name: "Lash Extensions", price: "R780 - R1150", time: "120-150 min" },
      { name: "Lash Lift", price: "R480", time: "60 min" }
    ]
  },
  {
    id: "makeup",
    category: "Occasion Artistry",
    description: "Personalized elegance for your special moments. Our makeup artistry is tailored to showcase your unique beauty for any event.",
    image: "https://i.imgur.com/H1frNlm.png",
    services: [
      { name: "Makeup Occasions", price: "R850 - R1500", time: "90 min" }
    ]
  }
];

export default function Services() {
  return (
    <div className="pb-40">
      <header className="bg-brand-blush py-32 text-center px-6 relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto space-y-6 relative z-10"
        >
          <img 
            src="https://i.imgur.com/H1frNlm.png" 
            alt="The Barbie Studio Logo" 
            className="w-32 h-32 mx-auto mb-8 object-contain"
            referrerPolicy="no-referrer"
          />
          <div className="text-brand-deep font-bold tracking-widest uppercase text-sm">Treatment Menu</div>
          <h1 className="text-5xl md:text-7xl">Services & Artistry</h1>
          <p className="text-brand-black/60 text-lg leading-relaxed font-light">
            Every treatment is a collaboration between our expert artists and your natural beauty. 
            We prioritize the health of your natural lashes and brows above all else.
          </p>
        </motion.div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-20 space-y-32">
        {serviceCategories.map((cat, idx) => (
          <section 
            key={cat.id} 
            id={cat.id}
            className={`flex flex-col lg:flex-row gap-20 items-center scroll-mt-32 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
          >
            <div className="flex-1 space-y-8">
              <h2 className="text-4xl">{cat.category}</h2>
              <p className="text-brand-black/60 leading-relaxed font-light">{cat.description}</p>
              
              <div className="space-y-6">
                {cat.services.map(s => (
                  <div key={s.name} className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-brand-blush pb-6 group transition-all hover:bg-brand-blush/20 -mx-4 px-4 pt-4 rounded-2xl">
                    <a 
                      href={`https://wa.me/27622114004?text=${encodeURIComponent(`I am interested in ${s.name} - ${s.price}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex justify-between items-end hover:text-brand-pink transition-colors cursor-pointer"
                    >
                      <div>
                        <div className="font-serif text-lg group-hover:underline decoration-brand-pink underline-offset-4">{s.name}</div>
                        <div className="text-[10px] uppercase tracking-widest text-brand-black/40">{s.time}</div>
                      </div>
                      <div className="font-bold text-brand-deep">{s.price}</div>
                    </a>
                    
                    <a 
                      href={`https://wa.me/27622114004?text=${encodeURIComponent(`I am interested in ${s.name} - ${s.price}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-brand-pink text-white px-6 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase hover:bg-brand-black transition-all text-center"
                    >
                      Book a Session
                    </a>
                  </div>
                ))}
              </div>

              <div className="pt-8">
                <a 
                  href={`https://wa.me/27622114004?text=${encodeURIComponent(`I am interested in booking treatments from the ${cat.category} category`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-brand-black hover:text-brand-pink transition-all group"
                >
                  Book This Category <Star size={14} className="fill-brand-pink text-brand-pink group-hover:scale-125 transition-transform" />
                </a>
              </div>
            </div>
            <div className="flex-1 w-full relative group">
              <img 
                src={cat.image} 
                alt={cat.category} 
                className={`w-full aspect-[4/5] rounded-[100px] shadow-2xl object-cover transition-transform duration-700 group-hover:scale-105 ${cat.id === 'brows' ? 'object-[center_35%]' : 'object-center'}`}
                referrerPolicy="no-referrer"
              />
              <div className="absolute -inset-4 border-2 border-brand-pink/20 rounded-[100px] -z-10 group-hover:scale-110 transition-transform duration-700 md:block hidden" />
            </div>
          </section>
        ))}
      </div>

      <section className="bg-brand-black py-20 text-white px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl font-serif">A Note on Our Quality</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="space-y-3">
              <CheckCircle2 size={32} className="mx-auto text-brand-pink" />
              <h4 className="font-bold">Hygienic Setup</h4>
              <p className="text-xs text-white/50">Medical-grade sterilization for every client session.</p>
            </div>
            <div className="space-y-3">
              <CheckCircle2 size={32} className="mx-auto text-brand-pink" />
              <h4 className="font-bold">Premium Fibers</h4>
              <p className="text-xs text-white/50">Lashes that feel lightweight and look incredibly natural.</p>
            </div>
            <div className="space-y-3">
              <CheckCircle2 size={32} className="mx-auto text-brand-pink" />
              <h4 className="font-bold">Expert Artists</h4>
              <p className="text-xs text-white/50">Certified professionals with continuous training update.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
