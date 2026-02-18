import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  MapPin,
  Clock,
  Shirt,
  ArrowLeft,
  Check,
  Gift,
  Copy,
  Heart,
  X,
  Volume2,
  VolumeX,
  Calendar,
  ChevronDown,
  LayoutDashboard,
  MessageCircle,
  Utensils,
} from 'lucide-react';
import { useApp } from '../AppContext';
import { EventData, PlanType } from '../types';
import Navbar from '../components/Navbar';

const InvitationPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { events, addRSVP } = useApp();
  const [event, setEvent] = useState<EventData | null>(null);

  const [showRSVPModal, setShowRSVPModal] = useState(false);
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [rsvpStep, setRsvpStep] = useState<'form' | 'success'>('form');
  const [copied, setCopied] = useState<string | null>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const [formData, setFormData] = useState({
    guestName: '',
    status: 'confirmed' as 'confirmed' | 'declined',
    guestsCount: 1,
    dietaryRestrictions: '',
    message: '',
  });

  useEffect(() => {
    const found = events.find((e) => e.id === id);
    if (found) setEvent(found);
    window.scrollTo(0, 0);
  }, [id, events]);

  useEffect(() => {
    if (!event) return;

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('active')),
      { threshold: 0.1 }
    );

    const timer = setTimeout(() => {
      const elements = document.querySelectorAll('.reveal, .reveal-scale');
      elements.forEach((el) => observer.observe(el));
    }, 100);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [event]);

  if (!event) return null;

  // ✅ Plan real (si falta, inferimos por id)
  const inferredPlan: PlanType =
    event.plan ||
    (event.id.includes('signature') ? 'signature' : event.id.includes('premium') ? 'premium' : 'esencial');

  const isSignature = inferredPlan === 'signature';
  const isEsencial = inferredPlan === 'esencial';

  const hasGifts = !isEsencial && !!event.bankInfo;
  const hasGallery = (event.galleryImages || []).length > 0;

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="min-h-screen bg-[#FDFCF0] text-[#1A1A1A] overflow-x-hidden">
      {/* Música (solo Premium/Signature) */}
      {!isEsencial && (
        <button
          onClick={() => setIsMusicPlaying(!isMusicPlaying)}
          className={`fixed bottom-8 right-8 z-[200] w-14 h-14 bg-white rounded-full shadow-[0_15px_35px_rgba(197,160,89,0.3)] flex items-center justify-center border border-gold/20 transition-all ${
            isMusicPlaying ? 'animate-pulse-music' : 'opacity-80 hover:opacity-100 hover:scale-110'
          }`}
        >
          {isMusicPlaying ? <Volume2 size={24} className="text-gold" /> : <VolumeX size={24} className="text-stone-300" />}
        </button>
      )}

      {/* ✅ Dashboard Signature */}
      {isSignature && (
        <Link
          to="/dashboard"
          className="fixed bottom-8 left-8 z-[200] flex items-center gap-3 px-6 py-4 bg-[#292524] text-white rounded-full shadow-2xl hover:bg-gold hover:scale-105 active:scale-95 transition-all border border-white/10 group"
        >
          <LayoutDashboard size={18} className="group-hover:rotate-12 transition-transform" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em]">Panel Anfitrión</span>
          <div className="ml-2 px-2 py-0.5 bg-gold text-white text-[8px] rounded-md font-black">SIGNATURE</div>
        </Link>
      )}

      {/* Volver */}
      <Link
        to="/"
        className="fixed top-8 left-8 z-[150] w-12 h-12 bg-white/90 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform border border-stone-100"
      >
        <ArrowLeft size={18} className="text-black" />
      </Link>

      {/* HERO */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 ken-burns">
          <img src={event.heroImage} className="w-full h-full object-cover scale-105" alt="Hero" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />
        </div>

        <div className="relative z-10 text-center px-6 space-y-8 max-w-5xl">
          <div className="reveal flex items-center justify-center gap-4 mb-2">
            <div className="h-[1px] w-10 bg-gold/60"></div>
            <span className="text-gold font-bold tracking-[0.6em] uppercase text-[9px]">
              {isSignature ? 'Signature' : isEsencial ? 'Esencial' : 'Premium'}
            </span>
            <div className="h-[1px] w-10 bg-gold/60"></div>
          </div>

          <h1 className="reveal text-6xl md:text-[10rem] serif italic font-light leading-none text-white drop-shadow-2xl">
            {event.title}
          </h1>

          <p className="reveal text-lg md:text-2xl font-light tracking-[0.4em] text-white/90 uppercase mb-8">
            {event.displayDate}
          </p>

          <div className="reveal pt-12">
            <ChevronDown size={32} className="text-white/40 mx-auto animate-bounce" />
          </div>
        </div>
      </section>

      {/* MENSAJE */}
      <section className="py-40 px-6 bg-white flex flex-col items-center relative">
        <div className="reveal flex flex-col items-center max-w-4xl text-center space-y-14">
          <Heart size={44} strokeWidth={1} className="text-gold opacity-80" />
          <h2 className="text-3xl md:text-6xl serif italic leading-[1.2] text-stone-800 font-light px-4">
            "{event.message}"
          </h2>
          <div className="h-px w-24 bg-gold/30"></div>

          <button
            onClick={() => {
              const start = new Date(event.date).toISOString().replace(/-|:|\.\d\d\d/g, '');
              window.open(
                `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
                  event.title
                )}&dates=${start}/${start}`,
                '_blank'
              );
            }}
            className="reveal px-12 py-5 bg-[#FAF9F6] border border-gold/40 text-gold rounded-full text-[10px] font-black uppercase tracking-[0.3em] hover:bg-gold hover:text-white transition-all shadow-xl flex items-center gap-4"
          >
            <Calendar size={14} /> Reservar en Calendario
          </button>
        </div>
      </section>

      {/* UBICACIONES */}
      <section className="py-28 px-6 bg-[#F7F3E9] relative">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-20">
          {event.ceremony && (
            <div className="reveal-scale bg-white p-12 md:p-16 rounded-[3.5rem] shadow-[0_30px_70px_rgba(0,0,0,0.04)] text-center space-y-10 border border-white hover:-translate-y-2 transition-transform duration-700">
              <div className="w-20 h-20 bg-gold/5 rounded-full flex items-center justify-center mx-auto ring-1 ring-gold/10">
                <Clock size={36} className="text-gold" />
              </div>
              <h3 className="text-4xl serif italic">Ceremonia</h3>
              <div className="space-y-4">
                <p className="text-xl font-black uppercase tracking-widest">{event.ceremony.name}</p>
                <p className="text-stone-400 text-lg leading-relaxed">{event.ceremony.address}</p>
                <p className="text-gold font-black text-3xl mt-6 tracking-[0.1em]">{event.ceremony.time}</p>
              </div>
              <a
                href={event.ceremony.url}
                target="_blank"
                rel="noreferrer"
                className="inline-block px-10 py-5 bg-black text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl hover:scale-105 active:scale-95 transition-all"
              >
                Abrir Mapa
              </a>
            </div>
          )}

          {event.party && (
            <div className="reveal-scale bg-white p-12 md:p-16 rounded-[3.5rem] shadow-[0_30px_70px_rgba(0,0,0,0.04)] text-center space-y-10 border border-white hover:-translate-y-2 transition-transform duration-700">
              <div className="w-20 h-20 bg-gold/5 rounded-full flex items-center justify-center mx-auto ring-1 ring-gold/10">
                <MapPin size={36} className="text-gold" />
              </div>
              <h3 className="text-4xl serif italic">Celebración</h3>
              <div className="space-y-4">
                <p className="text-xl font-black uppercase tracking-widest">{event.party.name}</p>
                <p className="text-stone-400 text-lg leading-relaxed">{event.party.address}</p>
                <p className="text-gold font-black text-3xl mt-6 tracking-[0.1em]">{event.party.time}</p>
              </div>
              <a
                href={event.party.url}
                target="_blank"
                rel="noreferrer"
                className="inline-block px-10 py-5 bg-black text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl hover:scale-105 active:scale-95 transition-all"
              >
                Cómo Llegar
              </a>
            </div>
          )}
        </div>
      </section>

      {/* GALERÍA */}
      {hasGallery && (
        <section className="py-32 px-6 bg-white overflow-hidden">
          <div className="text-center mb-20 reveal">
            <p className="text-gold font-bold tracking-[0.4em] uppercase text-[10px] mb-4">Galería</p>
            <h2 className="text-5xl md:text-7xl font-light serif italic">Momentos</h2>
          </div>

          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-10">
            {event.galleryImages.map((img, i) => (
              <div
                key={i}
                className={`reveal-scale aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-2xl group ${
                  i % 2 !== 0 ? 'md:translate-y-12' : ''
                }`}
              >
                <img
                  src={img}
                  className="w-full h-full object-cover transition-transform duration-[2.5s] group-hover:scale-110"
                  alt="Gallery"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* REGALOS (solo Premium/Signature y si hay bankInfo) */}
      <section className="py-28 px-6 bg-[#FDFCF0]">
        <div className="max-w-4xl mx-auto space-y-12">
          {hasGifts && (
            <div className="reveal bg-white p-14 md:p-20 rounded-[3.5rem] shadow-2xl text-center space-y-10 border border-stone-50">
              <Gift size={44} strokeWidth={1} className="text-gold mx-auto" />
              <div className="space-y-4">
                <h3 className="text-5xl serif italic">Regalos</h3>
                <p className="text-stone-500 text-lg font-light leading-relaxed max-w-md mx-auto">
                  Tu compañía es lo más importante. Si querés sumarte con un presente:
                </p>
              </div>

              <button
                onClick={() => setShowGiftModal(true)}
                className="px-14 py-6 bg-gold text-white rounded-full text-[11px] font-black uppercase tracking-[0.4em] shadow-[0_15px_40px_rgba(197,160,89,0.3)] hover:scale-105 active:scale-95 transition-all"
              >
                Ver Datos Bancarios
              </button>
            </div>
          )}

          <div className="reveal bg-white p-12 md:p-16 rounded-[3.5rem] shadow-xl text-center space-y-6 border border-stone-50">
            <Shirt size={40} strokeWidth={1} className="text-gold mx-auto" />
            <h3 className="text-4xl serif italic">Dress Code</h3>
            <p className="text-stone-800 font-black uppercase tracking-[0.3em] text-2xl">{event.dressCode}</p>
          </div>
        </div>
      </section>

      {/* RSVP FINAL */}
      <section className="py-44 px-6 bg-[#1A1A1A] text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img src={event.heroImage} className="w-full h-full object-cover grayscale" alt="Footer bg" />
        </div>

        <div className="relative z-10 reveal space-y-12 flex flex-col items-center">
          <div className="space-y-4">
            <p className="text-gold font-bold tracking-[0.6em] uppercase text-[10px]">RSVP</p>
            <h2 className="text-5xl md:text-7xl serif italic font-light tracking-tighter leading-none">
              ¿Nos acompañás?
            </h2>
          </div>

          <button
            onClick={() => {
              if (isEsencial) {
                window.open(
                  `https://wa.me/5491100000000?text=${encodeURIComponent(
                    '¡Hola! Confirmo mi asistencia al evento: ' + event.title
                  )}`
                );
              } else {
                setShowRSVPModal(true);
                setRsvpStep('form');
              }
            }}
            className={`w-full max-w-sm py-8 rounded-full font-black text-sm uppercase tracking-[0.4em] shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-4 ${
              isEsencial ? 'bg-[#25D366] text-white' : 'bg-gold text-white'
            }`}
          >
            {isEsencial && <MessageCircle size={22} />}
            Confirmar ahora
          </button>
        </div>
      </section>

      {/* MODAL REGALOS */}
      {showGiftModal && (
        <div className="fixed inset-0 z-[300] flex items-end md:items-center justify-center p-0 md:p-6">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-lg animate-fade-in" onClick={() => setShowGiftModal(false)} />

          <div className="relative bg-white w-full max-w-2xl rounded-t-[3rem] md:rounded-[4rem] shadow-2xl animate-slide-up md:animate-modal-in p-10 md:p-16 overflow-hidden">
            <button
              onClick={() => setShowGiftModal(false)}
              className="absolute top-8 right-8 text-stone-300 hover:text-black transition-colors"
            >
              <X size={32} />
            </button>

            <div className="text-center mb-12 space-y-4">
              <Gift size={56} strokeWidth={1} className="text-gold mx-auto mb-4" />
              <h3 className="text-4xl md:text-5xl serif italic">Datos Bancarios</h3>
              <p className="text-stone-400 text-[9px] font-black uppercase tracking-[0.3em]">Copiá para transferir</p>
            </div>

            <div className="space-y-6">
              {[
                { label: 'CBU / CVU', value: event.bankInfo?.cbu || '', key: 'cbu' },
                { label: 'Alias de Cuenta', value: event.bankInfo?.alias || '', key: 'alias' },
              ].map((item) => (
                <div
                  key={item.key}
                  className="bg-[#F7F3E9] p-7 rounded-[2.5rem] flex items-center justify-between border border-gold/5 hover:border-gold/20 transition-all"
                >
                  <div className="overflow-hidden">
                    <p className="text-[9px] font-black text-gold uppercase tracking-[0.2em] mb-1">{item.label}</p>
                    <p className="text-lg md:text-2xl font-bold tracking-tight text-stone-800 truncate">{item.value}</p>
                  </div>

                  <button
                    onClick={() => handleCopy(item.value, item.key)}
                    className={`shrink-0 w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-md ${
                      copied === item.key ? 'bg-green-500 text-white' : 'bg-white text-gold hover:scale-110'
                    }`}
                  >
                    {copied === item.key ? <Check size={20} /> : <Copy size={20} />}
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowGiftModal(false)}
              className="w-full py-6 mt-10 border-t border-stone-100 text-stone-300 font-black uppercase text-[10px] tracking-[0.4em] hover:text-black transition-colors"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      {/* MODAL RSVP (Premium/Signature) */}
      {showRSVPModal && (
        <div className="fixed inset-0 z-[300] flex items-end md:items-center justify-center p-0 md:p-6">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-lg animate-fade-in" onClick={() => setShowRSVPModal(false)} />

          <div className="relative bg-white w-full max-w-2xl rounded-t-[3rem] md:rounded-[4rem] shadow-2xl animate-slide-up md:animate-modal-in overflow-hidden">
            <button
              onClick={() => setShowRSVPModal(false)}
              className="absolute top-8 right-8 text-stone-300 hover:text-black z-10"
            >
              <X size={32} />
            </button>

            {rsvpStep === 'form' ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  addRSVP(event.id, formData);
                  setRsvpStep('success');
                }}
                className="p-10 md:p-16 space-y-10"
              >
                <div className="text-center space-y-2">
                  <h3 className="text-6xl serif italic">Confirmar</h3>
                  <p className="text-stone-400 text-[10px] font-black uppercase tracking-[0.3em]">
                    ¿Venís a celebrar?
                  </p>
                </div>

                <div className="space-y-8">
                  <div className="space-y-3">
                    <label className="text-[9px] font-black uppercase text-gold tracking-widest ml-6">
                      Nombre del Invitado
                    </label>
                    <input
                      required
                      placeholder="Ej: Familia Rodriguez"
                      className="w-full px-10 py-6 bg-[#F7F3E9] border-none rounded-full text-stone-800 font-bold text-lg focus:ring-2 focus:ring-gold outline-none"
                      value={formData.guestName}
                      onChange={(e) => setFormData({ ...formData, guestName: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, status: 'confirmed' })}
                      className={`py-6 rounded-full font-black uppercase text-[10px] tracking-widest border-2 transition-all ${
                        formData.status === 'confirmed'
                          ? 'bg-gold border-gold text-white shadow-xl'
                          : 'bg-transparent border-stone-100 text-stone-300'
                      }`}
                    >
                      Asistiré
                    </button>

                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, status: 'declined' })}
                      className={`py-6 rounded-full font-black uppercase text-[10px] tracking-widest border-2 transition-all ${
                        formData.status === 'declined'
                          ? 'bg-stone-800 border-stone-800 text-white shadow-xl'
                          : 'bg-transparent border-stone-100 text-stone-300'
                      }`}
                    >
                      No podré ir
                    </button>
                  </div>

                  {formData.status === 'confirmed' && (
                    <div className="space-y-6 animate-fade-in">
                      <label className="text-[9px] text-stone-400 font-black uppercase tracking-[0.3em] ml-6">
                        Total de Personas
                      </label>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setFormData({ ...formData, guestsCount: n })}
                            className={`flex-1 py-4 rounded-2xl font-black text-xl transition-all ${
                              formData.guestsCount === n ? 'bg-black text-white' : 'bg-[#F7F3E9] text-stone-300'
                            }`}
                          >
                            {n}
                          </button>
                        ))}
                      </div>

                      <div className="space-y-2">
                        <label className="text-[9px] text-stone-400 font-black uppercase tracking-[0.3em] ml-6">
                          Restricciones alimentarias (opcional)
                        </label>
                        <div className="relative">
                          <Utensils className="absolute left-6 top-1/2 -translate-y-1/2 text-stone-300" size={18} />
                          <input
                            placeholder="Ej: sin gluten / vegetariano"
                            className="w-full pl-14 pr-10 py-5 bg-[#F7F3E9] border-none rounded-full text-stone-700 font-semibold focus:ring-2 focus:ring-gold outline-none"
                            value={formData.dietaryRestrictions}
                            onChange={(e) => setFormData({ ...formData, dietaryRestrictions: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-7 bg-black text-white rounded-full font-black uppercase tracking-[0.5em] shadow-2xl hover:bg-stone-800 transition-all text-[10px]"
                >
                  Enviar Confirmación
                </button>
              </form>
            ) : (
              <div className="p-16 md:p-24 text-center space-y-10 animate-fade-in">
                <div className="w-28 h-28 bg-gold/10 text-gold rounded-full flex items-center justify-center mx-auto ring-2 ring-gold/20">
                  <Check size={56} strokeWidth={3} />
                </div>
                <h3 className="text-5xl serif italic">¡Confirmado!</h3>
                <button
                  onClick={() => setShowRSVPModal(false)}
                  className="w-full py-6 bg-black text-white rounded-full font-black uppercase tracking-[0.4em] text-[10px] shadow-2xl"
                >
                  Cerrar
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default InvitationPage;
