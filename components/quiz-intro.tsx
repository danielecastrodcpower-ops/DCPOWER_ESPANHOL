"use client"

import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

interface QuizIntroProps {
  onStart: () => void
}

export function QuizIntro({ onStart }: QuizIntroProps) {
  const handleStart = () => {
    onStart()
  }

  return (
    <div className="min-h-screen flex flex-col justify-center px-6 py-12 md:py-16">
      <div className="max-w-lg w-full mx-auto space-y-8 md:space-y-10">
        {/* Label superior */}
        <div className="flex items-center gap-2">
          <span className="text-[#869b26] text-sm font-medium tracking-wide">—</span>
          <span className="text-[#869b26] text-sm font-medium tracking-wide uppercase">Diagnóstico Gratis</span>
        </div>

        {/* Titulo Principal */}
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight">
          Descubre en 3 minutos por qué tu barriga sigue hacia fuera <span className="text-[#869b26]">(aunque entrenes o hagas dieta)</span>
        </h1>

        {/* Subtexto */}
        <p className="text-gray-400 text-base md:text-lg leading-relaxed">
          Responde unas preguntas y recibe tu diagnóstico personalizado + un plan de acción específico para TU tipo de abdomen
        </p>

        {/* Bullets de curiosidade */}
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="text-[#869b26] font-bold flex-shrink-0">&#10003;</span>
            <span className="text-gray-300 text-sm md:text-base">Por qué hacer abdominales puede estar EMPEORANDO tu barriga</span>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-[#869b26] font-bold flex-shrink-0">&#10003;</span>
            <span className="text-gray-300 text-sm md:text-base">El error n.º 1 que mantiene abierta la diástasis (incluso años después del parto)</span>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-[#869b26] font-bold flex-shrink-0">&#10003;</span>
            <span className="text-gray-300 text-sm md:text-base">Cómo hay mujeres que están recuperando su abdomen en 8-12 semanas (sin dietas estrictas ni horas de entrenamiento)</span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-start gap-6 md:gap-10">
          <div className="flex flex-col">
            <span className="text-[#869b26] text-xl md:text-2xl font-bold">3.8K+</span>
            <span className="text-gray-500 text-xs uppercase tracking-wide">Mujeres Atendidas</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[#869b26] text-xl md:text-2xl font-bold">2min</span>
            <span className="text-gray-500 text-xs uppercase tracking-wide">Para Completar</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[#869b26] text-xl md:text-2xl font-bold">100%</span>
            <span className="text-gray-500 text-xs uppercase tracking-wide">Gratis</span>
          </div>
        </div>

        {/* CTA Button */}
        <div className="pt-4">
          <Button
            onClick={handleStart}
            size="lg"
            className="w-full bg-[#869b26] hover:bg-[#6b7d1e] text-white font-bold text-base md:text-lg py-7 rounded-xl transition-all duration-300 hover:scale-[1.02] uppercase tracking-wider shadow-lg shadow-[#869b26]/30"
          >
            INICIAR DIAGNÓSTICO
          </Button>
        </div>

        {/* Quienes ya lo han hecho */}
        <div className="flex flex-col items-center gap-2 pt-4">
          <span className="text-gray-500 text-sm uppercase tracking-wide">Quienes ya lo han hecho</span>
          <ChevronDown className="w-5 h-5 text-gray-500 animate-bounce" />
        </div>
      </div>
    </div>
  )
}
