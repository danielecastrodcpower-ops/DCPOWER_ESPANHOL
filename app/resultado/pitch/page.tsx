"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { QuizQuestion } from "@/components/quiz-question"
import { QuizHeader } from "@/components/quiz-header"
import { InstagramComments } from "@/components/instagram-comments"
import { Button } from "@/components/ui/button"

export default function PitchPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [points, setPoints] = useState(70)
  const [processingStep, setProcessingStep] = useState(0)
  const [phoneNumber, setPhoneNumber] = useState("")

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [currentStep])

  const handleAnswer = (question: string, answer: string) => {
    setAnswers((prev) => ({ ...prev, [question]: answer }))
    setPoints((prev) => prev + 10)
    setCurrentStep(currentStep + 1)
  }

  // Processing animation effect
  useEffect(() => {
    if (currentStep === 3) {
      const steps = [1, 2, 3, 4]
      let index = 0
      
      const interval = setInterval(() => {
        if (index < steps.length) {
          setProcessingStep(steps[index])
          index++
        } else {
          clearInterval(interval)
          // Ir para tela de captura de telefone apos processamento
          setTimeout(() => {
            setCurrentStep(4)
          }, 800)
        }
      }, 700)

      return () => clearInterval(interval)
    }
  }, [currentStep])

  // Formatar numero de telefone
  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/\D/g, "")
    const digits = numbers.slice(0, 9)
    if (digits.length <= 3) return digits
    if (digits.length <= 6) return `${digits.slice(0, 3)} ${digits.slice(3)}`
    return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value)
    setPhoneNumber(formatted)
  }

  const handlePhoneSubmit = () => {
    if (phoneNumber.replace(/\D/g, "").length >= 9) {
      setAnswers((prev) => ({ ...prev, telefone: phoneNumber }))
      router.push("/resultado/final")
    }
  }

  function renderContent() {
    // Pergunta 1 - Tempo disponivel
    if (currentStep === 1) {
      return (
        <>
          <QuizHeader points={points} currentStep={13} totalSteps={16} />
          <main className="min-h-screen pb-12">
            <QuizQuestion
              question="Si existiera un método que REALMENTE funciona, ¿cuánto tiempo al día podrías dedicarle?"
              explanation="Sé realista: montaremos tu plan a partir de esto"
              options={[
                { label: "5-10 minutos (mi día a día es muy ajetreado)" }, 
                { label: "15-20 minutos (puedo sacar el tiempo)" }, 
                { label: "30 minutos o más (tengo tiempo disponible)" }, 
                { label: "Depende: si veo resultados rápido, hago lo que haga falta" }
              ]}
              onSelect={(answer) => handleAnswer("tempo_disponivel", answer)}
            />
          </main>
          <InstagramComments
            likes={1567}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "unos pocos minutos al día ya marcan la diferencia" },
              { username: "mariacardoso", text: "lo importante es la constancia" },
              { username: "analuiza", text: "con 15 min al día ya he visto resultados" },
            ]}
          />
        </>
      )
    }

    // Pergunta 2 - Impacto esperado
    if (currentStep === 2) {
      return (
        <>
          <QuizHeader points={points} currentStep={14} totalSteps={16} />
          <main className="min-h-screen pb-12">
            <QuizQuestion
              question="SI LO RESUELVES DE UNA VEZ POR TODAS, ¿CUÁL SERÍA EL IMPACTO?"
              explanation="Elige lo que mejor representa tu motivación"
              options={[
                { label: "Más confianza y autoestima", subtitle: "Volver a sentirme bien delante del espejo" }, 
                { label: "Usar la ropa que quiero", subtitle: "Dejar de esconder la barriga" }, 
                { label: "Mejorar mi salud y postura", subtitle: "Sin dolor, sin molestias" }, 
                { label: "Todo eso junto" }
              ]}
              onSelect={(answer) => handleAnswer("impacto_esperado", answer)}
            />
          </main>
          <InstagramComments
            likes={1823}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "la autoestima cambia por completo" },
              { username: "mariacardoso", text: "poder usar cualquier ropa es liberador" },
              { username: "analuiza", text: "la postura también ha mejorado muchísimo" },
            ]}
          />
        </>
      )
    }

    // Tela de Processamento
    if (currentStep === 3) {
      const processingMessages = [
        { icon: "⚡", text: "Analizando tus respuestas..." },
        { icon: "🔍", text: "Identificando el patrón de tu abdomen..." },
        { icon: "📋", text: "Generando tu diagnóstico personalizado..." },
        { icon: "✅", text: "¡Listo! Tu resultado ya está disponible." }
      ]

      return (
        <>
          <QuizHeader points={points} currentStep={15} totalSteps={16} />
          <main className="min-h-screen pb-12">
            <div className="flex flex-col items-center px-4 py-8 pt-28 min-h-screen">
              <div className="max-w-md w-full space-y-8">
                
                {/* Animacao de loading */}
                <div className="flex justify-center mb-8">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full border-4 border-[#869b26]/30 border-t-[#869b26] animate-spin" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-3xl">🧠</span>
                    </div>
                  </div>
                </div>

                {/* Mensagens de processamento */}
                <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-2xl">
                  <div className="space-y-4">
                    {processingMessages.map((message, index) => (
                      <div 
                        key={index}
                        className={`flex items-center gap-3 transition-all duration-500 ${
                          processingStep > index 
                            ? 'opacity-100 translate-x-0' 
                            : processingStep === index + 1
                            ? 'opacity-100 translate-x-0'
                            : 'opacity-30 translate-x-2'
                        }`}
                      >
                        <span className={`text-xl transition-all duration-300 ${
                          processingStep > index ? 'scale-110' : ''
                        }`}>
                          {processingStep > index ? '✅' : message.icon}
                        </span>
                        <span className={`text-white text-base ${
                          processingStep === index + 1 ? 'font-medium' : ''
                        }`}>
                          {message.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Barra de progresso */}
                <div className="w-full">
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-1000 ease-out bg-[#869b26]"
                      style={{ width: `${(processingStep / 4) * 100}%` }}
                    />
                  </div>
                  <p className="text-center text-gray-400 text-sm mt-2">
                    {Math.round((processingStep / 4) * 100)}% completado
                  </p>
                </div>

              </div>
            </div>
          </main>
        </>
      )
    }

    // Tela de Captura de Telefone
    if (currentStep === 4) {
      return (
        <>
          <QuizHeader points={points} currentStep={15} totalSteps={16} />
          <main className="min-h-screen pb-12">
            <div className="flex flex-col items-center px-4 py-8 pt-28 min-h-screen">
              <div className="max-w-md w-full space-y-6">
                
                {/* Headline */}
                <div className="text-center space-y-3">
                  <h1 className="text-3xl font-bold text-white">
                    ¡Tu diagnóstico está listo!
                  </h1>
                  <p className="text-gray-300 text-base">
                    ¡Escribe tu número y te enviaremos tu plan MAP personalizado por WhatsApp!
                  </p>
                </div>

                {/* Card com formulario */}
                <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-2xl space-y-5">
                  
                  {/* Campo de telefone */}
                  <div className="space-y-2">
                    <label className="text-white text-sm font-medium">
                      Tu WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={handlePhoneChange}
                      placeholder="600 000 000"
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-4 text-white text-lg placeholder:text-gray-500 focus:outline-none focus:border-[#869b26] focus:ring-1 focus:ring-[#869b26] transition-all"
                      maxLength={11}
                    />
                  </div>

                  {/* Textos de seguranca */}
                  <div className="space-y-2 text-center">
                    <p className="text-gray-400 text-sm flex items-center justify-center gap-2">
                      <span>🔒</span> No enviamos spam. Tu número está 100% seguro.
                    </p>
                    <p className="text-yellow-500/80 text-sm flex items-center justify-center gap-2">
                      <span>⏰</span> Tu diagnóstico expira en 24 horas
                    </p>
                  </div>

                  {/* Botao Continuar */}
                  <Button
                    onClick={handlePhoneSubmit}
                    disabled={phoneNumber.replace(/\D/g, "").length < 9}
                    className={`w-full py-6 rounded-xl text-white font-bold text-lg transition-all ${
                      phoneNumber.replace(/\D/g, "").length >= 9
                        ? "bg-[#869b26] hover:bg-[#6b7d1e]"
                        : "bg-gray-600 cursor-not-allowed opacity-50"
                    }`}
                  >
                    CONTINUAR
                  </Button>
                </div>

              </div>
            </div>
          </main>
        </>
      )
    }

    return null
  }

  return (
    <>
      {renderContent()}
    </>
  )
}
