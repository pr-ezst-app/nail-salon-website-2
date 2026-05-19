import { useState, useEffect } from "react";
import Icon from "@/components/ui/icon";

const HERO_IMG = "https://cdn.ezst.app/projects/2b2d52f0-4629-46f5-9fb1-7142c9050f6b/files/5c4f6ff6-2f5e-4abf-994d-7e33ca5ecf6d.jpg";
const NAILS_CLOSE_IMG = "https://cdn.ezst.app/projects/2b2d52f0-4629-46f5-9fb1-7142c9050f6b/files/6e519d67-d739-4cb0-921a-3ee97d4052af.jpg";
const GALLERY_IMG = "https://cdn.ezst.app/projects/2b2d52f0-4629-46f5-9fb1-7142c9050f6b/files/076fd601-286c-4d6f-b0af-21e156de3bb0.jpg";

const services = [
  { icon: "✨", name: "Gel Manicure", desc: "Long-lasting, chip-free gel polish with a flawless finish.", tag: "Most Popular" },
  { icon: "💅", name: "Acrylic Nails & Fills", desc: "Full sets and infills shaped and finished to perfection.", tag: null },
  { icon: "🌸", name: "Shellac Manicure", desc: "Hybrid gel-polish that protects your natural nails beautifully.", tag: null },
  { icon: "🛁", name: "Regular Pedicure", desc: "Soak, exfoliate, trim, and polish for happy, healthy feet.", tag: null },
  { icon: "👑", name: "Deluxe Pedicure", desc: "Premium pedicure with scrub, mask, extended massage and more.", tag: "Luxe" },
  { icon: "🎨", name: "Nail Art & Decals", desc: "Custom designs, hand-painted art, and delicate decals.", tag: null },
  { icon: "🌙", name: "Cat-Eye Nails", desc: "Mesmerizing magnetic gel that creates a stunning 3D effect.", tag: "Trending" },
  { icon: "🎓", name: "Student Discount", desc: "Special pricing for students with a valid student ID.", tag: "Save $$" },
];

const reviews = [
  { name: "Sarah M.", rating: 5, text: "Amazing experience! The staff were super friendly and my nails turned out absolutely perfect. Will definitely be coming back!", date: "2 weeks ago" },
  { name: "Emily R.", rating: 5, text: "The salon is so clean, relaxing, and very welcoming. I felt pampered from the moment I walked in.", date: "1 month ago" },
  { name: "Jessica T.", rating: 5, text: "Best nail salon in Guelph hands down! Great attention to detail — I always leave so happy with my nails.", date: "3 weeks ago" },
  { name: "Lily W.", rating: 5, text: "Amy did an incredible job on my cat-eye gel set. I get compliments everywhere I go. Absolutely love this place!", date: "1 week ago" },
  { name: "Madison K.", rating: 5, text: "As a student, the pricing is so reasonable and the quality is outstanding. My go-to nail salon in Guelph!", date: "2 months ago" },
  { name: "Rachel B.", rating: 5, text: "I've tried many salons in Guelph and none compare. The team really listens to what you want and delivers every time.", date: "3 weeks ago" },
];

const galleryItems = [
  { img: NAILS_CLOSE_IMG, label: "Floral Gel Art" },
  { img: GALLERY_IMG, label: "Nail Design Collection" },
  { img: HERO_IMG, label: "Our Salon Interior" },
  { img: NAILS_CLOSE_IMG, label: "Ombre Pink Gel" },
  { img: GALLERY_IMG, label: "Cat-Eye & Chrome" },
  { img: HERO_IMG, label: "Relaxing Space" },
];

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-amber-400 text-sm">★</span>
      ))}
    </div>
  );
}

function BookingModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState({ name: "", phone: "", service: "", date: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const func2url = (window as Record<string, unknown>).func2url as Record<string, string> || {};
      const url = func2url["send-booking"] || "/api/send-booking";
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", phone: "", service: "", date: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg p-8" style={{ animation: "fade-up 0.4s ease-out" }}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors">
          <Icon name="X" size={20} />
        </button>

        <div className="text-center mb-6">
          <h3 className="font-display text-3xl text-[var(--salon-dark)] mb-1">Book an Appointment</h3>
          <p className="text-muted-foreground text-sm font-body">We'll confirm your booking shortly</p>
        </div>

        {status === "sent" ? (
          <div className="text-center py-10">
            <div className="text-5xl mb-4">🌸</div>
            <h4 className="font-display text-2xl text-[var(--salon-dark)] mb-2">Request Received!</h4>
            <p className="text-muted-foreground font-body">We'll call or text you soon to confirm your appointment.</p>
            <button onClick={onClose} className="btn-primary mt-6 mx-auto">Close</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider font-body">Your Name</label>
                <input
                  required
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="Jane Doe"
                  className="w-full mt-1 px-4 py-3 rounded-xl border border-border bg-[var(--salon-grey)] focus:outline-none focus:ring-2 focus:ring-blush-300 font-body text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider font-body">Phone</label>
                <input
                  required
                  value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  placeholder="(519) 555-0000"
                  className="w-full mt-1 px-4 py-3 rounded-xl border border-border bg-[var(--salon-grey)] focus:outline-none focus:ring-2 focus:ring-blush-300 font-body text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider font-body">Service</label>
              <select
                required
                value={form.service}
                onChange={e => setForm(f => ({ ...f, service: e.target.value }))}
                className="w-full mt-1 px-4 py-3 rounded-xl border border-border bg-[var(--salon-grey)] focus:outline-none focus:ring-2 focus:ring-blush-300 font-body text-sm"
              >
                <option value="">Select a service…</option>
                <option>Gel Manicure</option>
                <option>Acrylic Nails & Fills</option>
                <option>Shellac Manicure</option>
                <option>Regular Pedicure</option>
                <option>Deluxe Pedicure</option>
                <option>Nail Art & Decals</option>
                <option>Cat-Eye Nails</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider font-body">Preferred Date</label>
              <input
                required
                type="date"
                value={form.date}
                onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                className="w-full mt-1 px-4 py-3 rounded-xl border border-border bg-[var(--salon-grey)] focus:outline-none focus:ring-2 focus:ring-blush-300 font-body text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider font-body">Notes (optional)</label>
              <textarea
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                placeholder="Any special requests or nail design ideas?"
                rows={3}
                className="w-full mt-1 px-4 py-3 rounded-xl border border-border bg-[var(--salon-grey)] focus:outline-none focus:ring-2 focus:ring-blush-300 font-body text-sm resize-none"
              />
            </div>

            {status === "error" && (
              <p className="text-red-500 text-sm font-body text-center">Something went wrong. Please call us at (519) 837-9559</p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-primary w-full justify-center text-base"
            >
              {status === "sending" ? (
                <><Icon name="Loader2" size={18} className="animate-spin" /> Sending…</>
              ) : (
                <><Icon name="Calendar" size={18} /> Request Appointment</>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function Index() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white font-body overflow-x-hidden">
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />

      {/* WALK-INS BANNER */}
      <div
        className="relative z-30 text-white text-center py-2 text-xs md:text-sm font-medium tracking-wide"
        style={{ background: "linear-gradient(90deg, #e0507c, #c084ab, #e0507c)" }}
      >
        ✨ Walk-ins Welcome &nbsp;·&nbsp; 💳 Student Discounts Available &nbsp;·&nbsp; ⭐ 5.0 Stars · 274+ Reviews
      </div>

      {/* NAV */}
      <nav className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border" : "bg-white"}`}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">💅</span>
            <span className="font-display text-xl font-semibold tracking-wide text-[var(--salon-dark)]">T & T Nail Salon</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {["Services", "About", "Reviews", "Gallery", "Contact"].map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-foreground/70 hover:text-blush-500 transition-colors"
              >
                {item}
              </a>
            ))}
            <button
              onClick={() => setBookingOpen(true)}
              className="btn-primary text-sm px-6 py-2.5"
            >
              Book Now
            </button>
          </div>
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Icon name="Menu" size={24} className="text-foreground" />
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-border px-6 py-4 space-y-3">
            {["Services", "About", "Reviews", "Gallery", "Contact"].map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-foreground/70 hover:text-blush-500 py-1"
              >
                {item}
              </a>
            ))}
            <button
              onClick={() => { setBookingOpen(true); setMobileMenuOpen(false); }}
              className="btn-primary w-full justify-center text-sm"
            >
              Book Now
            </button>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="T and T Nail Salon interior" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(80,20,50,0.25) 0%, rgba(100,50,150,0.15) 100%)" }} />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/30 rounded-full px-5 py-2.5 text-white text-sm font-medium mb-10">
            <span className="text-amber-300 text-base">★★★★★</span>
            <span>5.0 Rated by 274+ Clients in Guelph</span>
          </div>

          <h1
            className="font-display text-5xl md:text-7xl lg:text-[5.5rem] text-white leading-tight mb-6"
            style={{ textShadow: "0 2px 30px rgba(0,0,0,0.4)", animationFillMode: "forwards" }}
          >
            Beautiful Nails.<br />
            <em className="text-blush-200">Friendly Service.</em><br />
            Perfect Results.
          </h1>

          <p className="text-white/85 text-lg md:text-xl font-body font-light max-w-2xl mx-auto mb-12">
            A top-rated nail salon in Guelph offering high-quality nail care in a clean, relaxing space you'll love coming back to.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setBookingOpen(true)}
              className="btn-primary text-base px-10 py-4 shadow-2xl"
            >
              <Icon name="Calendar" size={18} />
              Book Appointment
            </button>
            <a
              href="tel:+15198379559"
              className="inline-flex items-center gap-2 border-2 border-white/60 text-white hover:bg-white/15 font-body font-medium px-10 py-4 rounded-full transition-all duration-300"
            >
              <Icon name="Phone" size={18} />
              (519) 837-9559
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 animate-bounce">
          <Icon name="ChevronDown" size={28} />
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="py-12 bg-[var(--salon-grey)] border-y border-border">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: "⭐", label: "5.0 Star Rating", sub: "274+ verified reviews" },
            { icon: "✨", label: "Spotlessly Clean", sub: "Sanitized after every client" },
            { icon: "🎓", label: "Student Friendly", sub: "Discounts with valid ID" },
            { icon: "🚪", label: "Walk-ins Welcome", sub: "No appointment needed" },
          ].map((badge) => (
            <div key={badge.label} className="text-center group">
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-200">{badge.icon}</div>
              <div className="font-display text-lg text-[var(--salon-dark)]">{badge.label}</div>
              <div className="text-xs text-muted-foreground font-body mt-0.5">{badge.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section-pad bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blush-400 text-sm font-medium uppercase tracking-[0.2em] font-body">What We Offer</span>
            <h2 className="font-display text-4xl md:text-5xl text-[var(--salon-dark)] mt-3 mb-4">Our Services</h2>
            <p className="text-muted-foreground max-w-xl mx-auto font-body">From classic manicures to custom nail art — we do it all with care and precision.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((svc) => (
              <div
                key={svc.name}
                className="group relative rounded-3xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border border-transparent hover:border-blush-200 cursor-default"
                style={{ background: "#f7f5f3" }}
                onMouseEnter={e => (e.currentTarget.style.background = "#fce7ed")}
                onMouseLeave={e => (e.currentTarget.style.background = "#f7f5f3")}
              >
                {svc.tag && (
                  <span className="absolute top-4 right-4 text-xs bg-blush-100 text-blush-600 rounded-full px-2.5 py-1 font-medium font-body">
                    {svc.tag}
                  </span>
                )}
                <div className="text-3xl mb-4">{svc.icon}</div>
                <h3 className="font-display text-xl text-[var(--salon-dark)] mb-2">{svc.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-body">{svc.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button onClick={() => setBookingOpen(true)} className="btn-primary text-base px-10">
              <Icon name="Sparkles" size={18} />
              Book Your Service
            </button>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section-pad relative overflow-hidden" style={{ background: "linear-gradient(135deg, #fce7ed 0%, #ede8f5 50%, #fce7ed 100%)" }}>
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-lavender-100/60 blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-blush-100/60 blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <span className="text-blush-400 text-sm font-medium uppercase tracking-[0.2em] font-body">Our Story</span>
            <h2 className="font-display text-4xl md:text-5xl text-[var(--salon-dark)] mt-3 mb-6">
              More Than Just<br /><em>Beautiful Nails</em>
            </h2>
            <p className="text-foreground/70 leading-relaxed font-body mb-6">
              T and T Nail Salon is one of Guelph's most loved nail destinations, known for our welcoming team, pristine environment, and commitment to quality. Every client walks out feeling confident and cared for.
            </p>
            <p className="text-foreground/70 leading-relaxed font-body mb-8">
              Our skilled technicians are passionate about nail artistry — from elegant acrylics and gel sets to intricate custom designs. We're especially popular with university students for our honest pricing and exceptional service.
            </p>
            <div className="grid grid-cols-3 gap-4">
              {[
                { num: "5.0★", label: "Average Rating" },
                { num: "274+", label: "Happy Clients" },
                { num: "10+", label: "Years in Guelph" },
              ].map(stat => (
                <div key={stat.label} className="bg-white/80 backdrop-blur-sm border border-blush-200/50 rounded-2xl p-4 text-center shadow-sm">
                  <div className="font-display text-2xl text-blush-500">{stat.num}</div>
                  <div className="text-xs text-muted-foreground font-body mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img src={NAILS_CLOSE_IMG} alt="Beautiful nail designs" className="w-full h-[480px] object-cover" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white/90 backdrop-blur-sm border border-blush-200 rounded-2xl p-4 shadow-xl">
              <div className="flex items-center gap-2 mb-1">
                <StarRating />
              </div>
              <p className="font-body text-sm text-[var(--salon-dark)] font-medium">"I always leave so happy!"</p>
              <p className="text-xs text-muted-foreground font-body">— Jessica T., Guelph</p>
            </div>
            <div
              className="absolute -top-4 -right-4 text-white rounded-2xl p-4 shadow-xl"
              style={{ background: "linear-gradient(135deg, #e0507c, #c084ab)" }}
            >
              <div className="text-2xl font-display font-bold">5.0</div>
              <div className="text-xs font-body opacity-90">Google Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="section-pad bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blush-400 text-sm font-medium uppercase tracking-[0.2em] font-body">Testimonials</span>
            <h2 className="font-display text-4xl md:text-5xl text-[var(--salon-dark)] mt-3 mb-4">What Our Clients Say</h2>
            <div className="flex items-center justify-center gap-2 mt-4">
              <StarRating />
              <span className="font-display text-2xl text-[var(--salon-dark)]">5.0</span>
              <span className="text-muted-foreground font-body text-sm">· 274 reviews on Google</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <div
                key={i}
                className="rounded-3xl p-6 border border-border hover:border-blush-200 hover:shadow-md transition-all duration-300"
                style={{ background: "#f7f5f3" }}
              >
                <StarRating />
                <p className="mt-4 text-foreground/80 text-sm leading-relaxed font-body italic">"{review.text}"</p>
                <div className="flex items-center justify-between mt-5 pt-4 border-t border-border">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium font-body"
                      style={{ background: "linear-gradient(135deg, #e0507c, #c084ab)" }}
                    >
                      {review.name[0]}
                    </div>
                    <span className="font-body font-medium text-sm text-[var(--salon-dark)]">{review.name}</span>
                  </div>
                  <span className="text-xs text-muted-foreground font-body">{review.date}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="https://www.google.com/maps/search/T+and+T+Nail+Salon+Guelph"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-blush-300 text-blush-500 hover:bg-blush-50 font-body font-medium px-8 py-3 rounded-full transition-all duration-300 text-sm"
            >
              <Icon name="ExternalLink" size={16} />
              See All Reviews on Google
            </a>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="section-pad" style={{ background: "#f7f5f3" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blush-400 text-sm font-medium uppercase tracking-[0.2em] font-body">Our Work</span>
            <h2 className="font-display text-4xl md:text-5xl text-[var(--salon-dark)] mt-3 mb-4">Gallery</h2>
            <p className="text-muted-foreground font-body">A glimpse of the artistry and atmosphere at T & T Nail Salon</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryItems.map((item, i) => (
              <div
                key={i}
                className={`group relative overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 ${i === 0 ? "md:row-span-2" : ""}`}
              >
                <img
                  src={item.img}
                  alt={item.label}
                  className={`w-full object-cover group-hover:scale-105 transition-transform duration-700 ${i === 0 ? "h-64 md:h-full" : "h-48 md:h-52"}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-white font-body text-sm font-medium">{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-pad bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blush-400 text-sm font-medium uppercase tracking-[0.2em] font-body">Find Us</span>
            <h2 className="font-display text-4xl md:text-5xl text-[var(--salon-dark)] mt-3 mb-4">Visit Us in Guelph</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
              {[
                {
                  icon: "MapPin",
                  title: "Our Location",
                  content: (
                    <>
                      <p className="text-muted-foreground font-body text-sm mt-1">35 Harvard Rd, Guelph, ON N1G 3A2</p>
                      <p className="text-muted-foreground font-body text-sm">Campus Estates Shopping Centre, Floor 1</p>
                      <a
                        href="https://maps.google.com/?q=35+Harvard+Rd+Guelph+ON"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blush-500 text-sm font-medium font-body mt-2 inline-flex items-center gap-1 hover:underline"
                      >
                        Get Directions <Icon name="ExternalLink" size={13} />
                      </a>
                    </>
                  ),
                },
                {
                  icon: "Phone",
                  title: "Call or Text",
                  content: (
                    <>
                      <a href="tel:+15198379559" className="text-blush-500 font-medium font-body text-lg hover:underline block mt-1">(519) 837-9559</a>
                      <p className="text-muted-foreground font-body text-sm">Walk-ins always welcome!</p>
                    </>
                  ),
                },
                {
                  icon: "Clock",
                  title: "Hours",
                  content: (
                    <div className="mt-1 space-y-1 font-body text-sm text-muted-foreground">
                      <div className="flex justify-between gap-8"><span>Mon – Fri</span><span className="text-foreground font-medium">9:30 AM – 7:00 PM</span></div>
                      <div className="flex justify-between gap-8"><span>Saturday</span><span className="text-foreground font-medium">9:30 AM – 6:00 PM</span></div>
                      <div className="flex justify-between gap-8"><span>Sunday</span><span className="text-foreground font-medium">11:00 AM – 5:00 PM</span></div>
                    </div>
                  ),
                },
              ].map(({ icon, title, content }) => (
                <div key={title} className="flex gap-5 items-start">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, #fce7ed, #ede8f5)" }}
                  >
                    <Icon name={icon} size={22} className="text-blush-500" />
                  </div>
                  <div>
                    <h4 className="font-display text-xl text-[var(--salon-dark)]">{title}</h4>
                    {content}
                  </div>
                </div>
              ))}

              <button onClick={() => setBookingOpen(true)} className="btn-primary text-base w-full justify-center">
                <Icon name="Calendar" size={18} />
                Book an Appointment
              </button>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-xl border border-border h-[420px]">
              <iframe
                title="T and T Nail Salon Map"
                src="https://maps.google.com/maps?q=35+Harvard+Rd,+Guelph,+ON+N1G+3A2&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12" style={{ background: "#3d1f2e", color: "white" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">💅</span>
                <span className="font-display text-xl">T & T Nail Salon</span>
              </div>
              <p className="text-white/60 text-sm font-body leading-relaxed">
                Guelph's favourite nail salon. Clean, friendly, and highly rated.
              </p>
            </div>
            <div>
              <h5 className="font-display text-lg mb-4">Quick Links</h5>
              <div className="space-y-2">
                {["Services", "About", "Reviews", "Gallery", "Contact"].map(link => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    className="block text-sm font-body transition-colors"
                    style={{ color: "rgba(255,255,255,0.6)" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#f4a8c0")}
                    onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h5 className="font-display text-lg mb-4">Contact</h5>
              <div className="space-y-2 text-sm font-body" style={{ color: "rgba(255,255,255,0.6)" }}>
                <div className="flex items-center gap-2">
                  <Icon name="MapPin" size={14} />
                  <span>35 Harvard Rd, Guelph ON</span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="Phone" size={14} />
                  <a href="tel:+15198379559" className="hover:text-blush-300 transition-colors">(519) 837-9559</a>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <StarRating />
                <span className="text-sm font-body" style={{ color: "rgba(255,255,255,0.6)" }}>5.0 · 274 reviews</span>
              </div>
            </div>
          </div>
          <div className="border-t pt-6 text-center text-xs font-body" style={{ borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.4)" }}>
            © 2025 T and T Nail Salon. All rights reserved. · 35 Harvard Rd, Guelph, ON
          </div>
        </div>
      </footer>

      {/* MOBILE STICKY CALL BUTTON */}
      <a
        href="tel:+15198379559"
        className="fixed bottom-6 right-6 md:hidden z-40 flex items-center gap-2 text-white text-sm font-medium px-5 py-3.5 rounded-full shadow-2xl font-body transition-transform hover:scale-105"
        style={{ background: "linear-gradient(135deg, #e0507c, #c084ab)" }}
      >
        <Icon name="Phone" size={18} />
        Call Now
      </a>
    </div>
  );
}