"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Check, Star, Gift, Shield } from "lucide-react"

export default function FinalPage() {
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 36 })

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (minutes: number, seconds: number) => {
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#0a0f00] to-black">
      <div className="max-w-[420px] mx-auto px-4 py-6 space-y-5">
        
        {/* 1. Card Diagnostico */}
        <div className="bg-gradient-to-br from-[#1a1f0a]/80 to-black/60 border border-[#869b26]/40 rounded-2xl p-5 shadow-lg shadow-[#869b26]/10">
          {/* Badge */}
          <div className="flex items-center gap-2 mb-4">
            <Check className="w-4 h-4 text-[#869b26]" />
            <span className="text-[#869b26] text-xs font-semibold tracking-wide">TU DIAGNÓSTICO</span>
          </div>
          
          {/* Headline */}
          <h1 className="text-xl font-bold text-white leading-tight mb-4">
            TU ABDOMEN HA PASADO POR LA MAYOR TRANSFORMACIÓN POSIBLE.{" "}
            <span className="text-[#869b26]">NECESITA UNA RECONSTRUCCIÓN REAL.</span>
          </h1>
          
          {/* Texto explicativo */}
          <p className="text-gray-400 text-sm leading-relaxed">
            Lo que sientes no es debilidad. Es una desconexión muscular profunda.
          </p>
          <p className="text-gray-400 text-sm leading-relaxed mt-2">
            La buena noticia: tiene una solución específica — y no depende de más esfuerzo. Depende del método correcto.
          </p>
        </div>

        {/* 2. Prova Social - Depoimentos */}
        <div className="space-y-3">
          {/* Depoimento 1 - Expert */}
          <div className="bg-black/40 border border-white/10 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#869b26] flex-shrink-0">
                <Image 
                  src="/expert-sitting.webp" 
                  alt="Dani Castro" 
                  width={48} 
                  height={48}
                  priority
                  className="object-cover object-top w-full h-full"
                />
              </div>
              <div className="flex-1">
                <p className="text-[#869b26] font-semibold text-sm">Dani Castro</p>
                <p className="text-gray-500 text-xs">Especialista en Abdomen Femenino - MAP</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm mt-3 italic leading-relaxed">
              "He creado MAP precisamente para mujeres como tú. Porque me di cuenta de que ningún método tradicional atiende de verdad a estas mujeres."
            </p>
          </div>

          {/* Depoimento 2 - Cliente */}
          <div className="bg-black/40 border border-white/10 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-[#869b26]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#869b26] font-bold text-sm">CF</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-white font-semibold text-sm">Camila F. - 2 hijos</p>
                </div>
                <div className="flex gap-0.5 mt-0.5">
                  {[1,2,3,4,5].map((i) => (
                    <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-300 text-sm mt-3 italic leading-relaxed">
              "Tenía diástasis grado 2. En 8 semanas de MAP he notado lo que 2 años de fisioterapia no me habían dado."
            </p>
          </div>
        </div>

        {/* 3. Separador */}
        <div className="flex items-center gap-4 py-2">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-gray-500 text-xs font-medium tracking-wider">TU PLAN ESTÁ LISTO</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* 4. Card Principal da Oferta */}
        <div className="bg-gradient-to-br from-[#1a1f0a]/90 to-black/70 border border-[#869b26]/50 rounded-2xl p-5 shadow-xl shadow-[#869b26]/20">
          {/* Badge */}
          <div className="flex items-center gap-2 mb-3">
            <Check className="w-4 h-4 text-[#869b26]" />
            <span className="text-[#869b26] text-xs font-semibold tracking-wide">PLAN PERSONALIZADO DESBLOQUEADO</span>
          </div>

          {/* Nome do Produto */}
          <h2 className="text-3xl font-black text-white mb-1">MAP</h2>
          <p className="text-[#869b26] font-medium text-base mb-3">Reconstrucción Posparto</p>
          
          {/* Descricao */}
          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            Creado para quienes han pasado por un embarazo y necesitan reconectar el abdomen de dentro hacia fuera.
          </p>

          {/* 5. Lista de Beneficios */}
          <div className="space-y-2 mb-5">
            <p className="text-white text-xs font-semibold tracking-wide mb-2">QUÉ INCLUYE:</p>
            {[
              "12 semanas de entrenamiento progresivo y estructurado",
              "Técnicas de LPF, Bracing e Hipopresivos integradas",
              "Método para cerrar la diástasis, definir y reducir grasa",
              "Sesiones de 10 a 20 min — sin material",
              "Acceso inmediato desde el móvil"
            ].map((benefit, index) => (
              <div key={index} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#869b26] flex-shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm">{benefit}</span>
              </div>
            ))}
          </div>

          {/* 6. Area de Preco */}
          <div className="bg-black/50 rounded-xl p-4 mb-4">
            <p className="text-gray-500 text-sm line-through mb-1">Antes €97</p>
            <div className="flex items-baseline gap-1">
              <span className="text-white text-sm">€</span>
              <span className="text-white text-4xl font-black">29</span>
            </div>
            <p className="text-gray-400 text-xs mt-1">Acceso inmediato</p>
          </div>

          {/* 7. Oferta Bonus */}
          <div className="bg-[#869b26]/10 border border-[#869b26]/30 rounded-xl p-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#869b26]/20 flex items-center justify-center flex-shrink-0">
              <Gift className="w-5 h-5 text-[#869b26]" />
            </div>
            <div className="flex-1">
              <p className="text-white text-sm font-medium">
                Regalo: 1.er ciclo de activación por <span className="text-[#869b26]">R$69</span>
              </p>
              <p className="text-[#869b26] text-xs">— solo por completar el diagnóstico</p>
            </div>
          </div>
        </div>

        {/* 8. Escassez / Timer */}
        <div className="bg-black/60 border border-white/10 rounded-xl p-3 flex items-center justify-center gap-2">
          <span className="text-gray-400 text-sm">Oferta reservada por:</span>
          <span className="text-[#869b26] font-bold text-lg font-mono">
            {formatTime(timeLeft.minutes, timeLeft.seconds)}
          </span>
        </div>

        {/* 9. Botao CTA */}
        <Button
          onClick={() => window.open("https://pay.kiwify.com.br/", "_blank")}
          className="w-full py-7 rounded-xl text-white font-bold text-lg bg-[#869b26] hover:bg-[#6b7d1e] transition-all shadow-lg shadow-[#869b26]/30 hover:shadow-[#869b26]/50"
        >
          QUIERO MI PLAN MAP AHORA
        </Button>

        {/* 10. Garantia */}
        <div className="flex items-center justify-center gap-2 py-2">
          <Shield className="w-4 h-4 text-gray-500" />
          <span className="text-gray-500 text-xs font-medium tracking-wide">
            7 DÍAS DE GARANTÍA — SIN PREGUNTAS
          </span>
        </div>

      </div>
    </div>
  )
}
