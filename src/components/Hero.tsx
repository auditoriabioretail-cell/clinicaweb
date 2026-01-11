"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Users,
  FileText,
  CalendarCheck,
  Shield,
  Sparkles,
  Play,
} from "lucide-react";
import RegistroModal from "./RegistroModal";

const features = [
  { icon: Users, text: "Gestión de Pacientes" },
  { icon: FileText, text: "Historiales Clínicos" },
  { icon: CalendarCheck, text: "Agenda Inteligente" },
  { icon: Shield, text: "Datos Seguros" },
];

const stats = [
  { value: "500+", label: "Clínicas Activas" },
  { value: "50K+", label: "Pacientes Gestionados" },
  { value: "99.9%", label: "Disponibilidad" },
];

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="relative min-h-screen gradient-hero overflow-hidden">
        {/* Elementos decorativos de fondo */}
        <div className="absolute inset-0 pattern-dots opacity-40" />
        
        {/* Círculos decorativos */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-[#14b8a6]/20 to-[#22c55e]/20 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-tr from-[#0d9488]/15 to-[#5eead4]/15 rounded-full blur-3xl animate-pulse-soft delay-300" />
        
        {/* Líneas decorativas */}
        <div className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#14b8a6]/20 to-transparent" />
        <div className="absolute top-2/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#22c55e]/15 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 lg:pt-40 lg:pb-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Contenido principal */}
            <div className="text-center lg:text-left space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f0fdfa] border border-[#99f6e4] animate-fade-in-up opacity-0">
                <Sparkles className="w-4 h-4 text-[#0d9488]" />
                <span className="text-sm font-semibold text-[#0d9488]">
                  Plataforma #1 en Gestión Clínica
                </span>
              </div>

              {/* Título principal */}
              <div className="space-y-4 animate-fade-in-up opacity-0 delay-100">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight">
                  <span className="text-[#0f172a]">Gestión</span>
                  <br />
                  <span className="text-gradient">Clínica Integral</span>
                </h1>
                <p className="text-lg sm:text-xl text-[#64748b] max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Transforma la administración de tu centro médico con nuestra plataforma 
                  inteligente. Simplifica procesos, mejora la atención y potencia el 
                  crecimiento de tu práctica.
                </p>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up opacity-0 delay-200">
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 overflow-hidden rounded-full bg-gradient-to-r from-[#0d9488] to-[#14b8a6] text-white font-semibold text-base shadow-xl shadow-[#0d9488]/30 hover:shadow-2xl hover:shadow-[#0d9488]/40 transition-all duration-300 hover:-translate-y-1"
                >
                  <span className="relative z-10">Comenzar Gratis</span>
                  <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#14b8a6] to-[#22c55e] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
                
                <button className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white border-2 border-[#e2e8f0] text-[#334155] font-semibold text-base hover:border-[#0d9488] hover:text-[#0d9488] transition-all duration-300 shadow-lg shadow-slate-900/5 hover:shadow-xl">
                  <div className="relative">
                    <div className="absolute inset-0 bg-[#0d9488]/10 rounded-full scale-0 group-hover:scale-150 transition-transform duration-500" />
                    <Play className="w-5 h-5 relative z-10" fill="currentColor" />
                  </div>
                  <span>Ver Demo</span>
                </button>
              </div>

              {/* Features rápidas */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-4 animate-fade-in-up opacity-0 delay-300">
                {features.map((feature, index) => (
                  <div
                    key={feature.text}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/60 backdrop-blur-sm border border-[#e2e8f0] hover:border-[#99f6e4] hover:bg-white transition-all duration-300 group"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-[#f0fdfa] to-[#ccfbf1] flex items-center justify-center group-hover:from-[#ccfbf1] group-hover:to-[#99f6e4] transition-all duration-300">
                      <feature.icon className="w-5 h-5 text-[#0d9488]" />
                    </div>
                    <span className="text-sm font-medium text-[#334155]">
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual / Ilustración */}
            <div className="relative animate-slide-in-right opacity-0 delay-200">
              {/* Card principal */}
              <div className="relative bg-white rounded-3xl shadow-2xl shadow-slate-900/10 p-8 border border-slate-100 overflow-hidden">
                {/* Header de la card */}
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-xl font-bold text-[#0f172a]">Dashboard</h3>
                    <p className="text-[#64748b] text-sm">Vista general del día</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-3 w-3 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22c55e] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-[#22c55e]"></span>
                    </span>
                    <span className="text-sm text-[#22c55e] font-medium">En línea</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="text-center p-4 rounded-2xl bg-gradient-to-br from-[#f8fafc] to-[#f1f5f9]"
                    >
                      <div className="text-2xl font-bold text-gradient">
                        {stat.value}
                      </div>
                      <div className="text-xs text-[#64748b] font-medium mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Lista de próximas citas */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-[#475569] flex items-center gap-2">
                    <CalendarCheck className="w-4 h-4 text-[#0d9488]" />
                    Próximas Citas
                  </h4>
                  {[
                    { name: "María García", time: "09:00", type: "Consulta General" },
                    { name: "Carlos López", time: "10:30", type: "Seguimiento" },
                    { name: "Ana Martínez", time: "12:00", type: "Primera Visita" },
                  ].map((cita, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#f8fafc] hover:bg-[#f0fdfa] transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#14b8a6] to-[#22c55e] flex items-center justify-center text-white font-semibold text-sm">
                          {cita.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div>
                          <p className="font-medium text-[#1e293b] text-sm">
                            {cita.name}
                          </p>
                          <p className="text-xs text-[#64748b]">{cita.type}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-semibold text-[#0d9488]">
                          {cita.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Decoración de la card */}
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-[#14b8a6]/10 to-[#22c55e]/10 rounded-full blur-2xl" />
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gradient-to-tr from-[#0d9488]/10 to-[#5eead4]/10 rounded-full blur-2xl" />
              </div>

              {/* Cards flotantes decorativas */}
              <div className="absolute -top-4 -left-4 lg:-left-8 bg-white rounded-2xl shadow-xl shadow-slate-900/10 p-4 border border-slate-100 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#22c55e] to-[#16a34a] flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-[#64748b]">Cita confirmada</p>
                    <p className="text-sm font-semibold text-[#0f172a]">+15 hoy</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 lg:-right-8 bg-white rounded-2xl shadow-xl shadow-slate-900/10 p-4 border border-slate-100 animate-float delay-500">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0d9488] to-[#14b8a6] flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-[#64748b]">Nuevos pacientes</p>
                    <p className="text-sm font-semibold text-[#0f172a]">+128 este mes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust badges */}
          <div className="mt-20 lg:mt-32 text-center animate-fade-in opacity-0 delay-600">
            <p className="text-sm text-[#94a3b8] font-medium mb-6 uppercase tracking-wider">
              Confían en nosotros
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16 opacity-60">
              {["Hospital Central", "Clínica San José", "Centro Médico Elite", "Salud Plus", "MediCare"].map(
                (partner) => (
                  <div
                    key={partner}
                    className="text-lg lg:text-xl font-bold text-[#94a3b8] hover:text-[#64748b] transition-colors"
                  >
                    {partner}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Modal de Registro */}
      <RegistroModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
