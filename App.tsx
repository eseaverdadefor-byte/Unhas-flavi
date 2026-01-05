
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight,
  User,
  Heart,
  Instagram,
  MapPin,
  Smartphone
} from 'lucide-react';
import { ServiceType, Appointment, DaySchedule, TimeSlot } from './types';
import { OPENING_HOUR, CLOSING_HOUR, SERVICES, DAYS_OF_WEEK, MONTHS, PRICE_SINGLE, PRICE_COMBO } from './constants';
import NailAssistant from './components/NailAssistant';

const App: React.FC = () => {
  // State
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedService, setSelectedService] = useState<ServiceType>(ServiceType.HANDS);
  const [selectedStartTime, setSelectedStartTime] = useState<string | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [clientName, setClientName] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [view, setView] = useState<'booking' | 'my-bookings'>('booking');

  // Load appointments from storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('unhas_flavi_appointments');
    if (saved) {
      setAppointments(JSON.parse(saved));
    }
  }, []);

  // Save appointments to storage
  useEffect(() => {
    localStorage.setItem('unhas_flavi_appointments', JSON.stringify(appointments));
  }, [appointments]);

  // Generate Slots for the selected date
  const generateSlots = useCallback((): TimeSlot[] => {
    const slots: TimeSlot[] = [];
    const dateStr = selectedDate.toISOString().split('T')[0];
    
    for (let h = OPENING_HOUR; h < CLOSING_HOUR; h++) {
      const timeStr = `${h.toString().padStart(2, '0')}:00`;
      const isBooked = appointments.some(app => 
        app.date === dateStr && (
          app.time === timeStr || 
          (app.service === ServiceType.BOTH && app.time === `${(h-1).toString().padStart(2, '0')}:00`)
        )
      );
      slots.push({ time: timeStr, available: !isBooked });
    }
    return slots;
  }, [selectedDate, appointments]);

  const slots = generateSlots();

  const handleDateChange = (days: number) => {
    const nextDate = new Date(selectedDate);
    nextDate.setDate(selectedDate.getDate() + days);
    
    // Skip Sundays
    if (nextDate.getDay() === 0) {
      nextDate.setDate(nextDate.getDate() + (days > 0 ? 1 : -1));
    }
    setSelectedDate(nextDate);
    setSelectedStartTime(null);
  };

  const isSlotValid = (time: string) => {
    const startIndex = slots.findIndex(s => s.time === time);
    const service = SERVICES.find(s => s.id === selectedService);
    if (!service) return false;

    for (let i = 0; i < service.slotsNeeded; i++) {
      const slot = slots[startIndex + i];
      if (!slot || !slot.available) return false;
    }
    return true;
  };

  const handleBooking = () => {
    if (!selectedStartTime || !clientName.trim()) return;

    const serviceData = SERVICES.find(s => s.id === selectedService);
    const dateStr = selectedDate.toISOString().split('T')[0];

    const newAppointment: Appointment = {
      id: Math.random().toString(36).substr(2, 9),
      date: dateStr,
      time: selectedStartTime,
      service: selectedService,
      clientName,
      totalPrice: serviceData?.price || 0
    };

    setAppointments(prev => [...prev, newAppointment]);
    setBookingSuccess(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setBookingSuccess(false);
      setSelectedStartTime(null);
      setClientName('');
    }, 3000);
  };

  const myBookings = appointments.filter(app => app.clientName.toLowerCase() === clientName.toLowerCase() && clientName.length > 0);

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-white px-6 py-8 shadow-sm border-b border-rose-100 sticky top-0 z-10">
        <div className="max-w-md mx-auto flex flex-col items-center">
          <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mb-4">
            <Heart className="w-8 h-8 text-rose-400 fill-rose-400" />
          </div>
          <h1 className="text-3xl font-serif text-gray-800">Unhas de Flavi</h1>
          <p className="text-rose-400 text-sm tracking-widest uppercase mt-1">Nail Art & Care</p>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 mt-8">
        
        {/* Navigation Tabs */}
        <div className="flex bg-rose-50 p-1 rounded-xl mb-8">
          <button 
            onClick={() => setView('booking')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${view === 'booking' ? 'bg-white shadow-sm text-gray-800' : 'text-gray-500'}`}
          >
            Novo Horário
          </button>
          <button 
            onClick={() => setView('my-bookings')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${view === 'my-bookings' ? 'bg-white shadow-sm text-gray-800' : 'text-gray-500'}`}
          >
            Meus Agendamentos
          </button>
        </div>

        {view === 'booking' ? (
          <div className="space-y-8 animate-fade-in">
            {/* Step 1: Service Selection */}
            <section>
              <h2 className="text-xl font-serif text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-6 h-6 bg-rose-400 text-white rounded-full text-xs flex items-center justify-center font-sans">1</span>
                Escolha o Serviço
              </h2>
              <div className="grid grid-cols-1 gap-3">
                {SERVICES.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      setSelectedService(s.id);
                      setSelectedStartTime(null);
                    }}
                    className={`text-left p-4 rounded-2xl border transition-all ${
                      selectedService === s.id 
                        ? 'border-rose-400 bg-rose-50 ring-1 ring-rose-400' 
                        : 'border-gray-100 bg-white hover:border-rose-200'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-gray-800">{s.label}</p>
                        <p className="text-xs text-gray-500 mt-1">{s.description}</p>
                        <p className="text-xs text-rose-500 mt-2 font-medium">
                          {s.slotsNeeded > 1 ? `Requer ${s.slotsNeeded} horas seguidas` : 'Duração: 1 hora'}
                        </p>
                      </div>
                      <span className="text-rose-500 font-bold">R$ {s.price}</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Step 2: Date Selection */}
            <section>
              <h2 className="text-xl font-serif text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-6 h-6 bg-rose-400 text-white rounded-full text-xs flex items-center justify-center font-sans">2</span>
                Selecione a Data
              </h2>
              <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                <button onClick={() => handleDateChange(-1)} className="p-2 hover:bg-rose-50 rounded-full text-rose-400">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="text-center">
                  <p className="text-xs text-gray-400 uppercase tracking-tighter">{MONTHS[selectedDate.getMonth()]}</p>
                  <p className="text-lg font-bold text-gray-800">
                    {DAYS_OF_WEEK[selectedDate.getDay()]}, {selectedDate.getDate()}
                  </p>
                </div>
                <button onClick={() => handleDateChange(1)} className="p-2 hover:bg-rose-50 rounded-full text-rose-400">
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </section>

            {/* Step 3: Time Selection */}
            <section>
              <h2 className="text-xl font-serif text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-6 h-6 bg-rose-400 text-white rounded-full text-xs flex items-center justify-center font-sans">3</span>
                Escolha o Horário
              </h2>
              <div className="grid grid-cols-3 gap-3">
                {slots.map((slot) => {
                  const valid = slot.available && isSlotValid(slot.time);
                  return (
                    <button
                      key={slot.time}
                      disabled={!valid}
                      onClick={() => setSelectedStartTime(slot.time)}
                      className={`py-3 rounded-xl border text-sm font-medium transition-all ${
                        selectedStartTime === slot.time
                          ? 'bg-rose-400 text-white border-rose-400 shadow-lg scale-105'
                          : valid
                          ? 'bg-white border-gray-100 text-gray-700 hover:border-rose-200'
                          : 'bg-gray-50 border-gray-50 text-gray-300 cursor-not-allowed line-through'
                      }`}
                    >
                      {slot.time}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 4: Finalize */}
            {selectedStartTime && (
              <section className="animate-slide-up">
                <h2 className="text-xl font-serif text-gray-800 mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 bg-rose-400 text-white rounded-full text-xs flex items-center justify-center font-sans">4</span>
                  Identifique-se
                </h2>
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-rose-100 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase mb-2">Seu Nome Completo</label>
                    <input
                      type="text"
                      placeholder="Como podemos te chamar?"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-rose-200 outline-none"
                    />
                  </div>
                  
                  <div className="pt-4 border-t border-gray-50 flex justify-between items-center">
                    <div>
                      <p className="text-xs text-gray-400">Total à pagar</p>
                      <p className="text-2xl font-bold text-gray-800">R$ {SERVICES.find(s => s.id === selectedService)?.price}</p>
                    </div>
                    <button
                      onClick={handleBooking}
                      disabled={!clientName.trim() || bookingSuccess}
                      className="bg-rose-400 text-white px-8 py-3 rounded-xl font-bold hover:bg-rose-500 transition-colors shadow-md disabled:opacity-50"
                    >
                      {bookingSuccess ? (
                        <span className="flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5" /> Reservado!
                        </span>
                      ) : (
                        "Confirmar"
                      )}
                    </button>
                  </div>
                </div>
              </section>
            )}

            <NailAssistant />
          </div>
        ) : (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
               <label className="block text-xs font-semibold text-gray-400 uppercase mb-2">Digite seu nome para buscar</label>
               <input
                  type="text"
                  placeholder="Nome usado no agendamento"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-50 border-none rounded-lg focus:ring-2 focus:ring-rose-200 outline-none"
                />
            </div>

            {myBookings.length > 0 ? (
              <div className="space-y-4">
                {myBookings.map((app) => (
                  <div key={app.id} className="bg-white p-4 rounded-2xl shadow-sm border-l-4 border-rose-400 flex justify-between items-center">
                    <div>
                      <p className="font-bold text-gray-800">{app.service}</p>
                      <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
                        <CalendarIcon className="w-4 h-4" />
                        <span>{app.date.split('-').reverse().join('/')}</span>
                        <Clock className="w-4 h-4 ml-2" />
                        <span>{app.time}</span>
                      </div>
                    </div>
                    <p className="font-bold text-rose-500">R$ {app.totalPrice}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-gray-400">
                <User className="w-12 h-12 mx-auto opacity-20 mb-4" />
                <p>Nenhum agendamento encontrado.</p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer / Contact */}
      <footer className="mt-12 bg-white border-t border-rose-100 py-10 px-6">
        <div className="max-w-md mx-auto grid grid-cols-2 gap-8">
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-gray-800">Contatos</h4>
            <a href="#" className="flex items-center gap-2 text-sm text-gray-500 hover:text-rose-400">
              <Instagram className="w-4 h-4" /> @unhasdeflavi
            </a>
            <a href="#" className="flex items-center gap-2 text-sm text-gray-500 hover:text-rose-400">
              <Smartphone className="w-4 h-4" /> (31) 99999-9999
            </a>
          </div>
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-gray-800">Localização</h4>
            <p className="flex items-start gap-2 text-xs text-gray-500">
              <MapPin className="w-4 h-4 mt-1 shrink-0" />
              Rua das Flores, 123 - Centro, Minas Gerais
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
