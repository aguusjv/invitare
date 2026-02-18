import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Palette, 
  Type, 
  Image as ImageIcon, 
  Settings, 
  ArrowLeft, 
  Save, 
  Eye, 
  Sparkles,
  Smartphone,
  Check
} from 'lucide-react';
import Navbar from '../components/Navbar';
import { useApp } from '../AppContext';

const EditorPage: React.FC = () => {
  const { events, updateEvent } = useApp();
  const [selectedEventId, setSelectedEventId] = useState(events[0]?.id);
  const currentEvent = events.find(e => e.id === selectedEventId)!;
  
  const [activeTab, setActiveTab] = useState<'content' | 'design'>('content');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert('Cambios guardados con éxito (Demo)');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#FDFCF0]">
      <Navbar />
      
      <div className="max-w-[1600px] mx-auto pt-24 px-6 h-[calc(100vh-2rem)] flex gap-8">
        {/* Editor Sidebar */}
        <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-xl border border-gray-100 flex flex-col overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-gray-50">
            <button 
              onClick={() => setActiveTab('content')}
              className={`flex-1 py-6 font-bold text-sm tracking-widest uppercase transition-all ${activeTab === 'content' ? 'text-black border-b-2 border-black' : 'text-gray-400'}`}
            >
              Contenido
            </button>
            <button 
              onClick={() => setActiveTab('design')}
              className={`flex-1 py-6 font-bold text-sm tracking-widest uppercase transition-all ${activeTab === 'design' ? 'text-black border-b-2 border-black' : 'text-gray-400'}`}
            >
              Diseño
            </button>
          </div>

          {/* Form Scroll Area */}
          <div className="flex-1 overflow-y-auto p-10 space-y-10">
            {activeTab === 'content' ? (
              <>
                <div className="space-y-4">
                  <label className="block text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Título del Evento</label>
                  <input 
                    type="text" 
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-gold outline-none"
                    value={currentEvent.title}
                    onChange={e => updateEvent({...currentEvent, title: e.target.value})}
                  />
                </div>

                <div className="space-y-4">
                  <label className="block text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Mensaje de Bienvenida</label>
                  <textarea 
                    rows={4}
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-gold outline-none resize-none"
                    value={currentEvent.message}
                    onChange={e => updateEvent({...currentEvent, message: e.target.value})}
                  />
                  <button className="flex items-center gap-2 text-gold text-xs font-bold hover:brightness-90">
                    <Sparkles size={14} /> Sugerir con IA
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <label className="block text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Fecha</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-gold outline-none text-sm"
                      value={currentEvent.date}
                      onChange={e => updateEvent({...currentEvent, date: e.target.value})}
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="block text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Hora</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-gold outline-none text-sm"
                      /* Fix: use displayDate as a top-level placeholder for time info which is not in EventData */
                      value={currentEvent.displayDate}
                      onChange={e => updateEvent({...currentEvent, displayDate: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="block text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Dress Code</label>
                  <select 
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-gold outline-none appearance-none"
                    value={currentEvent.dressCode}
                    onChange={e => updateEvent({...currentEvent, dressCode: e.target.value})}
                  >
                    <option>Black Tie</option>
                    <option>Black Tie Optional</option>
                    <option>Elegante Sport</option>
                    <option>Casual Chic</option>
                  </select>
                </div>
              </>
            ) : (
              <>
                <div className="space-y-6">
                  <label className="block text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Paleta de Colores</label>
                  <div className="grid grid-cols-4 gap-4">
                    {['#FDFCF0', '#F7F3E9', '#FFFFFF', '#1A1A1A'].map(color => (
                      <button 
                        key={color} 
                        className={`aspect-square rounded-full border-2 transition-all ${color === '#FDFCF0' ? 'border-gold p-1' : 'border-transparent'}`}
                      >
                        <div className="w-full h-full rounded-full" style={{backgroundColor: color}}></div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <label className="block text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Tipografía</label>
                  <div className="space-y-3">
                    <button className="w-full p-4 rounded-xl border border-gold bg-gold/5 flex items-center justify-between">
                      <span className="serif text-lg">Playfair Display</span>
                      <Check size={16} className="text-gold" />
                    </button>
                    <button className="w-full p-4 rounded-xl border border-gray-100 text-gray-400 hover:border-gray-300 flex items-center justify-between">
                      <span className="font-sans text-lg">Inter / Modern</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-6">
                  <label className="block text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Estilo de Botones</label>
                  <div className="flex gap-4">
                    <div className="w-full h-12 bg-black rounded-full"></div>
                    <div className="w-full h-12 bg-black rounded-lg"></div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Footer Actions */}
          <div className="p-8 border-t border-gray-50 flex gap-4">
            <Link to={`/ejemplo/${currentEvent.id}`} className="flex-1 py-4 border border-gray-200 rounded-full font-bold text-center hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
              <Eye size={18} /> Previsualizar
            </Link>
            <button 
              onClick={handleSave}
              className="flex-1 py-4 bg-black text-white rounded-full font-bold shadow-xl shadow-black/10 hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
            >
              {isSaving ? 'Guardando...' : <><Save size={18} /> Guardar</>}
            </button>
          </div>
        </div>

        {/* Live Preview (Simulated Phone) */}
        <div className="flex-1 hidden md:flex flex-col items-center justify-center p-12 bg-white/50 backdrop-blur-xl rounded-[3rem] border border-white/40">
          <div className="flex items-center gap-4 mb-8 text-gray-400 uppercase tracking-widest text-xs font-bold">
            <Smartphone size={16} /> Vista Previa en Vivo
          </div>
          
          <div className="relative w-[380px] h-[780px] bg-black rounded-[3.5rem] p-3 shadow-2xl border-[8px] border-gray-900">
            {/* Phone Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-gray-900 rounded-b-3xl z-20"></div>
            
            <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
              {/* Actual Invitation Mock */}
              <div className="h-full overflow-y-auto">
                <div className="relative h-64 overflow-hidden">
                  <img src={currentEvent.heroImage} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/20"></div>
                </div>
                <div className="p-8 text-center">
                  <h2 className="text-3xl font-bold serif mb-4">{currentEvent.title}</h2>
                  <p className="text-gray-400 text-sm italic mb-8">{currentEvent.message}</p>
                  
                  <div className="space-y-6 border-y border-gray-50 py-8">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gold mb-1">FECHA</p>
                      <p className="text-sm font-medium">{currentEvent.date}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gold mb-1">LUGAR</p>
                      {/* Fix: fallback to party or ceremony name as 'location' is not a property on EventData */}
                      <p className="text-sm font-medium">{currentEvent.party?.name || currentEvent.ceremony?.name || 'Ubicación'}</p>
                    </div>
                  </div>

                  <button className="w-full py-4 bg-black text-white rounded-full font-bold text-sm mt-8">
                    CONFIRMAR RSVP
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditorPage;