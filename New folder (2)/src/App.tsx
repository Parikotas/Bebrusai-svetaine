import React from 'react';
import { 
  Hammer, 
  Home, 
  PaintBucket, 
  Wrench, 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle2,
  Menu,
  X,
  ArrowRight,
  ChevronRight,
  Instagram,
  Facebook,
  Linkedin,
  Droplets,
  Mountain,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useForm } from 'react-hook-form';
import { cn } from './lib/utils';

// --- Types ---

interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

// --- Data ---

const SERVICES: Service[] = [
  {
    id: 'melioration',
    title: 'Melioracija',
    description: 'Pagrindinė įmonės veikla. Melioracijos sistemos, drenažas ir melioracijos technika.',
    icon: <Droplets className="w-8 h-8" />,
  },
  {
    id: 'construction',
    title: 'Statyba',
    description: 'Bendrieji statybos darbai, pramoninių ir gyvenamųjų pastatų statyba.',
    icon: <Home className="w-8 h-8" />,
  },
  {
    id: 'minerals',
    title: 'Naudingosios Iškasenos',
    description: 'Karjerų eksploatavimas ir naudingųjų iškasenų gavyba.',
    icon: <Mountain className="w-8 h-8" />,
  },
  {
    id: 'renovation',
    title: 'Renovacija',
    description: 'Prikeliame senus pastatus naujam gyvenimui, gerindami jų estetiką ir funkcionalumą.',
    icon: <Hammer className="w-8 h-8" />,
  },
];

