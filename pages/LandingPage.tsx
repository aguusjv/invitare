import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  X,
  MessageCircle,
  Instagram,
  Mail,
  Sparkles,
  Gift,
  Map,
  Music2,
  Camera,
  Calendar,
  ListChecks,
  CheckCircle2,
  Shirt,
  Building2,
  PartyPopper,
  Crown,
  Timer,
  UserCheck,
  LayoutDashboard,
  Video,
  Globe,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import { useApp } from '../AppContext';
import { EventData } from '../types';

/**
 * FIX IMPORTANTE:
 * El observer se vuelve a enganchar cada vez que cambia el filtro (activeOccasion),
 * así las cards nuevas NO quedan invisibles.
 */
const useScrollReveal = (deps: any[] = []) => {
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('active');
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.reveal, .reveal-scale');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
};

type PlanFeature = { icon: React.ReactNode; label: string };

interface Plan {
  id: string;
  title: string;
  price: string;
  description: string;
  features: PlanFeature[];
  isFeatured?: boolean;
}

const PLANS: Plan[] = [
  {
    id: 'esencial',
    title: 'Esencial',
    price: 'USD 45',
    description: 'La base perfecta para un evento prolijo, claro y con estética premium.',
    features: [
      { icon: <Sparkles size={18} />, label: 'Invitación digital estética (premium)' },
      { icon: <Timer size={18} />, label: 'Cuenta regresiva personalizada' },
      { icon: <UserCheck size={18} />, label: 'RSVP directo a WhatsApp (simple y rápido)' },
      { icon: <Map size={18} />, label: 'Ubicación con Google Maps' },
      { icon: <ListChecks size={18} />, label: '1 ronda de cambios incluida' },
    ],
  },
  {
    id: 'premium',
    title: 'Premium',
    price: 'USD 85',
    description: 'Interactividad total para una experiencia completa y memorable.',
    isFeatured: true,
    features: [
      { icon: <Sparkles size={18} />, label: 'Todo lo incluido en Esencial' },
      { icon: <Music2 size={18} />, label: 'Música de fondo (según navegador)' },
      { icon: <Camera size={18} />, label: 'Galería de fotos (hasta 6)' },
      { icon: <UserCheck size={18} />, label: 'RSVP inteligente (registro más completo)' },
      { icon: <Gift size={18} />, label: 'Sección de regalos (Alias/CBU/Link)' },
    ],
  },
  {
    id: 'signature',
    title: 'Signature',
    price: 'USD 150',
    description: 'El máximo estándar: presencia, detalle y gestión profesional del evento.',
    features: [
      { icon: <Sparkles size={18} />, label: 'Todo lo incluido en Premium' },
      { icon: <Video size={18} />, label: 'Video de portada (opcional)' },
      { icon: <Camera size={18} />, label: 'Galería ampliada / ilimitada (según armado)' },
      { icon: <LayoutDashboard size={18} />, label: 'Dashboard privado para gestión de invitados' },
      { icon: <Globe size={18} />, label: 'Dominio personalizado (opcional)' },
    ],
  },
];

type OccasionKey = 'all' | 'wedding' | 'birthday15' | 'birthday' | 'corporate';

const occasionMeta: Record<
  Exclude<OccasionKey, 'all'>,
  { title: string; subtitle: string; icon: React.ReactNode }
> = {
  wedding: { title: 'Bodas', subtitle: 'Elegancia clásica', icon: <Crown /> },
  birthday15: { title: '15 Años', subtitle: 'Glam & estilo', icon: <Sparkles /> },
  birthday: { title: 'Cumples', subtitle: 'Celebraciones', icon: <PartyPopper /> },
  corporate: { title: 'Empresas', subtitle: 'Eventos corporativos', icon: <Building2 /> },
};

const LandingPage: React.FC = () => {
  const { events } = useApp();

  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [activeOccasion, setActiveOccasion] = useState<OccasionKey>('wedding');

  // FIX: reengancha reveal cuando cambia el filtro
  useScrollReveal([activeOccasion]);

  const handleWhatsAppContact = (planTitle: string) => {
    const message = `¡Hola! Estoy interesado/a en el plan ${planTitle} de Invitare. ¿Me contás más info?`;
    window.open(`https://wa.me/5491100000000?text=${encodeURIComponent(message)}`, '_blank');
  };

  const socialIconClass =
    'w-16 h-16 bg-white border border-stone-200 rounded-full flex items-center justify-center text-stone-800 hover:text-gold hover:border-gold hover:scale-110 transition-all shadow-sm';

  const filteredExamples = useMemo(() => {
    if (activeOccasion === 'all') return events;
    return events.filter((e) => e.type === activeOccasion);
  }, [events, activeOccasion]);

  /**
   * Lo que vos pediste:
   * - Si elige "15 Años" => que muestre 3 cards (una por plan)
   * - Igual para Empresas, Cumples, Bodas.
   * Como en constants.ts ya cargamos 3 por categoría, acá mostramos hasta 3.
   */
  const examplesForGrid: EventData[] = useMemo(() => {
    // Mostramos 3 por categoría (ideal: Esencial / Premium / Signature)
    return filteredExamples.slice(0, 3);
  }, [filteredExamples]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#44403C] selection:bg-gold selection:text-white">
      <Navbar />

      {/* HERO (más chico) */}
      <section className="relative h-[78vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 ken-burns">
          <img
            src="https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&q=80&w=2000"
            className="w-full h-full object-cover opacity-70"
            alt="Eventos"
          />
          <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#FAF9F6]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center">
          <div className="space-y-10 animate-fade-in-up">
            <div className="space-y-6">
              <span className="text-stone-800 font-bold tracking-[0.5em] uppercase text-[10px] block opacity-80 reveal">
                INVITACIONES DIGITALES PREMIUM
              </span>

              <div className="reveal">
                <h1 className="text-4xl md:text-6xl font-medium tracking-tight text-[#292524] serif leading-[1.02] flex flex-col items-center">
                  <span className="italic font-light opacity-90 mb-1">Tu evento empieza</span>
                  <span className="font-light tracking-[0.10em] uppercase text-stone-900">
                    DESDE EL PRIMER CLIC
                  </span>
                </h1>
              </div>

              <div className="h-px w-20 bg-gold/40 mx-auto reveal"></div>

              <p className="text-[#292524] text-sm md:text-lg font-medium leading-relaxed max-w-3xl mx-auto opacity-70 reveal">
                Invitaciones digitales elegantes para <span className="italic">bodas</span>,{' '}
                <span className="italic">15</span>, <span className="italic">cumpleaños</span> y{' '}
                <span className="italic">eventos corporativos</span>.
                <br />
                Centralizá RSVP, ubicación y detalles con estética premium.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-4 justify-center reveal">
              <a
                href="#ejemplos"
                className="inline-flex items-center justify-center gap-3 px-12 py-5 bg-[#292524] text-white rounded-full font-black text-[10px] uppercase tracking-[0.3em] hover:bg-black transition-all shadow-2xl hover:scale-105 active:scale-95 border border-white/10"
              >
                Ver Ejemplos
              </a>
              <a
                href="#planes"
                className="inline-flex items-center justify-center gap-3 px-12 py-5 bg-white text-[#292524] rounded-full font-black text-[10px] uppercase tracking-[0.3em] hover:bg-[#F3EFE0] transition-all shadow-2xl hover:scale-105 active:scale-95 border border-stone-200"
              >
                Ver Planes
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* OCASIONES */}
      <section id="ocasiones" className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 space-y-4 reveal">
            <span className="text-gold font-bold tracking-[0.4em] uppercase text-[10px]">Ocasiones</span>
            <h2 className="text-4xl md:text-6xl font-bold serif italic text-[#292524]">
              Diseños para cada tipo de evento
            </h2>
            <p className="text-stone-400 font-light text-lg max-w-2xl mx-auto">
              Cambia la estética, no la calidad: la experiencia es premium en cualquier ocasión.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {(Object.keys(occasionMeta) as Array<Exclude<OccasionKey, 'all'>>).map((key) => {
              const meta = occasionMeta[key];
              return (
                <button
                  key={key}
                  onClick={() => {
                    setActiveOccasion(key);
                    document.getElementById('ejemplos')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="reveal-scale group text-left bg-[#FDFCF9] border border-stone-100 rounded-[2.5rem] p-10 shadow-sm hover:shadow-2xl hover:bg-[#F3EFE0] transition-all duration-500"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gold/10 text-gold flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    {React.cloneElement(meta.icon as React.ReactElement<any>, { size: 26, strokeWidth: 1.6 })}
                  </div>
                  <h3 className="text-2xl font-bold serif italic text-[#292524]">{meta.title}</h3>
                  <p className="text-stone-400 font-medium text-sm mt-2">{meta.subtitle}</p>
                  <div className="mt-8 inline-flex items-center gap-2 text-gold font-black uppercase tracking-[0.2em] text-[10px]">
                    Ver ejemplos <ArrowRight size={14} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* FUNCIONALIDADES (mantengo una sección compacta y vendible) */}
      <section className="py-24 bg-[#FAF9F6] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 space-y-4 reveal">
            <span className="text-gold font-bold tracking-[0.4em] uppercase text-[10px]">La experiencia</span>
            <h2 className="text-4xl md:text-6xl font-bold serif italic text-[#292524]">Todo en un solo lugar</h2>
            <p className="text-stone-400 font-light text-lg">
              Menos preguntas, más claridad. Todo lo importante bien presentado.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-16 gap-x-10">
            <FeatureItem icon={<UserCheck />} title="RSVP" description="Confirmación de asistencia" />
            <FeatureItem icon={<Map />} title="GPS" description="Cómo llegar con Maps" />
            <FeatureItem icon={<Gift />} title="REGALOS" description="Alias/CBU o link" />
            <FeatureItem icon={<Camera />} title="FOTOS" description="Galería del evento" />
            <FeatureItem icon={<Instagram />} title="HASHTAG" description="Etiqueta social" />
            <FeatureItem icon={<Music2 />} title="MÚSICA" description="Canción de fondo" />
            <FeatureItem icon={<Calendar />} title="AGENDAR" description="Sumalo al calendario" />
            <FeatureItem icon={<Shirt />} title="DRESS CODE" description="Vestimenta sugerida" />
            <FeatureItem icon={<Timer />} title="COUNTDOWN" description="Cuenta regresiva" />
            <FeatureItem icon={<ListChecks />} title="DETALLES" description="Info organizada" />
          </div>
        </div>
      </section>

      {/* EJEMPLOS */}
      <section id="ejemplos" className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 space-y-4 reveal">
            <span className="text-gold font-bold tracking-[0.4em] uppercase text-[10px]">Vista previa</span>
            <h2 className="text-4xl md:text-6xl font-bold serif italic text-[#292524]">Ejemplos por ocasión</h2>
            <p className="text-stone-400 font-light text-lg">
              Elegí una categoría y mirá 3 ejemplos (uno por plan).
            </p>
          </div>

          <div className="flex flex-wrap gap-3 justify-center mb-10 reveal">
            <OccasionPill label="Bodas" active={activeOccasion === 'wedding'} onClick={() => setActiveOccasion('wedding')} />
            <OccasionPill label="15 Años" active={activeOccasion === 'birthday15'} onClick={() => setActiveOccasion('birthday15')} />
            <OccasionPill label="Cumples" active={activeOccasion === 'birthday'} onClick={() => setActiveOccasion('birthday')} />
            <OccasionPill label="Empresas" active={activeOccasion === 'corporate'} onClick={() => setActiveOccasion('corporate')} />
          </div>

          {examplesForGrid.length === 0 ? (
            <div className="reveal-scale max-w-2xl mx-auto text-center bg-[#FDFCF9] border border-stone-100 rounded-[2.5rem] p-12">
              <p className="text-[#292524] font-bold serif italic text-2xl">Todavía no hay ejemplos en esta categoría</p>
              <p className="text-stone-400 mt-3">
                Si esto te aparece, el problema suele ser el <span className="font-semibold">localStorage</span>.
                <br />
                (Solución: aplicar el AppContext fix o borrar <span className="font-semibold">invitare_events</span> del navegador)
              </p>
              <button
                onClick={() => setActiveOccasion('all')}
                className="mt-8 inline-flex items-center justify-center gap-3 px-10 py-4 bg-[#292524] text-white rounded-full font-black text-[10px] uppercase tracking-[0.3em] hover:bg-black transition-all"
              >
                Ver todos <ArrowRight size={14} />
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-10">
              {examplesForGrid.map((e) => (
                <ExampleCard key={e.id} event={e} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PLANES */}
      <section id="planes" className="py-24 bg-[#FAF9F6] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4 reveal">
            <h2 className="text-4xl md:text-6xl font-bold serif italic text-[#292524]">Planes</h2>
            <p className="text-stone-400 font-light text-lg">Los mismos planes, para cualquier tipo de evento.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 px-4">
            {PLANS.map((plan, idx) => (
              <PlanCard key={idx} plan={plan} onClick={() => setSelectedPlan(plan)} />
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="footer" className="py-20 bg-white text-center border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="flex flex-col items-center gap-6 reveal">
            <span className="text-5xl font-bold serif text-[#292524] italic">Invitare</span>
            <p className="text-stone-400 font-light max-w-xl text-lg italic">
              “Cada celebración merece su propio escenario digital.”
            </p>
          </div>

          <div className="flex flex-col items-center gap-8 reveal">
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-stone-400">Consultas</p>
            <div className="flex gap-6">
              <a href="https://instagram.com" target="_blank" className={socialIconClass} rel="noreferrer">
                <Instagram size={24} />
              </a>
              <a href="https://wa.me/5491100000000" target="_blank" className={socialIconClass} rel="noreferrer">
                <MessageCircle size={24} />
              </a>
              <a href="mailto:contacto@invitare.com" className={socialIconClass}>
                <Mail size={24} />
              </a>
            </div>
          </div>

          <div className="pt-12 border-t border-stone-200 text-stone-300 text-[9px] font-black uppercase tracking-[0.4em]">
            © {new Date().getFullYear()} INVITARE — INVITACIONES DIGITALES PARA EVENTOS.
          </div>
        </div>
      </footer>

      {/* MODAL PLANES */}
      {selectedPlan && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center px-4 md:px-6">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-xl animate-fade-in"
            onClick={() => setSelectedPlan(null)}
          ></div>

          <div className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl animate-modal-in overflow-hidden">
            <button
              onClick={() => setSelectedPlan(null)}
              className="absolute top-8 right-8 text-stone-300 hover:text-black transition-colors z-10"
            >
              <X size={32} />
            </button>

            <div className="p-10 md:p-16 space-y-8 max-h-[90vh] overflow-y-auto">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center text-gold mx-auto">
                  {selectedPlan.isFeatured ? <Sparkles size={32} /> : <CheckCircle2 size={32} />}
                </div>
                <h3 className="text-5xl serif italic text-[#292524]">{selectedPlan.title}</h3>
                <p className="text-gold font-bold text-2xl">{selectedPlan.price}</p>
                <p className="text-stone-500 italic font-light">{selectedPlan.description}</p>
              </div>

              <div className="h-px w-full bg-stone-100"></div>

              <div className="space-y-4">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-300 ml-2">Incluye</p>
                <div className="grid gap-3">
                  {selectedPlan.features.map((f, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 bg-[#FAF9F6] rounded-2xl border border-stone-100">
                      <div className="mt-1 shrink-0 text-gold">{f.icon}</div>
                      <p className="text-sm font-semibold text-stone-700">{f.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 space-y-4">
                <button
                  onClick={() => handleWhatsAppContact(selectedPlan.title)}
                  className="w-full py-6 bg-[#25D366] text-white rounded-full font-black uppercase tracking-[0.3em] text-xs shadow-xl shadow-green-200 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3"
                >
                  <MessageCircle size={20} /> Consultar por WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const OccasionPill: React.FC<{ label: string; active: boolean; onClick: () => void }> = ({
  label,
  active,
  onClick,
}) => (
  <button
    onClick={onClick}
    className={`px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.3em] border transition-all ${
      active
        ? 'bg-[#292524] text-white border-[#292524] shadow-xl'
        : 'bg-white text-stone-500 border-stone-200 hover:border-gold hover:text-gold'
    }`}
  >
    {label}
  </button>
);

const FeatureItem: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({
  icon,
  title,
  description,
}) => (
  <div className="reveal flex flex-col items-center text-center space-y-5 group">
    <div className="text-gold transform transition-transform duration-500 group-hover:scale-110">
      {React.cloneElement(icon as React.ReactElement<any>, { size: 42, strokeWidth: 1.2 })}
    </div>
    <div className="space-y-2">
      <h3 className="text-base font-bold tracking-[0.2em] text-[#292524] uppercase">{title}</h3>
      <p className="text-stone-400 text-sm font-medium leading-relaxed max-w-[200px] mx-auto">{description}</p>
    </div>
  </div>
);

const PlanCard: React.FC<{ plan: Plan; onClick: () => void }> = ({ plan, onClick }) => (
  <div
    className="relative flex flex-col p-12 rounded-[3.5rem] border border-stone-100 bg-white transition-all duration-500 reveal-scale h-full min-h-[720px] shadow-sm hover:shadow-2xl hover:bg-[#F3EFE0] group/card cursor-pointer"
    onClick={onClick}
  >
    {plan.isFeatured && (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#292524] text-white px-6 py-2 rounded-full text-[9px] font-black uppercase tracking-[0.3em] shadow-xl z-20">
        RECOMENDADO
      </div>
    )}

    <div className="text-center mb-10 space-y-3">
      <h3 className="text-6xl font-light serif text-[#292524] italic tracking-tight">{plan.title}</h3>
      <p className="text-xl font-light text-stone-500 uppercase tracking-[0.2em]">{plan.price}</p>
      <p className="text-stone-500 text-sm italic font-light">{plan.description}</p>
    </div>

    <div className="flex-1 space-y-4 mb-10">
      {plan.features.map((f, i) => (
        <div key={i} className="flex items-start gap-4">
          <div className="mt-1 shrink-0 text-[#292524] opacity-80">{f.icon}</div>
          <span className="text-[#292524] text-[13px] font-medium leading-relaxed tracking-wide opacity-80">
            {f.label}
          </span>
        </div>
      ))}
    </div>

    <button className="w-full py-6 rounded-full font-black text-[10px] uppercase tracking-[0.4em] transition-all bg-[#292524] text-white hover:bg-black group-hover/card:scale-[1.02] shadow-2xl shadow-black/10">
      VER DETALLE <ArrowRight size={14} className="inline-block ml-2" />
    </button>
  </div>
);

const ExampleCard: React.FC<{ event: EventData }> = ({ event }) => {
  const tag =
    event.type === 'wedding'
      ? 'BODA'
      : event.type === 'birthday15'
      ? '15 AÑOS'
      : event.type === 'birthday'
      ? 'CUMPLE'
      : 'EMPRESA';

  // Badge extra para que el cliente entienda que es (Esencial/Premium/Signature)
  const planBadge = event.title.toLowerCase().includes('esencial')
    ? 'ESENCIAL'
    : event.title.toLowerCase().includes('premium')
    ? 'PREMIUM'
    : event.title.toLowerCase().includes('signature')
    ? 'SIGNATURE'
    : 'INVITARE';

  return (
    <div className="group bg-[#FDFCF9] rounded-[2.5rem] overflow-hidden shadow-xl border border-stone-50 flex flex-col hover:-translate-y-4 transition-all duration-700 reveal-scale">
      <div className="relative h-80 overflow-hidden">
        <img
          src={event.heroImage}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2.5s]"
          alt={event.title}
        />

        <div className="absolute top-6 left-6 px-4 py-2 bg-white/90 backdrop-blur-xl text-[#292524] text-[9px] font-black uppercase tracking-widest rounded-full shadow-sm">
          {planBadge}
        </div>

        <div className="absolute top-6 right-6 px-5 py-2 bg-white/90 backdrop-blur-xl text-[#292524] text-[9px] font-black uppercase tracking-widest rounded-full shadow-sm">
          {tag}
        </div>

        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center">
          <Link
            to={`/ejemplo/${event.id}`}
            className="px-10 py-4 bg-white text-black rounded-full font-bold text-[10px] uppercase tracking-widest shadow-2xl transform hover:scale-110 transition-all"
          >
            Ver ejemplo
          </Link>
        </div>
      </div>

      <div className="p-10 space-y-4 text-center">
        <h3 className="text-xl font-bold serif italic text-[#292524] leading-tight">{event.title}</h3>
        <p className="text-stone-400 text-sm font-light italic">{event.displayDate}</p>
        <div className="h-[1px] w-12 bg-gold/30 mx-auto"></div>

        <Link
          to={`/ejemplo/${event.id}`}
          className="inline-flex items-center gap-2 text-gold font-bold text-[10px] uppercase tracking-[0.2em] hover:translate-x-2 transition-transform pt-2"
        >
          Ver invitación <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;
