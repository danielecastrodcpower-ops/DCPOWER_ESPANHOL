"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Script from "next/script"
import { QuizQuestion } from "@/components/quiz-question"
import { QuizMultiSelect } from "@/components/quiz-multi-select"
import { QuizChatWithImage } from "@/components/quiz-chat-with-image"
import { QuizHeader } from "@/components/quiz-header"
import { InstagramComments } from "@/components/instagram-comments"
import { Button } from "@/components/ui/button"

export default function PosGravidezFunnel() {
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
    // Pergunta 1 - Sinais do abdomen enfraquecido (Multipla escolha)
    if (currentStep === 1) {
      return (
        <>
          <QuizHeader points={points} currentStep={8} totalSteps={16} />
          <main className="min-h-screen pb-12">
            <QuizMultiSelect
              question="¿Tienes alguna de estas señales de abdomen debilitado?"
              explanation="Puedes marcar más de una si es tu caso."
              options={[
                { label: "Separación visible en el centro del abdomen" }, 
                { label: "Al contraer la barriga, se \"levanta\" un cono en el centro" }, 
                { label: "Los dedos se hunden en el centro del abdomen al tocarlo" }, 
                { label: "Pérdidas de orina al reír, toser o hacer esfuerzo" },
                { label: "Dolor lumbar frecuente" },
                { label: "Barriga siempre hacia fuera (parezco embarazada de 3-4 meses)" },
                { label: "No estoy segura de tener estas señales" }
              ]}
              onSelect={(selectedAnswers) => {
                setAnswers((prev) => ({ ...prev, sinais_abdomen: selectedAnswers.join(", ") }))
                setPoints((prev) => prev + 10)
                setCurrentStep(2)
              }}
            />
          </main>
          <InstagramComments
            likes={834}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "yo tenía varias de estas señales y no lo sabía" },
              { username: "mariacardoso", text: "es importante identificarlo para tratarlo bien" },
              { username: "analuiza", text: "así descubrí que tenía diástasis" },
            ]}
          />
        </>
      )
    }

    // Pergunta 2 - Exercicios errados podem piorar
    if (currentStep === 2) {
      return (
        <>
          <QuizHeader points={points} currentStep={9} totalSteps={16} />
          <main className="min-h-screen pb-12">
            <QuizQuestion
              question="¿Sabías que hacer ejercicios de forma incorrecta y sin activación puede empeorar tu abdomen?"
              explanation="Es más común de lo que imaginas."
              options={[
                { label: "Sí, y me da miedo hacerme daño" }, 
                { label: "No lo sabía" }, 
                { label: "Nadie me lo había dicho nunca" }, 
                { label: "Lo sospechaba, pero no estaba segura" }
              ]}
              onSelect={(answer) => handleAnswer("conhecimento_exercicios", answer)}
            />
          </main>
          <InstagramComments
            likes={956}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "he hecho abdominales mal durante años" },
              { username: "mariacardoso", text: "eso explica muchas cosas" },
              { username: "analuiza", text: "por eso mi barriga no mejoraba" },
            ]}
          />
        </>
      )
    }

    // Pergunta 3 - Frases que ja passou pela cabeca
    if (currentStep === 3) {
      return (
        <>
          <QuizHeader points={points} currentStep={10} totalSteps={16} />
          <main className="min-h-screen pb-12">
            <QuizQuestion
              question="¿Alguna vez se te ha pasado por la cabeza alguna de estas frases?"
              explanation="Sé honesta: muchas mujeres se identifican con esto."
              options={[
                { label: "\"Mi cuerpo nunca va a volver a ser el mismo después del embarazo\"" }, 
                { label: "\"Me da miedo hacer mal los ejercicios y empeorar\"" }, 
                { label: "\"No tengo tiempo para ocuparme de esto ahora (hijo pequeño, rutina pesada...)\"" }, 
                { label: "\"Ya he aceptado que no voy a tener el abdomen que quería\"" },
                { label: "Ninguna de estas" }
              ]}
              onSelect={(answer) => handleAnswer("pensamento_comum", answer)}
            />
          </main>
          <InstagramComments
            likes={1087}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "yo pensaba así hasta conocer el método" },
              { username: "mariacardoso", text: "no lo aceptes, tiene solución" },
              { username: "analuiza", text: "he cambiado mi mentalidad y mi cuerpo" },
            ]}
          />
        </>
      )
    }

    // Pergunta 4 - Teste do cone (Chat com imagem)
    if (currentStep === 4) {
      return (
        <>
          <QuizHeader points={points} currentStep={11} totalSteps={16} />
          <main className="min-h-screen pb-12">
            <QuizChatWithImage
              title="¿Hacemos una prueba rápida?"
              messages={[
                "Si puedes, túmbate ahora en el suelo e intenta hacer un abdominal pequeño.",
                "Con el abdomen contraído, fíjate si se \"levanta\" un cono/pirámide en el centro de la barriga, como en la imagen de abajo:"
              ]}
              image="/cone-abdomen.webp"
              imageAlt="Imagen que muestra el cono abdominal durante la contracción"
              questionTitle="¿Aparece el cono en tu barriga?"
              options={[
                { label: "Sí, aparece claramente" },
                { label: "Aparece un poco" },
                { label: "No consigo notarlo" },
                { label: "Ahora no puedo hacer la prueba" }
              ]}
              onSelect={(answer) => handleAnswer("teste_cone", answer)}
            />
          </main>
          <InstagramComments
            likes={1234}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "esta prueba me ha cambiado la vida" },
              { username: "mariacardoso", text: "no sabía que eso era señal de diástasis" },
              { username: "analuiza", text: "he hecho la prueba y he descubierto que la tengo" },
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
                <div id="ifr_6b10803cc2ae8d1995bad3b8_wrapper" className="w-full max-w-[400px] mx-auto">
                  <div style={{ position: "relative", paddingTop: "177.77777777777777%" }} id="ifr_6b10803cc2ae8d1995bad3b8_aspect">
                    <iframe
                      frameBorder={0}
                      allowFullScreen
                      src="https://scripts.converteai.net/fb1ee993-6fc1-499d-92b5-6bfeab3e9ad5/players/6b10803cc2ae8d1995bad3b8/v4/embed.html"
                      id="ifr_6b10803cc2ae8d1995bad3b8"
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
              { username: "analuiza", text: "ahora entiendo lo que pasa" },
            ]}
          />
        </>
      )
    }

    return null
  }
}