const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Modernus Namas Bebrusuose',
    category: 'Statyba',
    image: 'https://picsum.photos/seed/house1/800/600',
    description: 'A++ klasės individualus namas su erdvia terasa.',
  },
  {
    id: '2',
    title: 'Buto Renovacija',
    category: 'Apdaila',
    image: 'https://picsum.photos/seed/interior1/800/600',
    description: 'Pilnas buto atnaujinimas naudojant modernias medžiagas.',
  },
  {
    id: '3',
    title: 'Kotedžų Kvartalas',
    category: 'Statyba',
    image: 'https://picsum.photos/seed/house2/800/600',
    description: 'Trijų kotedžų statyba su pilna infrastruktūra.',
  },
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Pradžia', href: '#home' },
    { name: 'Paslaugos', href: '#services' },
    { name: 'Projektai', href: '#projects' },
    { name: 'Apie mus', href: '#about' },
    { name: 'Kontaktai', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300",
      scrolled ? "bg-white shadow-md py-3" : "bg-transparent py-5"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <span className={cn(
              "text-2xl font-bold tracking-tighter",
              scrolled ? "text-primary" : "text-white"
            )}>
              UAB<span className="text-slate-400">BEBRUSAI</span>
            </span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  scrolled ? "text-slate-600" : "text-white/90"
                )}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className={cn(
                "px-5 py-2 rounded-full text-sm font-semibold transition-all",
                scrolled 
                  ? "bg-primary text-white hover:bg-primary/90" 
                  : "bg-white text-primary hover:bg-white/90"
              )}
            >
              Užklausa
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                "p-2 rounded-md",
                scrolled ? "text-slate-600" : "text-white"
              )}
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4">
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-primary text-white py-3 rounded-lg font-semibold"
                >
                  Užklausa
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1541915063647-15449124970e?auto=format&fit=crop&q=80&w=2000"
          alt="Statybų aikštelė"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-white uppercase bg-primary/80 rounded-full">
            Patikima Statybos ir Melioracijos Įmonė Molėtuose
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
            Kuriame Vertę Nuo <span className="text-primary-foreground underline decoration-primary/50">1992 Metų</span>
          </h1>
          <p className="text-xl text-white/80 mb-10 leading-relaxed max-w-2xl">
            Profesionalios melioracijos, statybos ir naudingųjų iškasenų gavybos paslaugos. Užtikriname aukščiausią kokybę ir ilgametę patirtį.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="px-8 py-4 bg-primary text-white rounded-lg font-bold text-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2 group"
            >
              Gauti Užklausą
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="tel:+37061403369"
              className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-lg font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Skambinti Dabar
            </a>
          </div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent z-10"></div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Mūsų Paslaugos</h2>
          <p className="text-4xl font-bold text-slate-900 mb-4">Ką Mes Atliekame?</p>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-16 h-16 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Portfolio</h2>
            <p className="text-4xl font-bold text-slate-900">Sėkmingai Įgyvendinti Projektai</p>
          </div>
          <a href="#" className="text-primary font-bold flex items-center gap-2 hover:underline">
            Visi projektai <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-sm"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-bold text-primary uppercase tracking-wider mb-2 block">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{project.title}</h3>
                <p className="text-slate-600 text-sm">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1000"
                alt="Mūsų komanda"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary/10 rounded-full -z-0 blur-3xl"></div>
            <div className="absolute -top-8 -left-8 w-48 h-48 bg-slate-200 rounded-full -z-0"></div>
            
            <div className="absolute bottom-8 left-8 z-20 bg-white p-6 rounded-2xl shadow-xl max-w-[200px]">
              <p className="text-4xl font-bold text-primary mb-1">33+</p>
              <p className="text-sm font-medium text-slate-600">Metų patirties rinkoje</p>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Apie Mus</h2>
            <h3 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
              Ilgametė Patirtis ir <span className="text-primary">Profesionalumas</span>
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              UAB „Bebrusai“ – tai 1992 m. spalio 6 d. įkurta įmonė, įsikūrusi Molėtuose. Per daugiau nei tris dešimtmečius sukaupėme milžinišką patirtį melioracijos ir statybos srityse.
            </p>
            
            <div className="space-y-4 mb-10">
              {[
                'Vadovas: Rolandas Valiulis',
                '38 kvalifikuoti darbuotojai',
                'Moderni melioracijos technika',
                'Žema kredito rizika'
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all"
            >
              Sužinoti daugiau apie mus <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log(data);
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Kontaktai</h2>
            <h3 className="text-4xl font-bold mb-8">Susisiekite Su Mumis</h3>
            <p className="text-slate-400 mb-12 text-lg leading-relaxed">
              Turite klausimų ar norite gauti pasiūlymą? Mūsų komanda pasiruošusi Jums padėti. Užpildykite formą arba skambinkite tiesiogiai.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-primary flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-lg">Adresas</p>
                  <p className="text-slate-400">Vilniaus g. 102, LT-33114 Molėtai</p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-primary flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-lg">Telefonas</p>
                  <div className="flex flex-col">
                    <a href="tel:+37061403369" className="text-slate-400 hover:text-white transition-colors">+370 614 03369</a>
                    <a href="tel:+37068657277" className="text-slate-400 hover:text-white transition-colors">+370 686 57277 (Mob.)</a>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-primary flex-shrink-0">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-lg">Tinklalapis</p>
                  <a href="http://uabbebrusai.lt/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">uabbebrusai.lt</a>
                </div>
              </div>
            </div>

            {/* Google Maps Placeholder */}
            <div className="mt-12 rounded-2xl overflow-hidden h-64 bg-slate-800 relative group">
              <div className="absolute inset-0 flex items-center justify-center text-slate-500">
                <div className="text-center">
                  <MapPin className="w-10 h-10 mx-auto mb-2 opacity-20" />
                  <p className="text-sm">Google Maps Integracija</p>
                </div>
              </div>
              <iframe
                title="Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d146955.084725331!2d23.881274!3d54.8985207!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46e72270b1e60f99%3A0x400d18c70e9dc40!2sKaunas!5e0!3m2!1sen!2slt!4v1710000000000!5m2!1sen!2slt"
                className="w-full h-full border-0 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-12 text-slate-900 shadow-2xl">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-bold mb-2">Ačiū!</h4>
                <p className="text-slate-600">Jūsų užklausa gauta. Susisieksime su Jumis artimiausiu metu.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-primary font-bold hover:underline"
                >
                  Siųsti kitą žinutę
                </button>
              </div>
            ) : (
              <>
                <h4 className="text-2xl font-bold mb-6">Palikite Užklausą</h4>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-700">Vardas Pavardė</label>
                    <input
                      {...register('name', { required: true })}
                      placeholder="Jūsų vardas"
                      className={cn(
                        "w-full px-4 py-3 rounded-xl bg-slate-50 border transition-all focus:outline-none focus:ring-2 focus:ring-primary/20",
                        errors.name ? "border-red-500" : "border-slate-200 focus:border-primary"
                      )}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-700">El. Paštas</label>
                    <input
                      {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
                      placeholder="pavyzdys@pastas.lt"
                      className={cn(
                        "w-full px-4 py-3 rounded-xl bg-slate-50 border transition-all focus:outline-none focus:ring-2 focus:ring-primary/20",
                        errors.email ? "border-red-500" : "border-slate-200 focus:border-primary"
                      )}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-700">Žinutė</label>
                    <textarea
                      {...register('message', { required: true })}
                      rows={4}
                      placeholder="Aprašykite savo projektą..."
                      className={cn(
                        "w-full px-4 py-3 rounded-xl bg-slate-50 border transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none",
                        errors.message ? "border-red-500" : "border-slate-200 focus:border-primary"
                      )}
                    ></textarea>
                  </div>
                  <button
                    disabled={isSubmitting}
                    type="submit"
                    className="w-full py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-primary/90 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <>
                        Siųsti Užklausą
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <span className="text-2xl font-bold tracking-tighter mb-6 block">
              UAB<span className="text-slate-500">BEBRUSAI</span>
            </span>
            <div className="text-slate-400 text-sm space-y-2">
              <p>Įmonės kodas: 167535580</p>
              <p>PVM kodas: LT675355811</p>
              <p>Vilniaus g. 102, Molėtai</p>
            </div>
          </div>
          
          <div>
            <h5 className="font-bold mb-6">Nuorodos</h5>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#home" className="hover:text-white transition-colors">Pradžia</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Paslaugos</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Projektai</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">Apie mus</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-6">Paslaugos</h5>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li>Namų statyba</li>
              <li>Renovacija</li>
              <li>Vidaus apdaila</li>
              <li>Remonto darbai</li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-6">Sekite Mus</h5>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
          <p>© {new Date().getFullYear()} UAB Bebrusai. Visos teisės saugomos.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privatumo politika</a>
            <a href="#" className="hover:text-white">Slapukų nustatymai</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
