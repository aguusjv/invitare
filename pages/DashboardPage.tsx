
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Search, 
  Download, 
  Send, 
  Plus, 
  ChevronRight, 
  LayoutDashboard,
  CalendarDays,
  Utensils
} from 'lucide-react';
import { useApp } from '../AppContext';
import { RSVP } from '../types';
import Navbar from '../components/Navbar';

const DashboardPage: React.FC = () => {
  const { events, rsvps } = useApp();
  const [selectedEventId, setSelectedEventId] = useState(events[0]?.id);
  const [searchTerm, setSearchTerm] = useState('');
  
  const currentRSVPs = rsvps[selectedEventId || ''] || [];

  const filteredRSVPs = currentRSVPs.filter(r => 
    r.guestName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    confirmed: currentRSVPs.filter(r => r.status === 'confirmed').length,
    declined: currentRSVPs.filter(r => r.status === 'declined').length,
    pending: 45,
    totalGuests: currentRSVPs.reduce((acc, r) => acc + (r.status === 'confirmed' ? r.guestsCount : 0), 0)
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        {/* EXPLANATORY HEADER */}
        <div className="bg-purple-50 border border-purple-100 p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-6 mb-12 animate-fade-in shadow-sm">
          <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center text-white shrink-0 shadow-lg">
            <LayoutDashboard size={32} />
          </div>
          <div className="text-center md:text-left">
            <h4 className="font-bold text-purple-900 serif text-2xl italic">Exclusivo Plan Signature</h4>
            <p className="text-purple-700/70 max-w-2xl text-sm font-medium uppercase tracking-widest">Centro de Control del Anfitrión</p>
            <p className="text-stone-500 mt-2">Esta herramienta permite a tus clientes del Plan Signature gestionar todo el evento de forma profesional y centralizada.</p>
          </div>
        </div>

        {/* Header with Selector */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-2 serif italic text-black">Gestión de Invitados</h1>
            <div className="flex items-center gap-2 text-stone-400">
              <CalendarDays size={18} />
              <select 
                className="bg-transparent border-none font-bold focus:ring-0 cursor-pointer text-gold uppercase tracking-widest text-xs"
                value={selectedEventId}
                onChange={e => setSelectedEventId(e.target.value)}
              >
                {events.map(e => (
                  <option key={e.id} value={e.id}>{e.title}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-6 py-3 bg-white border border-stone-200 rounded-full text-xs font-bold uppercase tracking-widest hover:shadow-md transition-all">
              <Download size={18} /> Exportar Excel
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatCard title="Confirmados" value={stats.confirmed} icon={<CheckCircle2 className="text-green-500" />} />
          <StatCard title="No Asistirán" value={stats.declined} icon={<XCircle className="text-red-500" />} />
          <StatCard title="Pendientes" value={stats.pending} icon={<Clock className="text-stone-400" />} />
          <StatCard title="Total Personas" value={stats.totalGuests} icon={<Users className="text-gold" />} />
        </div>

        {/* Main Table Area */}
        <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-stone-100">
          <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
            <h2 className="text-2xl font-bold serif italic text-black">Lista de Invitados</h2>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300" size={18} />
              <input 
                type="text" 
                placeholder="Buscar invitado..."
                className="w-full pl-12 pr-6 py-3 bg-stone-50 border-none rounded-2xl focus:ring-1 focus:ring-gold outline-none text-sm font-medium"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-[10px] font-black uppercase tracking-[0.2em] text-stone-300 border-b border-stone-50">
                  <th className="pb-6 pl-4">Invitado</th>
                  <th className="pb-6">Estado</th>
                  <th className="pb-6 text-center">Personas</th>
                  <th className="pb-6">Restricciones</th>
                  <th className="pb-6 text-right pr-4">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-50">
                {filteredRSVPs.length > 0 ? filteredRSVPs.map(rsvp => (
                  <tr key={rsvp.id} className="group hover:bg-stone-50/50 transition-colors">
                    <td className="py-6 pl-4">
                      <p className="font-bold text-black text-sm">{rsvp.guestName}</p>
                      <p className="text-[10px] text-stone-400 font-medium">{new Date(rsvp.timestamp).toLocaleTimeString()}</p>
                    </td>
                    <td className="py-6"><StatusBadge status={rsvp.status} /></td>
                    <td className="py-6 text-center font-bold text-stone-600">{rsvp.guestsCount}</td>
                    <td className="py-6">
                      {rsvp.dietaryRestrictions ? (
                        <div className="flex items-center gap-2 text-[10px] font-bold bg-gold/5 text-gold px-3 py-1.5 rounded-full w-fit">
                          <Utensils size={10} /> {rsvp.dietaryRestrictions}
                        </div>
                      ) : <span className="text-stone-300">-</span>}
                    </td>
                    <td className="py-6 text-right pr-4">
                      <button className="p-2.5 text-stone-300 hover:text-gold transition-all"><Send size={16} /></button>
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan={5} className="py-20 text-center text-stone-400 italic">No hay registros aún.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon }: any) => (
  <div className="bg-white p-8 rounded-[2rem] border border-stone-100 shadow-sm group hover:border-gold transition-all">
    <div className="flex items-center justify-between mb-6">
      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">{title}</span>
      <div className="p-2.5 bg-stone-50 rounded-xl text-stone-400 group-hover:text-gold group-hover:bg-gold/5 transition-all">{icon}</div>
    </div>
    <p className="text-4xl font-bold tracking-tighter serif text-black">{value}</p>
  </div>
);

const StatusBadge = ({ status }: { status: RSVP['status'] }) => {
  const styles = { confirmed: 'bg-green-50 text-green-600', pending: 'bg-stone-50 text-stone-400', declined: 'bg-red-50 text-red-600' };
  const labels = { confirmed: 'Confirmado', pending: 'Pendiente', declined: 'No asiste' };
  return <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${styles[status]}`}>{labels[status]}</span>;
};

export default DashboardPage;
