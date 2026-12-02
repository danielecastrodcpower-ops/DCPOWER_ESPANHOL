"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Script from "next/script"
import { QuizQuestion } from "@/components/quiz-question"
import { QuizMultiSelect } from "@/components/quiz-multi-select"
import { QuizHeader } from "@/components/quiz-header"
import { InstagramComments } from "@/components/instagram-comments"
import { Button } from "@/components/ui/button"

export default function BarrigaProjetadaFunnel() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [points, setPoints] = useState(70) // Continua do quiz principal

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [currentStep])

  const handleAnswer = (question: string, answer: string) => {
    setAnswers((prev) => ({ ...prev, [question]: answer }))
    setPoints((prev) => prev + 10)
    setCurrentStep(currentStep + 1)
  }

  return (
    <>
      {renderContent()}
    </>
  )

  function renderContent() {
    // Pergunta 1 - Barriga em repouso
    if (currentStep === 1) {
      return (
        <>
          <QuizHeader points={points} currentStep={8} totalSteps={15} />
          <main className="min-h-screen pb-12">
            <QuizQuestion
              question="Incluso en reposo (relajada), tu barriga suele estar:"
              explanation="Sé honesta con lo que percibes."
              options={[
                { label: "Hacia afuera (aunque soy delgada)" }, 
                { label: "Dura e inflada (se ve hinchada)" }, 
                { label: "Blanda, sin sostén interno" }, 
                { label: "Normal la mayor parte del tiempo" }
              ]}
              onSelect={(answer) => handleAnswer("barriga_repouso", answer)}
            />
          </main>
          <InstagramComments
            likes={834}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "la mía siempre estaba hacia afuera" },
              { username: "mariacardoso", text: "pensé que solo me pasaba a mí" },
              { username: "analuiza", text: "eso me molestaba muchísimo" },
            ]}
          />
        </>
      )
    }

    // Pergunta 2 - O que ja tentou (Multipla escolha)
    if (currentStep === 2) {
      return (
        <>
          <QuizHeader points={points} currentStep={9} totalSteps={15} />
          <main className="min-h-screen pb-12">
            <QuizMultiSelect
              question="¿Qué ya intentaste creyendo que el problema de tu barriga era grasa?"
              explanation="Puedes marcar todo lo que ya probaste"
              options={[
                { label: "Comer menos / recortar calorías" }, 
                { label: "Hacer mucho cardio (correr, bici, elíptica...)" }, 
                { label: "Abdominales tradicionales" }, 
                { label: "Varias dietas de internet (low carb, ayuno, detox...)" },
                { label: "Suplementos termogénicos / \"quema grasa abdominal\"" },
                { label: "Nada de esto" }
              ]}
              onSelect={(selectedAnswers) => {
                setAnswers((prev) => ({ ...prev, tentativas_gordura: selectedAnswers.join(", ") }))
                setPoints((prev) => prev + 10)
                setCurrentStep(3)
              }}
            />
          </main>
          <InstagramComments
            likes={956}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "ya probé todo eso y nada funcionó" },
              { username: "mariacardoso", text: "gasté dinero en termogénicos para nada" },
              { username: "analuiza", text: "hice dieta tras dieta" },
            ]}
          />
        </>
      )
    }

    // Pergunta 3 - Frases que ja disseram
    if (currentStep === 3) {
      return (
        <>
          <QuizHeader points={points} currentStep={10} totalSteps={15} />
          <main className="min-h-screen pb-12">
            <QuizQuestion
              question="¿ALGUIEN TE HA DICHO ALGO ASÍ?"
              explanation="Frases que minimizan lo que sientes."
              options={[
                { label: "\"Pero si eres delgada, ¿de qué te quejas?\"" }, 
                { label: "\"Es solo postura\"" }, 
                { label: "\"Son ideas tuyas\"" }, 
                { label: "\"Es genética, no hay nada que hacer\"" },
                { label: "Nunca lo escuché ni lo pensé" }
              ]}
              onSelect={(answer) => handleAnswer("frases_ouvidas", answer)}
            />
          </main>
          <InstagramComments
            likes={1087}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "lo escuché muchas veces y duele" },
              { username: "mariacardoso", text: "la gente no lo entiende" },
              { username: "analuiza", text: "no es exageración, es real" },
            ]}
          />
        </>
      )
    }

    // Step 4 - Video explicativo
    if (currentStep === 4) {
      return (
        <>
          <QuizHeader points={points} currentStep={11} totalSteps={15} />
          <main className="min-h-screen pb-12">
            <div className="flex flex-col items-center px-4 py-6 pt-28">
              <div className="max-w-md w-full space-y-6">
                
                {/* Video Vturb */}
                <Script 
                  src="https://scripts.converteai.net/lib/js/smartplayer-wc/v4/sdk.js" 
                  strategy="lazyOnload"
                />
                <div id="ifr_6b0709ac8b85862e8c5b3f78_wrapper" className="w-full max-w-[400px] mx-auto">
                  <div style={{ position: "relative", paddingTop: "177.77777777777777%" }} id="ifr_6b0709ac8b85862e8c5b3f78_aspect">
                    <iframe
                      frameBorder={0}
                      allowFullScreen
                      src="https://scripts.converteai.net/fb1ee993-6fc1-499d-92b5-6bfeab3e9ad5/players/6b0709ac8b85862e8c5b3f78/v4/embed.html"
                      id="ifr_6b0709ac8b85862e8c5b3f78"
                      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
                      referrerPolicy="origin"
                    />
                  </div>
                </div>

                {/* Botao Ver Resultado */}
                <Button
                  onClick={() => router.push("/resultado/pitch")}
                  className="w-full py-6 rounded-xl text-white font-semibold text-lg bg-[#869b26] hover:bg-[#6b7d1e] transition-all"
                >
                  VER MI RESULTADO
                </Button>
              </div>
            </div>
          </main>
          <InstagramComments
            likes={1456}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "este video lo explica todo" },
              { username: "mariacardoso", text: "míralo hasta el final, vale muchísimo la pena" },
              { username: "analuiza", text: "ahora entendí lo que pasa" },
            ]}
          />
        </>
      )
    }

    return null
  }
}
