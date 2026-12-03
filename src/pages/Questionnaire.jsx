import { useState } from "react"
import "../assets/style/questionnaire.css"
import QuizSection1 from "./QuizPage/QuizSection1"
import QuizSection2 from "./QuizPage/QuizSection2"
import QuizSection3 from "./QuizPage/QuizSection3"
import QuizSection4 from "./QuizPage/QuizSection4"

function Questionnaire({ currentPage, setData, dataUser, hasDone, nextStep, backStep }) {
  const TOTAL_STEPS = 8
  const [step, setStep] = useState(1)

  const [formData, setFormData] = useState({
    socialEnergy: "Introvert",
    productive: "Morning",
    communication: "Fast responder",
    freeTime: "Me time",
    foods: ["Asian food"],
    weekend: ["Chill at home"],
    loveLanguage: ["Words of affirmation"],
    hobbies: ["Traveling"]
  })

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  function handleSubmit(event) {
    event?.preventDefault()
    setData((prev) => ({
      ...prev,
      questionnaire: formData
    }))
  }

  function handleNext() {
    if (step < TOTAL_STEPS) {
      setStep((prev) => prev + 1)
    } else {
      handleSubmit()
      hasDone(true)
    }
  }

  function handleBack() {
    if (step > 1) {
      setStep((prev) => prev - 1)
    } else if (typeof backStep === "function") {
      backStep()
    }
  }

  return (
    <form className="questionnaire-form-qs" onSubmit={handleSubmit}>
      {(step === 1 || step === 2) && (
        <QuizSection1
          step={step}
          handle={handleChange}
          formData={formData}
          nextStep={handleNext}
          backStep={handleBack}
        />
      )}

      {(step === 3 || step === 4) && (
        <QuizSection2
          step={step}
          handle={handleChange}
          formData={formData}
          nextStep={handleNext}
          backStep={handleBack}
        />
      )}

      {(step === 5 || step === 6) && (
        <QuizSection3
          step={step}
          handle={handleChange}
          formData={formData}
          nextStep={handleNext}
          backStep={handleBack}
        />
      )}

      {(step === 7 || step === 8) && (
        <QuizSection4
          step={step}
          handle={handleChange}
          formData={formData}
          nextStep={handleNext}
          backStep={handleBack}
        />
      )}

      <div className="bottom-btn-container-qs">
        {step > 1 && (
          <button className="bottom-button-qs" type="button" onClick={handleBack}>
            Back
          </button>
        )}
        <button className="bottom-button-qs" type="button" onClick={handleNext}>
          {step === TOTAL_STEPS ? "Finish" : "Next"}
        </button>
      </div>
    </form>
  )
}

export default Questionnaire