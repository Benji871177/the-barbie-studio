import { Link } from "react-router-dom";
import { Instagram, Facebook, Mail, MapPin, Phone, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-brand-black text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-2 group w-fit">
              <img 
                src="https://i.imgur.com/H1frNlm.png" 
                alt="The Barbie Studio Logo" 
                className="w-10 h-10 object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="font-script text-3xl tracking-wide text-brand-pink mt-1">
                The Barbie Studio
              </span>
            </Link>
            <p className="text-white/60 max-w-sm leading-relaxed">
              Cape Town's premier destination for high-end lash and brow artistry. 
              Empowering women through beauty, education, and mentorship.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/the_barbie_studio?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-pink transition-colors">
                <Instagram size={18} />
              </a>
              <a href="https://www.facebook.com/110877097340594?ref=PROFILE_EDIT_xav_ig_profile_page_web" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-pink transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li><Link to="/services" className="hover:text-brand-pink transition-colors">Our Services</Link></li>
              <li><Link to="/training" className="hover:text-brand-pink transition-colors">Beauty Training</Link></li>
              <li><Link to="/about" className="hover:text-brand-pink transition-colors">Our Story</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-pink shrink-0" />
                <span>The Barbie Studio, First Floor, Howard Centre, Pinelands</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="flex gap-2 text-brand-pink shrink-0">
                  <Phone size={18} />
                  <MessageCircle size={18} />
                </div>
                <span>062 211 4004</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-pink shrink-0" />
                <span>info@thebarbiestudio.co.za</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-xs tracking-widest uppercase">
          <div>&copy; {new Date().getFullYear()} The Barbie Studio. All Rights Reserved.</div>
          <div className="flex gap-8">
            <Link to="/terms" className="hover:text-brand-pink transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
