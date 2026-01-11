"use client";

import { useState, useEffect } from "react";
import {
  X,
  User,
  Mail,
  Phone,
  Building2,
  Briefcase,
  Users,
  MessageSquare,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ChevronDown,
} from "lucide-react";

interface RegistroModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const cargosOptions = [
  "Director/a Médico",
  "Administrador/a",
  "Médico/a",
  "Enfermero/a",
  "Recepcionista",
  "Propietario/a",
  "Otro",
];

const empleadosOptions = [
  "1-5 empleados",
  "6-15 empleados",
  "16-30 empleados",
  "31-50 empleados",
  "Más de 50",
];

export default function RegistroModal({ isOpen, onClose }: RegistroModalProps) {
  const [formData, setFormData] = useState({
    nombreCompleto: "",
    email: "",
    telefono: "",
    nombreClinica: "",
    cargo: "",
    numEmpleados: "",
    mensaje: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus("idle");
    setErrorMessage("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Error al enviar el formulario");
      }

      setStatus("success");
      setFormData({
        nombreCompleto: "",
        email: "",
        telefono: "",
        nombreClinica: "",
        cargo: "",
        numEmpleados: "",
        mensaje: "",
      });

      setTimeout(() => {
        onClose();
        setStatus("idle");
      }, 3000);
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Error desconocido");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm"
        onClick={onClose}
        style={{ animation: "fadeIn 0.2s ease-out" }}
      />

      {/* Modal */}
      <div 
        className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
        style={{ animation: "fadeInUp 0.3s ease-out" }}
      >
        {/* Header */}
        <div className="relative bg-gradient-to-r from-[#0d9488] to-[#10b981] px-6 py-6">
          {/* Decoración */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 text-white/80 hover:text-white hover:bg-white/20 rounded-lg transition-all"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/20 text-white text-xs font-medium mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Prueba gratuita por 14 días</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Comienza tu transformación
            </h2>
            <p className="text-white/80 text-sm mt-1">
              Un especialista te contactará en menos de 24h
            </p>
          </div>
        </div>

        {/* Contenido */}
        <div className="px-6 py-5 max-h-[60vh] overflow-y-auto">
          {status === "success" ? (
            <div className="text-center py-10">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
                <CheckCircle2 className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                ¡Registro exitoso!
              </h3>
              <p className="text-slate-600">
                Nos pondremos en contacto contigo muy pronto.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {status === "error" && (
                <div className="flex items-start gap-3 p-3 rounded-lg bg-red-50 border border-red-100">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-600">{errorMessage}</p>
                </div>
              )}

              {/* Nombre completo */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Nombre completo <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                  <input
                    type="text"
                    name="nombreCompleto"
                    value={formData.nombreCompleto}
                    onChange={handleChange}
                    required
                    placeholder="Ej: Dr. Juan García"
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-slate-200 focus:border-[#0d9488] focus:ring-2 focus:ring-[#0d9488]/20 outline-none transition-all text-slate-900 placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Email profesional <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="correo@tuclinica.com"
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-slate-200 focus:border-[#0d9488] focus:ring-2 focus:ring-[#0d9488]/20 outline-none transition-all text-slate-900 placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Teléfono y Clínica - Grid 2 columnas */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Teléfono
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                    <input
                      type="tel"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      placeholder="+34 600..."
                      className="w-full pl-10 pr-3 py-2.5 text-sm rounded-lg border border-slate-200 focus:border-[#0d9488] focus:ring-2 focus:ring-[#0d9488]/20 outline-none transition-all text-slate-900 placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Clínica <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                    <input
                      type="text"
                      name="nombreClinica"
                      value={formData.nombreClinica}
                      onChange={handleChange}
                      required
                      placeholder="Nombre clínica"
                      className="w-full pl-10 pr-3 py-2.5 text-sm rounded-lg border border-slate-200 focus:border-[#0d9488] focus:ring-2 focus:ring-[#0d9488]/20 outline-none transition-all text-slate-900 placeholder:text-slate-400"
                    />
                  </div>
                </div>
              </div>

              {/* Cargo y Empleados - Grid 2 columnas */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Tu cargo
                  </label>
                  <div className="relative">
                    <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400 pointer-events-none" />
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <select
                      name="cargo"
                      value={formData.cargo}
                      onChange={handleChange}
                      className="w-full pl-10 pr-8 py-2.5 text-sm rounded-lg border border-slate-200 focus:border-[#0d9488] focus:ring-2 focus:ring-[#0d9488]/20 outline-none transition-all text-slate-900 appearance-none bg-white cursor-pointer"
                    >
                      <option value="" className="text-slate-400">Seleccionar</option>
                      {cargosOptions.map((cargo) => (
                        <option key={cargo} value={cargo}>{cargo}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Tamaño equipo
                  </label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400 pointer-events-none" />
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <select
                      name="numEmpleados"
                      value={formData.numEmpleados}
                      onChange={handleChange}
                      className="w-full pl-10 pr-8 py-2.5 text-sm rounded-lg border border-slate-200 focus:border-[#0d9488] focus:ring-2 focus:ring-[#0d9488]/20 outline-none transition-all text-slate-900 appearance-none bg-white cursor-pointer"
                    >
                      <option value="" className="text-slate-400">Seleccionar</option>
                      {empleadosOptions.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Mensaje */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  ¿Cómo podemos ayudarte?
                  <span className="text-slate-400 font-normal ml-1">(opcional)</span>
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3 w-4.5 h-4.5 text-slate-400" />
                  <textarea
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    rows={2}
                    placeholder="Cuéntanos brevemente qué necesitas..."
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-slate-200 focus:border-[#0d9488] focus:ring-2 focus:ring-[#0d9488]/20 outline-none transition-all text-slate-900 placeholder:text-slate-400 resize-none"
                  />
                </div>
              </div>

              {/* Botón submit */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-[#0d9488] to-[#10b981] text-white font-semibold text-sm shadow-lg shadow-[#0d9488]/25 hover:shadow-xl hover:shadow-[#0d9488]/30 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Enviando...</span>
                  </>
                ) : (
                  <span>Solicitar Prueba Gratuita</span>
                )}
              </button>

              <p className="text-[11px] text-center text-slate-400 leading-relaxed">
                Al enviar, aceptas nuestra{" "}
                <a href="#" className="text-[#0d9488] hover:underline">
                  Política de Privacidad
                </a>{" "}
                y{" "}
                <a href="#" className="text-[#0d9488] hover:underline">
                  Términos de Servicio
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
