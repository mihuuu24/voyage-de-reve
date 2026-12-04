import React, { useEffect, useMemo, useState } from "react";
import { jsPDF } from "jspdf";
import {
  ArrowRight, ArrowUpRight, Menu, X, Globe2, MapPin, CalendarDays,
  Users, Compass, Instagram, Facebook, MessageCircle, UserRound,
  LogOut, LayoutDashboard, FileText, ShieldCheck, Plane, CheckCircle2,
  ChevronDown, Mail, Phone, LockKeyhole, Sparkles
} from "lucide-react";
import darjeelingImage from "./assets/darjeeling.jpg";
import pashupatinathImage from "./assets/images.jpg";
const WHATSAPP = "916200062060";
const INSTAGRAM_URL = "https://www.instagram.com/REPLACE_WITH_INSTAGRAM_USERNAME/";
const FACEBOOK_URL = "https://www.facebook.com/REPLACE_WITH_FACEBOOK_PAGE/";
const ADMIN_EMAIL = "admin@voyagedereve.com";
const ADMIN_PASSWORD = "Admin@123";

const destinations = [
  { id:"india-jaipur", country:"India", city:"Jaipur & Rajasthan", region:"Rajasthan", days:7, price:899, image:"https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1200&q=85", tag:"Culture & heritage", desc:"Palaces, colourful bazaars and desert landscapes." },
{
  id: "india-Darjeeling",
  country: "India",
  city: "Darjeeling",
  region: "West Bengal",
  days: 7,
  price: 789,
  image: darjeelingImage,
  tag: "Nature & mountain escape",
  desc: "Discover the scenic tea gardens, misty Himalayan views, charming colonial streets and the famous Darjeeling Himalayan Railway."
},
  { id:"india-kerala", country:"India", city:"Kerala Backwaters", region:"Kerala", days:6, price:749, image:"https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85", tag:"Nature escape", desc:"Houseboats, tea gardens and tropical greenery." },
  { id:"india-kashmir", country:"India", city:"Kashmir Valley", region:"Kashmir", days:6, price:999, image:"https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=85", tag:"Mountain escape", desc:"Alpine lakes, gardens and Himalayan views." },
  { id:"india-agra", country:"India", city:"Agra & Delhi", region:"North India", days:4, price:499, image:"https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=85", tag:"Iconic India", desc:"The Taj Mahal, historic streets and grand forts." },
  { id:"nepal-kathmandu", country:"Nepal", city:"Kathmandu Valley", region:"Bagmati", days:5, price:599, image:"https://images.unsplash.com/photo-1605640840605-14ac1855827b?auto=format&fit=crop&w=1200&q=85", tag:"Culture & temples", desc:"Ancient squares, stupas and mountain culture." },
  { id:"nepal-pokhara", country:"Nepal", city:"Pokhara", region:"Gandaki", days:5, price:649, image:"https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=85", tag:"Lakes & mountains", desc:"Peaceful lakeside days beneath the Annapurna range." },
  { id:"nepal-chitwan", country:"Nepal", city:"Chitwan National Park", region:"Chitwan", days:3, price:429, image:"https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=85", tag:"Wildlife", desc:"Jungle landscapes and rich wildlife experiences." },
{
  id: "nepal-pashupatinath",
  country: "Nepal",
  city: "Kathmandu",
  region: "Bagmati Province",
  days: 3,
  price: 399,
  image: pashupatinathImage,
  tag: "Spiritual & cultural heritage",
  desc: "Visit the sacred Pashupatinath Temple and experience the spiritual and cultural heritage of Kathmandu."
},
  { id:"sri-lanka-sigiriya", country:"Sri Lanka", city:"Sigiriya & Cultural Triangle", region:"Central Province", days:5, price:699, image:"https://images.unsplash.com/photo-1588598198321-9735fd5f4f7f?auto=format&fit=crop&w=1200&q=85", tag:"Heritage", desc:"Rock fortresses, ancient cities and lush countryside." },
  { id:"sri-lanka-ella", country:"Sri Lanka", city:"Ella & Hill Country", region:"Uva", days:4, price:549, image:"https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=1200&q=85", tag:"Scenic rail journey", desc:"Tea plantations, misty hills and iconic train rides." },
  { id:"sri-lanka-galle", country:"Sri Lanka", city:"Galle & South Coast", region:"Southern Province", days:5, price:629, image:"https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=1200&q=85", tag:"Coastal retreat", desc:"Colonial charm, beaches and ocean-side living." },
  { id:"bhutan-paro", country:"Bhutan", city:"Paro & Tiger’s Nest", region:"Paro", days:5, price:1199, image:"https://images.unsplash.com/photo-1544735716-3e6a8b5f4b8d?auto=format&fit=crop&w=1200&q=85", tag:"Himalayan wonder", desc:"Sacred monasteries and dramatic mountain trails." },
  { id:"bhutan-thimphu", country:"Bhutan", city:"Thimphu", region:"Thimphu", days:4, price:999, image:"https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=85", tag:"Local culture", desc:"Discover Bhutanese traditions, markets and cuisine." },
  { id:"bhutan-punakha", country:"Bhutan", city:"Punakha Valley", region:"Punakha", days:4, price:899, image:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85", tag:"Valley escape", desc:"Riverside dzongs, suspension bridges and green valleys." }
];

const copy = {
  en: {
    navHome:"Home", navDest:"Destinations", navAbout:"Our approach", navContact:"Contact", login:"Login", account:"My account", admin:"Admin",
    eyebrow:"TAILOR-MADE JOURNEYS • SOUTH ASIA", heroTitle:"The world is wide.\\nYour journey should be personal.", heroText:"Thoughtfully designed journeys through India, Nepal, Sri Lanka and Bhutan — made for curious travellers.", explore:"Explore destinations", plan:"Plan your journey",
    introLabel:"A DIFFERENT WAY TO TRAVEL", introTitle:"Travel deeper. Feel more.", introText:"From Himalayan horizons to tropical shores, we connect you with places, people and stories that make every journey meaningful.",
    destinationsTitle:"Find your somewhere", destinationsText:"Four remarkable countries. Countless ways to experience them.", all:"All destinations", from:"From", days:"days", view:"Discover journey",
    whyLabel:"THE VOYAGE DE RÊVE DIFFERENCE", whyTitle:"Thoughtful travel, beautifully considered", why1:"Made around you", why1t:"Personal itineraries shaped around your interests, pace and travel style.", why2:"Local connections", why2t:"Meet the people and discover the traditions that bring each place to life.", why3:"Here when you need us", why3t:"A dedicated team to support you before and throughout your journey.",
    ctaTitle:"Your next story starts here.", ctaText:"Tell us what inspires you. We’ll help shape a journey worth remembering.", ctaButton:"Talk to our team",
    contactTitle:"Let’s plan your next journey", contactText:"Une question ou un projet de voyage ? Notre équipe est là pour vous aider.", instagram:"Follow our journeys", facebook:"Connect with our community", whatsapp:"Message our team",
    loginTitle:"Welcome back", loginSub:"Sign in to continue your journey.", customerLogin:"Customer login", adminLogin:"Admin login", signup:"Create account", email:"Email address", password:"Password", fullName:"Full name", signIn:"Sign in", create:"Create account", forgot:"Forgot password?", logout:"Log out",
    dashboard:"My account", bookings:"My bookings", noBookings:"You have no bookings yet.", bookNow:"Book this journey", bookingTitle:"Plan your journey", travelDate:"Travel date", travellers:"Travellers", notes:"Special requests (optional)", sendBooking:"Create booking", bookingSuccess:"Your booking request has been created.", invoice:"Download invoice PDF", status:"Status", pending:"Pending",
    adminTitle:"Admin dashboard", totalBookings:"Total bookings", customers:"Customers", manageBookings:"Manage bookings", customer:"Customer", trip:"Journey", date:"Travel date", amount:"Total", action:"Action", confirm:"Confirm", cancel:"Cancel", noAdmin:"No bookings to manage yet.",
    country:"Country", duration:"Duration", price:"Price per person", details:"Journey details", secureNote:"Demo account system: connect a secure backend before publishing."
  },
  fr: {
    navHome:"Accueil", navDest:"Destinations", navAbout:"Notre approche", navContact:"Contact", login:"Connexion", account:"Mon compte", admin:"Admin",
    eyebrow:"VOYAGES SUR MESURE • ASIE DU SUD", heroTitle:"Le monde est vaste.\\nVotre voyage est unique.", heroText:"Des voyages imaginés avec soin en Inde, au Népal, au Sri Lanka et au Bhoutan — pour les voyageurs curieux.", explore:"Explorer les destinations", plan:"Créer mon voyage",
    introLabel:"UNE AUTRE FAÇON DE VOYAGER", introTitle:"Voyager plus loin. Ressentir davantage.", introText:"Des sommets de l’Himalaya aux rivages tropicaux, nous vous rapprochons des lieux, des habitants et des histoires qui rendent chaque voyage unique.",
    destinationsTitle:"Trouvez votre ailleurs", destinationsText:"Quatre pays remarquables. Mille façons de les découvrir.", all:"Toutes les destinations", from:"À partir de", days:"jours", view:"Découvrir",
    whyLabel:"L’ESPRIT VOYAGE DE RÊVE", whyTitle:"Le voyage pensé avec élégance", why1:"Imaginé pour vous", why1t:"Des itinéraires personnels selon vos envies, votre rythme et votre style.", why2:"Rencontres locales", why2t:"Rencontrez les habitants et découvrez les traditions qui font vivre chaque lieu.", why3:"À vos côtés", why3t:"Une équipe dédiée avant et pendant votre voyage.",
    ctaTitle:"Votre prochaine histoire commence ici.", ctaText:"Parlez-nous de vos envies. Nous imaginerons un voyage inoubliable.", ctaButton:"Parler à notre équipe",
    contactTitle:"Imaginons votre prochain voyage", contactText:"Une question ou un projet de voyage ? Notre équipe est là pour vous aider.", instagram:"Suivez nos voyages", facebook:"Rejoignez notre communauté", whatsapp:"Écrivez à notre équipe",
    loginTitle:"Ravi de vous retrouver", loginSub:"Connectez-vous pour poursuivre votre voyage.", customerLogin:"Espace client", adminLogin:"Espace admin", signup:"Créer un compte", email:"Adresse e-mail", password:"Mot de passe", fullName:"Nom complet", signIn:"Se connecter", create:"Créer un compte", forgot:"Mot de passe oublié ?", logout:"Déconnexion",
    dashboard:"Mon compte", bookings:"Mes réservations", noBookings:"Vous n’avez pas encore de réservation.", bookNow:"Réserver ce voyage", bookingTitle:"Organiser votre voyage", travelDate:"Date de départ", travellers:"Voyageurs", notes:"Demandes particulières (facultatif)", sendBooking:"Créer la réservation", bookingSuccess:"Votre demande de réservation a été créée.", invoice:"Télécharger la facture PDF", status:"Statut", pending:"En attente",
    adminTitle:"Tableau de bord admin", totalBookings:"Réservations", customers:"Clients", manageBookings:"Gérer les réservations", customer:"Client", trip:"Voyage", date:"Date", amount:"Total", action:"Action", confirm:"Confirmer", cancel:"Annuler", noAdmin:"Aucune réservation pour le moment.",
    country:"Pays", duration:"Durée", price:"Prix par personne", details:"Détails du voyage", secureNote:"Compte de démonstration : connectez un backend sécurisé avant la mise en ligne."
  }
};

const currency = (n) => `€${Number(n).toLocaleString("en-US")}`;
const getBookings = () => JSON.parse(localStorage.getItem("vdr_bookings") || "[]");
const setBookings = (items) => localStorage.setItem("vdr_bookings", JSON.stringify(items));

function makeInvoice(booking, customer) {
  const pdf = new jsPDF();
  pdf.setFillColor(37, 52, 47); pdf.rect(0, 0, 210, 48, "F");
  pdf.setTextColor(255,255,255); pdf.setFont("helvetica","bold"); pdf.setFontSize(22);
  pdf.text("VOYAGE DE REVE", 18, 23);
  pdf.setFont("helvetica","normal"); pdf.setFontSize(10); pdf.text("TRAVEL BOOKING INVOICE", 18, 34);
  pdf.setTextColor(37,52,47); pdf.setFontSize(11);
  pdf.text(`Invoice / Booking reference: ${booking.id}`, 18, 65);
  pdf.text(`Date issued: ${new Date().toLocaleDateString()}`, 18, 75);
  pdf.text(`Customer: ${customer?.name || booking.name}`, 18, 91);
  pdf.text(`Email: ${customer?.email || booking.email}`, 18, 101);
  pdf.setDrawColor(210,205,195); pdf.line(18, 113, 192, 113);
  pdf.setFont("helvetica","bold"); pdf.text("JOURNEY DETAILS", 18, 128);
  pdf.setFont("helvetica","normal");
  pdf.text(`Destination: ${booking.destination}`, 18, 141);
  pdf.text(`Travel date: ${booking.date}`, 18, 151);
  pdf.text(`Travellers: ${booking.travellers}`, 18, 161);
  pdf.text(`Price per person: ${currency(booking.price)}`, 18, 171);
  pdf.line(18, 182, 192, 182);
  pdf.setFont("helvetica","bold"); pdf.setFontSize(14);
  pdf.text(`TOTAL: ${currency(booking.total)}`, 18, 197);
  pdf.setFont("helvetica","normal"); pdf.setFontSize(9); pdf.setTextColor(100,100,100);
  pdf.text("Thank you for choosing Voyage de Rêve. This is a booking request invoice, not a tax invoice.", 18, 220);
  pdf.text("Final confirmation and payment terms will be shared by our travel team.", 18, 227);
  pdf.save(`Voyage-de-Reve-${booking.id}.pdf`);
}

function App() {
  const [lang, setLang] = useState("en");
  const t = copy[lang];
  const [page, setPage] = useState("home");
  const [country, setCountry] = useState("All");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("vdr_user") || "null"));
  const [selected, setSelected] = useState(null);
  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState("");
  const [authMode, setAuthMode] = useState("login");
  const [authRole, setAuthRole] = useState("customer");
  const [bookings, setBookingState] = useState(getBookings);
  const [bookingForm, setBookingForm] = useState({ date:"", travellers:2, notes:"" });

  useEffect(() => { localStorage.setItem("vdr_user", JSON.stringify(user)); }, [user]);
  useEffect(() => { setBookings; }, []);
  const filtered = useMemo(() => country === "All" ? destinations : destinations.filter(d => d.country === country), [country]);

  const navigate = (next) => { setPage(next); setMobileOpen(false); setNotice(""); window.scrollTo({top:0, behavior:"smooth"}); };
  const logout = () => { setUser(null); navigate("home"); };
  const startBooking = (destination) => {
    if (!user) { setSelected(destination); setAuthRole("customer"); setAuthMode("login"); navigate("login"); return; }
    setSelected(destination); setBookingForm({date:"", travellers:2, notes:""}); navigate("booking");
  };

  const handleAuth = (e) => {
    e.preventDefault(); setFormError("");
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim().toLowerCase();
    const password = String(data.get("password") || "");
    if (authRole === "admin") {
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        setUser({name:"Voyage Admin", email, role:"admin"}); navigate("admin"); return;
      }
      setFormError("Incorrect admin credentials. Use the demo credentials shown below.");
      return;
    }
    if (authMode === "signup") {
      if (password.length < 6) { setFormError("Please use a password with at least 6 characters."); return; }
      const users = JSON.parse(localStorage.getItem("vdr_customers") || "[]");
      if (users.some(u => u.email === email)) { setFormError("An account with this email already exists."); return; }
      const newUser = {name, email, password, role:"customer"};
      localStorage.setItem("vdr_customers", JSON.stringify([...users, newUser]));
      setUser({name, email, role:"customer"}); navigate("account"); return;
    }
    const existing = JSON.parse(localStorage.getItem("vdr_customers") || "[]").find(u => u.email === email && u.password === password);
    if (!existing) { setFormError("Email or password is incorrect. Create an account if you are new."); return; }
    setUser({name:existing.name, email:existing.email, role:"customer"}); navigate("account");
  };

  const createBooking = (e) => {
    e.preventDefault();
    if (!selected || !user) return;
    if (!bookingForm.date) { setFormError("Please select a travel date."); return; }
    const total = selected.price * Number(bookingForm.travellers);
    const booking = {
      id: `VDR-${Date.now().toString().slice(-8)}`, email:user.email, name:user.name,
      destination:selected.city, country:selected.country, date:bookingForm.date,
      travellers:Number(bookingForm.travellers), price:selected.price, total,
      notes:bookingForm.notes, status:"Pending"
    };
    const updated = [booking, ...getBookings()]; setBookings(updated); setBookings(updated);
    setBookingState(updated); setNotice(t.bookingSuccess); navigate("account");
    const msg = `Bonjour / Hello Voyage de Rêve!%0ABooking request: ${booking.id}%0ACustomer: ${encodeURIComponent(user.name)}%0ADestination: ${encodeURIComponent(selected.city + ", " + selected.country)}%0ATravel date: ${booking.date}%0ATravellers: ${booking.travellers}%0ATotal estimate: ${currency(total)}%0AEmail: ${encodeURIComponent(user.email)}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, "_blank", "noopener,noreferrer");
  };

  const updateStatus = (id, status) => {
    const updated = getBookings().map(b => b.id === id ? {...b, status} : b);
    setBookings(updated); setBookingState(updated);
  };

  const openWhatsApp = () => {
    const message = "Bonjour ! Je souhaite organiser un voyage avec Voyage de Rêve. Pouvez-vous m'envoyer plus d'informations ?\\n\\nHello! I would like to plan a trip with Voyage de Rêve. Could you please share more information?";
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const goLogin = (role="customer") => { setAuthRole(role); setAuthMode("login"); navigate("login"); };

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#" onClick={(e)=>{e.preventDefault();navigate("home");}}>
          <span className="brand-mark">V<span>✦</span></span>
          <span className="brand-copy"><strong>VOYAGE DE RÊVE</strong><small>TRAVEL • DISCOVER • FEEL</small></span>
        </a>
        <button className="mobile-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen?<X/>:<Menu/>}</button>
        <nav className={mobileOpen?"main-nav is-open":"main-nav"}>
          <button onClick={()=>navigate("home")}>{t.navHome}</button>
          <button onClick={()=>{navigate("home");setTimeout(()=>document.getElementById("destinations")?.scrollIntoView({behavior:"smooth"}),80);}}>{t.navDest}</button>
          <button onClick={()=>{navigate("home");setTimeout(()=>document.getElementById("approach")?.scrollIntoView({behavior:"smooth"}),80);}}>{t.navAbout}</button>
          <button onClick={()=>{navigate("home");setTimeout(()=>document.getElementById("contact")?.scrollIntoView({behavior:"smooth"}),80);}}>{t.navContact}</button>
        </nav>
      <div className="language-switch">
  <button
    className={lang === "en" ? "active" : ""}
    onClick={() => setLang("en")}
  >
    EN
  </button>

  <button
    className={lang === "fr" ? "active" : ""}
    onClick={() => setLang("fr")}
  >
    FR
  </button>
  <button className="header-login" onClick={() => goLogin("customer")}>
  {user ? t.account : t.login}
  <ArrowUpRight size={15} />
</button>
</div>
      </header>

      {page==="home" && <>
        <main>
          <section className="hero">
            <div className="hero-image"></div><div className="hero-shade"></div>
            <div className="hero-content">
              <div className="eyebrow light"><span></span>{t.eyebrow}</div>
              <h1>{t.heroTitle.split("\\n").map((line,i)=><span key={i}>{line}<br/></span>)}</h1>
              <p>{t.heroText}</p>
              <div className="hero-actions"><button className="cream-btn" onClick={()=>document.getElementById("destinations")?.scrollIntoView({behavior:"smooth"})}>{t.explore}<ArrowRight size={17}/></button><button className="text-btn light-text" onClick={openWhatsApp}>{t.plan}<ArrowUpRight size={16}/></button></div>
            </div>
            <div className="hero-caption"><span>01 / 04</span><span>INDIA · NEPAL · SRI LANKA · BHUTAN</span></div>
          </section>

          <section className="intro section-wrap">
            <div className="intro-image"><img src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1000&q=85" alt="Beautiful travel landscape"/><span className="image-stamp">A JOURNEY<br/>TO REMEMBER</span></div>
            <div className="intro-copy"><div className="eyebrow">{t.introLabel}</div><h2>{t.introTitle}</h2><p>{t.introText}</p><div className="intro-signature">Voyage de Rêve <span>—</span> Your travel partner</div></div>
          </section>

          <section className="destinations-section" id="destinations">
            <div className="section-wrap">
              <div className="section-heading"><div><div className="eyebrow">{t.country.toUpperCase()} · 04 COUNTRIES</div><h2>{t.destinationsTitle}</h2><p>{t.destinationsText}</p></div><span className="heading-index">01 — 04</span></div>
              <div className="filter-row">{["All","India","Nepal","Sri Lanka","Bhutan"].map(c=><button key={c} className={country===c?"filter-chip active":"filter-chip"} onClick={()=>setCountry(c)}>{c==="All"?t.all:c}</button>)}</div>
              <div className="destination-grid">
                {filtered.map((d,i)=><article className="destination-card" key={d.id}>
                  <button className="destination-image" onClick={()=>startBooking(d)} aria-label={`Book ${d.city}`}><img src={d.image} alt={`${d.city}, ${d.country}`} loading="lazy"/><span className="image-tag">{d.tag}</span><span className="image-arrow"><ArrowUpRight size={20}/></span></button>
                  <div className="destination-info"><div className="destination-meta"><span><MapPin size={13}/>{d.country}</span><span>{d.days} {t.days}</span></div><h3>{d.city}</h3><p>{d.desc}</p><div className="card-bottom"><span className="price-label">{t.from} <strong>{currency(d.price)}</strong><small> / person</small></span><button className="link-arrow" onClick={()=>startBooking(d)}>{t.view}<ArrowRight size={16}/></button></div></div>
                </article>)}
              </div>
            </div>
          </section>

          <section className="approach-section section-wrap" id="approach">
            <div className="approach-top"><div className="eyebrow">{t.whyLabel}</div><h2>{t.whyTitle}</h2></div>
            <div className="feature-grid"><div className="feature"><span className="feature-icon"><Compass/></span><h3>{t.why1}</h3><p>{t.why1t}</p></div><div className="feature"><span className="feature-icon"><Sparkles/></span><h3>{t.why2}</h3><p>{t.why2t}</p></div><div className="feature"><span className="feature-icon"><ShieldCheck/></span><h3>{t.why3}</h3><p>{t.why3t}</p></div></div>
          </section>

          <section className="cta-band"><div><div className="eyebrow light">YOUR NEXT ADVENTURE</div><h2>{t.ctaTitle}</h2><p>{t.ctaText}</p></div><button className="cream-btn" onClick={openWhatsApp}>{t.ctaButton}<ArrowUpRight size={17}/></button></section>
        </main>
        <footer className="footer" id="contact">
          <div className="footer-main"><div className="footer-brand"><a className="brand brand-footer" href="#" onClick={(e)=>{e.preventDefault();navigate("home");}}><span className="brand-mark">V<span>✦</span></span><span className="brand-copy"><strong>VOYAGE DE RÊVE</strong><small>TRAVEL • DISCOVER • FEEL</small></span></a><p>{t.contactText}</p></div><div className="footer-contact"><h3>{t.contactTitle}</h3><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Instagram size={17}/>Instagram <span>{t.instagram}</span></a><a href={FACEBOOK_URL} target="_blank" rel="noreferrer"><Facebook size={17}/>Facebook <span>{t.facebook}</span></a><button onClick={openWhatsApp}><MessageCircle size={17}/>WhatsApp <span>+91 62000 62060 · {t.whatsapp}</span></button></div><div className="footer-admin"><h3>Quick access</h3><button onClick={()=>goLogin("customer")}>{t.customerLogin}<ArrowUpRight size={14}/></button><button onClick={()=>goLogin("admin")}>{t.adminLogin}<ArrowUpRight size={14}/></button></div></div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} Voyage de Rêve. All rights reserved.</span><span>Made for meaningful journeys.</span></div>
        </footer>
      </>}

      {page==="login" && <main className="auth-page"><div className="auth-photo"><img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85" alt="Travel landscape"/><div className="auth-photo-copy"><span>VOYAGE DE RÊVE</span><h2>Every journey<br/>begins with a dream.</h2></div></div><div className="auth-panel"><button className="back-link" onClick={()=>navigate("home")}>← {t.navHome}</button><div className="auth-box"><div className="eyebrow">YOUR JOURNEY, YOUR ACCOUNT</div><h1>{t.loginTitle}</h1><p>{t.loginSub}</p><div className="auth-tabs"><button className={authRole==="customer"?"selected":""} onClick={()=>{setAuthRole("customer");setAuthMode("login");setFormError("");}}>{t.customerLogin}</button><button className={authRole==="admin"?"selected":""} onClick={()=>{setAuthRole("admin");setAuthMode("login");setFormError("");}}>{t.adminLogin}</button></div>
          <form className="auth-form" onSubmit={handleAuth}>{authMode==="signup"&&authRole==="customer"&&<label>{t.fullName}<input name="name" required placeholder="Your full name"/></label>}<label>{t.email}<input name="email" type="email" required placeholder="name@example.com"/></label><label>{t.password}<input name="password" type="password" minLength="6" required placeholder="••••••••"/></label>{formError&&<div className="form-error">{formError}</div>}<button className="dark-btn full" type="submit">{authMode==="signup"?t.create:t.signIn}<ArrowRight size={17}/></button></form>
          {authRole==="customer"&&<div className="auth-switch">{authMode==="login"?"New to Voyage de Rêve?":"Already have an account?"}<button onClick={()=>{setAuthMode(authMode==="login"?"signup":"login");setFormError("");}}>{authMode==="login"?t.signup:t.signIn}</button></div>}
          {authRole==="admin"&&<div className="demo-credentials"><ShieldCheck size={16}/><span><strong>Demo admin access</strong><br/>admin@voyagedereve.com<br/>Admin@123</span></div>}
          <p className="secure-note"><LockKeyhole size={13}/>{t.secureNote}</p>
        </div></div></main>}

      {page==="booking" && selected && <main className="form-page"><div className="form-layout"><div className="booking-summary"><img src={selected.image} alt={selected.city}/><div className="eyebrow">{selected.country}</div><h2>{selected.city}</h2><p>{selected.desc}</p><div className="summary-line"><span>{t.duration}</span><strong>{selected.days} {t.days}</strong></div><div className="summary-line"><span>{t.price}</span><strong>{currency(selected.price)}</strong></div></div><div className="booking-form-wrap"><button className="back-link" onClick={()=>navigate("home")}>← {t.navDest}</button><div className="eyebrow">PERSONALISE YOUR EXPERIENCE</div><h1>{t.bookingTitle}</h1><p>{t.secureNote}</p><form className="booking-form" onSubmit={createBooking}><label>{t.fullName}<input value={user?.name||""} readOnly/></label><label>{t.email}<input value={user?.email||""} readOnly/></label><div className="form-two"><label>{t.travelDate}<input type="date" min={new Date().toISOString().split("T")[0]} value={bookingForm.date} onChange={e=>setBookingForm({...bookingForm,date:e.target.value})} required/></label><label>{t.travellers}<select value={bookingForm.travellers} onChange={e=>setBookingForm({...bookingForm,travellers:e.target.value})}>{[1,2,3,4,5,6,7,8,9,10].map(n=><option key={n} value={n}>{n}</option>)}</select></label></div><label>{t.notes}<textarea rows="4" value={bookingForm.notes} onChange={e=>setBookingForm({...bookingForm,notes:e.target.value})} placeholder="Tell us what would make this trip special..."/></label>{formError&&<div className="form-error">{formError}</div>}<div className="booking-total"><span>Estimated total</span><strong>{currency(selected.price*Number(bookingForm.travellers))}</strong></div><button className="dark-btn full" type="submit">{t.sendBooking}<ArrowRight size={17}/></button><p className="form-footnote">Your booking request will also open a WhatsApp message to our team. Final confirmation is subject to availability.</p></form></div></div></main>}

      {page==="account" && user?.role==="customer" && <main className="dashboard-page"><div className="dashboard-heading"><div><div className="eyebrow">CUSTOMER SPACE</div><h1>{t.dashboard}</h1><p>Welcome, {user.name}</p></div><button className="outline-btn" onClick={logout}><LogOut size={16}/>{t.logout}</button></div>{notice&&<div className="success-banner"><CheckCircle2/>{notice}</div>}<section className="dashboard-card"><div className="dashboard-card-head"><div><h2>{t.bookings}</h2><p>Your travel plans and booking documents.</p></div><Plane/></div>{bookings.filter(b=>b.email===user.email).length===0?<div className="empty-state"><Compass size={34}/><p>{t.noBookings}</p><button className="dark-btn" onClick={()=>navigate("home")}>{t.explore}<ArrowRight size={16}/></button></div>:<div className="booking-list">{bookings.filter(b=>b.email===user.email).map(b=><div className="booking-row" key={b.id}><div className="booking-row-main"><span className="booking-id">{b.id}</span><h3>{b.destination}, {b.country}</h3><p>{b.date} · {b.travellers} traveller(s)</p></div><div className="booking-row-side"><strong>{currency(b.total)}</strong><span className={`status ${b.status.toLowerCase()}`}>{b.status}</span><button className="outline-btn small" onClick={()=>makeInvoice(b,user)}><FileText size={14}/>{t.invoice}</button></div></div>)}</div>}</section></main>}

      {page==="admin" && user?.role==="admin" && <main className="dashboard-page"><div className="dashboard-heading"><div><div className="eyebrow">VOYAGE DE RÊVE · MANAGEMENT</div><h1>{t.adminTitle}</h1><p>Signed in as {user.email}</p></div><button className="outline-btn" onClick={logout}><LogOut size={16}/>{t.logout}</button></div><div className="stats-grid"><div className="stat-card"><span>{t.totalBookings}</span><strong>{bookings.length}</strong><Plane/></div><div className="stat-card"><span>{t.customers}</span><strong>{new Set(bookings.map(b=>b.email)).size}</strong><UserRound/></div><div className="stat-card"><span>Estimated booking value</span><strong>{currency(bookings.reduce((s,b)=>s+b.total,0))}</strong><FileText/></div></div><section className="dashboard-card"><div className="dashboard-card-head"><div><h2>{t.manageBookings}</h2><p>Review customer requests and update their status.</p></div><LayoutDashboard/></div>{bookings.length===0?<div className="empty-state"><FileText size={34}/><p>{t.noAdmin}</p></div>:<div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Reference</th><th>{t.customer}</th><th>{t.trip}</th><th>{t.date}</th><th>{t.amount}</th><th>{t.status}</th><th>{t.action}</th></tr></thead><tbody>{bookings.map(b=><tr key={b.id}><td>{b.id}</td><td>{b.name}<small>{b.email}</small></td><td>{b.destination}<small>{b.travellers} traveller(s)</small></td><td>{b.date}</td><td>{currency(b.total)}</td><td><span className={`status ${b.status.toLowerCase()}`}>{b.status}</span></td><td><div className="table-actions"><button onClick={()=>updateStatus(b.id,"Confirmed")}>{t.confirm}</button><button onClick={()=>updateStatus(b.id,"Cancelled")}>{t.cancel}</button><button title="Download invoice" onClick={()=>makeInvoice(b,{name:b.name,email:b.email})}><FileText size={15}/></button></div></td></tr>)}</tbody></table></div>}</section><p className="admin-warning"><ShieldCheck size={15}/>{t.secureNote}</p></main>}

      <a className="floating-whatsapp" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Bonjour ! Je souhaite organiser un voyage avec Voyage de Rêve.\\nHello! I would like to plan a trip with Voyage de Rêve.")}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle/></a>
    </div>
  );
}

export default App;
