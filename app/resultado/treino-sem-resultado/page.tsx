"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Script from "next/script"
import { QuizQuestion } from "@/components/quiz-question"
import { QuizHeader } from "@/components/quiz-header"
import { InstagramComments } from "@/components/instagram-comments"
import { Button } from "@/components/ui/button"

export default function TreinoSemResultadoPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [points, setPoints] = useState(70)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [currentStep])

  const handleAnswer = (question: string, answer: string) => {
    setAnswers((prev) => ({ ...prev, [question]: answer }))
    setPoints((prev) => prev + 10)
    setCurrentStep(currentStep + 1)
  }

  return renderContent()

  function renderContent() {
    // Pergunta 1 - Esforco no treino nao reflete no abdomen
    if (currentStep === 1) {
      return (
        <>
          <QuizHeader points={points} currentStep={8} totalSteps={16} />
          <main className="min-h-screen pb-12">
            <QuizQuestion
              question="¿Sientes que tu esfuerzo en el entrenamiento no se refleja en tu abdomen?"
              explanation="Sé honesta: esto es más común de lo que imaginas."
              options={[
                { label: "Sí, claramente: entreno duro, pero el abdomen no cambia" }, 
                { label: "En parte: veo avances en otras zonas, pero en el abdomen no" }, 
                { label: "No, mi abdomen responde de forma proporcional" }
              ]}
              onSelect={(answer) => handleAnswer("esforco_treino", answer)}
            />
          </main>
          <InstagramComments
            likes={892}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "eso le pasa mucho a quien entrena mal" },
              { username: "mariacardoso", text: "yo sentía eso hasta descubrir el método" },
              { username: "analuiza", text: "el abdomen necesita un entrenamiento específico" },
            ]}
          />
        </>
      )
    }

    // Pergunta 2 - Quanto mais treina, abdomen tende a ficar
    if (currentStep === 2) {
      return (
        <>
          <QuizHeader points={points} currentStep={9} totalSteps={16} />
          <main className="min-h-screen pb-12">
            <QuizQuestion
              question="Cuanto más entrenas, tu abdomen tiende a estar:"
              explanation="Observa cómo responde tu cuerpo a tu entrenamiento actual."
              options={[
                { label: "Más fuerte/firme, pero nunca definido a la vista" }, 
                { label: "Fuerte, pero todavía hacia fuera/hinchado (nada estético)" }, 
                { label: "Igual, con esa barriguita que no se va con nada" },
                { label: "Mejorando poco a poco (pero demasiado lento)" }
              ]}
              onSelect={(answer) => handleAnswer("resultado_treino", answer)}
            />
          </main>
          <InstagramComments
            likes={967}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "fuerte pero hinchado es típico de un entrenamiento mal hecho" },
              { username: "mariacardoso", text: "a mí me pasaba, ahora ha cambiado por completo" },
              { username: "analuiza", text: "la técnica correcta hace toda la diferencia" },
            ]}
          />
        </>
      )
    }

    // Pergunta 3 - Falta de especialista
    if (currentStep === 3) {
      return (
        <>
          <QuizHeader points={points} currentStep={10} totalSteps={16} />
          <main className="min-h-screen pb-12">
            <QuizQuestion
              question="¿Sientes que te falta un especialista en abdomen femenino que te ayude a conseguir el resultado?"
              explanation="La orientación correcta hace toda la diferencia."
              options={[
                { label: "Sí, cada profesional dice algo distinto (es confuso)" }, 
                { label: "Faltan especialistas que entiendan DE VERDAD el abdomen femenino" }, 
                { label: "Me siento insegura incluso con mi entrenador personal actual" },
                { label: "Estoy satisfecha con la orientación que recibo" }
              ]}
              onSelect={(answer) => handleAnswer("falta_especialista", answer)}
            />
          </main>
          <InstagramComments
            likes={1034}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "un especialista en abdomen femenino es difícil de encontrar" },
              { username: "mariacardoso", text: "por fin alguien que entiende nuestro cuerpo" },
              { username: "analuiza", text: "cada cuerpo femenino es único" },
            ]}
          />
        </>
      )
    }

    // Pergunta 4 - Passou da fase de treino generico
    if (currentStep === 4) {
      return (
        <>
          <QuizHeader points={points} currentStep={11} totalSteps={16} />
          <main className="min-h-screen pb-12">
            <QuizQuestion
              question="¿YA HAS SUPERADO LA ETAPA DEL ENTRENAMIENTO GENÉRICO?"
              explanation="Un entrenamiento genérico rara vez resuelve problemas específicos."
              options={[
                { label: "Sí, estoy buscando algo específico" }, 
                { label: "En parte, estoy en transición" }, 
                { label: "No estoy segura" }
              ]}
              onSelect={(answer) => handleAnswer("fase_treino", answer)}
            />
          </main>
          <InstagramComments
            likes={1156}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "el entrenamiento genérico no resuelve el abdomen" },
              { username: "mariacardoso", text: "la especificidad es la clave del resultado" },
              { username: "analuiza", text: "cuando descubrí esto, todo cambió" },
            ]}
          />
        </>
      )
    }

    // Step 5 - Video explicativo
    if (currentStep === 5) {
      return (
        <>
          <QuizHeader points={points} currentStep={12} totalSteps={16} />
          <main className="min-h-screen pb-12">
            <div className="flex flex-col items-center px-4 py-6 pt-28">
              <div className="max-w-md w-full space-y-6">
                
                {/* Video Vturb */}
                <Script 
                  src="https://scripts.converteai.net/lib/js/smartplayer-wc/v4/sdk.js" 
                  strategy="lazyOnload"
                />
                <div id="ifr_6b108060252a972eacb9e379_wrapper" className="w-full max-w-[400px] mx-auto">
                  <div style={{ position: "relative", paddingTop: "177.77777777777777%" }} id="ifr_6b108060252a972eacb9e379_aspect">
                    <iframe
                      frameBorder={0}
                      allowFullScreen
                      src="https://scripts.converteai.net/fb1ee993-6fc1-499d-92b5-6bfeab3e9ad5/players/6b108060252a972eacb9e379/v4/embed.html"
                      id="ifr_6b108060252a972eacb9e379"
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
            likes={1289}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "este video explica todo sobre el entrenamiento específico" },
              { username: "mariacardoso", text: "míralo hasta el final, vale muchísimo la pena" },
              { username: "analuiza", text: "ahora sé por qué mi entrenamiento no funcionaba" },
            ]}
          />
        </>
      )
    }

    return null
  }
}
