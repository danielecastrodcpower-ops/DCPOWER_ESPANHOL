"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { QuizIntro } from "@/components/quiz-intro"
import { QuizQuestion } from "@/components/quiz-question"
import { QuizMultiSelect } from "@/components/quiz-multi-select"
import { QuizTransitionScreen } from "@/components/quiz-transition-screen"
import { QuizHeader } from "@/components/quiz-header"
import { InstagramComments } from "@/components/instagram-comments"

export default function Home() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [points, setPoints] = useState(0)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [currentStep])

  const handleStart = () => {
    setCurrentStep(1)
  }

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
    // Tela de Inicio (Step 0)
    if (currentStep === 0) {
      return (
        <>
          <main className="min-h-screen">
            <QuizIntro onStart={handleStart} />
          </main>
          <InstagramComments
            likes={1523}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "¡este diagnóstico me ha cambiado la vida, lo recomiendo muchísimo!" },
              { username: "mariacardoso", text: "por fin algo que funciona de verdad" },
              { username: "analuiza", text: "he empezado hoy y ya estoy ilusionada con los resultados" },
            ]}
          />
        </>
      )
    }

    // Quiz 1 (Step 1)
    if (currentStep === 1) {
      return (
        <>
          <QuizHeader points={points} currentStep={currentStep} totalSteps={16} />
          <main className="min-h-screen pb-12">
            <QuizQuestion
              question="¿Cuál de estas imágenes se parece más a tu abdomen hoy?"
              explanation="Sé sincera. No hay respuestas correctas ni incorrectas… esto nos ayudará a personalizar tu plan."
              options={[
                { label: "Barriguita de embarazada (sin estar embarazada)", image: "/foto-1.webp" }, 
                { label: "Delgada, pero con la barriguita siempre hacia fuera", image: "/foto-2.webp" }, 
                { label: "Entreno duro, pero el abdomen no se define", image: "/foto-3.webp" }, 
                { label: "Barriga flácida y sin firmeza", image: "/foto-4.webp" }
              ]}
              onSelect={(answer) => handleAnswer("tipo_abdomen", answer)}
            />
          </main>
          <InstagramComments
            likes={246}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "responde con calma, cada detalle importa" },
              { username: "mariacardoso", text: "vamos juntas en este camino" },
              { username: "analuiza", text: "me ha encantado la experiencia del cuestionario" },
            ]}
          />
        </>
      )
    }

    // Quiz 2 (Step 2)
    if (currentStep === 2) {
      return (
        <>
          <QuizHeader points={points} currentStep={currentStep} totalSteps={16} />
          <main className="min-h-screen pb-12">
            <QuizQuestion
              question="¿Qué edad tienes?"
              explanation="Necesitamos saber tu rango de edad para calcular el tiempo de respuesta de tu abdomen"
              options={[
                { label: "18-25 años" }, 
                { label: "26-35 años" }, 
                { label: "36-45 años" }, 
                { label: "46-55 años" },
                { label: "56+ años" }
              ]}
              onSelect={(answer) => handleAnswer("idade", answer)}
            />
          </main>
          <InstagramComments
            likes={312}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "la edad influye mucho en el resultado" },
              { username: "mariacardoso", text: "cada etapa tiene su ritmo" },
              { username: "analuiza", text: "es importante saberlo para personalizar" },
            ]}
          />
        </>
      )
    }

    // Quiz 3 (Step 3)
    if (currentStep === 3) {
      return (
        <>
          <QuizHeader points={points} currentStep={currentStep} totalSteps={16} />
          <main className="min-h-screen pb-12">
            <QuizQuestion
              question="¿QUÉ QUIERES CAMBIAR AHORA?"
              explanation="Elige lo que más te molesta de tu abdomen hoy."
              options={[
                { label: "Afinar la cintura (parece más ancha de lo que debería)" }, 
                { label: "Reducir la barriga que sobresale" }, 
                { label: "Tener firmeza y sujeción (la barriga parece \"blanda\")" }, 
                { label: "Mejorar la postura y la sujeción" },
                { label: "Cerrar la diástasis/separación abdominal" },
                { label: "Todas las anteriores" }
              ]}
              onSelect={(answer) => handleAnswer("objetivo", answer)}
            />
          </main>
          <InstagramComments
            likes={428}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "elige lo que más te molesta" },
              { username: "mariacardoso", text: "céntrate en el objetivo principal" },
              { username: "analuiza", text: "cada cambio cuenta" },
            ]}
          />
        </>
      )
    }

    // Quiz 4 (Step 4)
    if (currentStep === 4) {
      return (
        <>
          <QuizHeader points={points} currentStep={currentStep} totalSteps={16} />
          <main className="min-h-screen pb-12">
            <QuizQuestion
              question="¿Cuál de estas frases describe mejor tu rutina de entrenamiento?"
              explanation="Sé honesta: no te estamos juzgando, te estamos diagnosticando"
              options={[
                { label: "Entreno de 3 a 5 veces por semana, con constancia" }, 
                { label: "Entreno 1 o 2 veces por semana (cuando puedo)" }, 
                { label: "He entrenado mucho, pero lo dejé hace tiempo" }, 
                { label: "Ahora mismo no entreno (o muy pocas veces)" }
              ]}
              onSelect={(answer) => handleAnswer("rotina_treino", answer)}
            />
          </main>
          <InstagramComments
            likes={534}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "sé honesta, eso ayuda al diagnóstico" },
              { username: "mariacardoso", text: "aquí no hay respuestas incorrectas" },
              { username: "analuiza", text: "cada rutina tiene su plan ideal" },
            ]}
          />
        </>
      )
    }

    // Quiz 5 (Step 5) - Multipla Escolha
    if (currentStep === 5) {
      return (
        <>
          <QuizHeader points={points} currentStep={currentStep} totalSteps={16} />
          <main className="min-h-screen pb-12">
            <QuizMultiSelect
              question="¿Cuáles de estos has probado para mejorar tu abdomen?"
              explanation="Puedes marcar todas las que quieras: es importante para entender lo que NO ha funcionado"
              options={[
                { label: "Abdominales tradicionales" }, 
                { label: "Ejercicios funcionales" }, 
                { label: "Pilates o yoga" }, 
                { label: "Correr/cardio intenso" },
                { label: "Dieta estricta" },
                { label: "Nunca he hecho nada específico para el abdomen" }
              ]}
              onSelect={(answers) => {
                setAnswers((prev) => ({ ...prev, tentativas_anteriores: answers.join(", ") }))
                setPoints((prev) => prev + 10)
                setCurrentStep(currentStep + 1)
              }}
            />
          </main>
          <InstagramComments
            likes={621}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "marca todo lo que hayas probado" },
              { username: "mariacardoso", text: "es importante conocer tu historial" },
              { username: "analuiza", text: "eso ayuda a entender lo que no ha funcionado" },
            ]}
          />
        </>
      )
    }

    // Quiz 6 (Step 6)
    if (currentStep === 6) {
      return (
        <>
          <QuizHeader points={points} currentStep={currentStep} totalSteps={16} />
          <main className="min-h-screen pb-12">
            <QuizQuestion
              question="¿CON CUÁL DE ESTAS SITUACIONES TE IDENTIFICAS?"
              explanation="Sé honesta: esto define tu diagnóstico."
              options={[
                { label: "Después del embarazo, mi abdomen no ha vuelto a ser el mismo", subtitle: "Sigo teniendo esa barriguita, aunque ya he adelgazado" }, 
                { label: "Soy delgada, pero mi barriga sobresale", subtitle: "Nunca está realmente plana, y no es grasa" }, 
                { label: "Entreno con frecuencia, pero mi abdomen no se define", subtitle: "Mucho esfuerzo, cero resultados" }
              ]}
              onSelect={(answer) => handleAnswer("situacao", answer)}
            />
          </main>
          <InstagramComments
            likes={712}
            topLikers={["danielefisio", "mariacardoso"]}
            comments={[
              { username: "danielefisio", text: "me he identificado mucho con una de estas" },
              { username: "mariacardoso", text: "es importante conocer la causa raíz" },
              { username: "analuiza", text: "eso ayuda a personalizar el plan" },
            ]}
          />
        </>
      )
    }

    // Tela de Transicao (Step 7)
    if (currentStep === 7) {
      const handleContinueToFunnel = () => {
        // Redirecionar baseado na resposta da situacao
        const situacao = answers.situacao || ""
        
        // Opcao 1: Pos-gravidez
        if (situacao === "Después del embarazo, mi abdomen no ha vuelto a ser el mismo") {
          router.push("/resultado/pos-gravidez")
        } 
        // Opcao 2: Barriga projetada
        else if (situacao === "Soy delgada, pero mi barriga sobresale") {
          router.push("/resultado/barriga-projetada")
        } 
        // Opcao 3: Treino sem resultado
        else if (situacao === "Entreno con frecuencia, pero mi abdomen no se define") {
          router.push("/resultado/treino-sem-resultado")
        } 
        // Fallback - default para pos-gravidez
        else {
          router.push("/resultado/pos-gravidez")
        }
      }

      return (
        <>
          <QuizHeader points={points} currentStep={currentStep} totalSteps={16} />
          <main className="min-h-screen pb-12">
            <QuizTransitionScreen 
              onContinue={handleContinueToFunnel}
            />
          </main>
        </>
      )
    }

    // Fallback
    return null
  }
}
