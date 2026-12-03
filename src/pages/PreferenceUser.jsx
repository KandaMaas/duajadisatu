import { useState, useEffect } from "react"
import PreferenceSection1 from "./PreferencePage/PreferenceSection1"
import PreferenceSection2 from "./PreferencePage/PreferenceSection2"
import "../assets/style/preference.css"

export default function PreferenceUser({
  currentPage,
  dataUser,
  setData,
  hasPreference,
  addToDB,
  nextStep,
  backStep
}) {
  const [section2Step, setSection2Step] = useState(1)

  const [formData, setFormData] = useState({
    minUmur: 18,
    maxUmur: 30,
    minTinggi: 140,
    maxTinggi: 180,
    hobby: ["Travelling"],
    loveLanguage: ["Words of affirmation"]
  })

  function handleChange(event) {
    const { name, value } = event.target
    const numberValue = Number(value)

    setFormData((prev) => {
      if (name === "minUmur") {
        if (numberValue >= prev.maxUmur) return prev
        return { ...prev, minUmur: numberValue }
      }

      if (name === "maxUmur") {
        if (numberValue <= prev.minUmur) return prev
        return { ...prev, maxUmur: numberValue }
      }

      if (name === "minTinggi") {
        if (numberValue >= prev.maxTinggi) return prev
        return { ...prev, minTinggi: numberValue }
      }

      if (name === "maxTinggi") {
        if (numberValue <= prev.minTinggi) return prev
        return { ...prev, maxTinggi: numberValue }
      }

      if (name === "hobby") {
        return { ...prev, hobby: value }
      }

      if (name === "loveLanguage") {
        return { ...prev, loveLanguage: value }
      }

      return prev
    })
  }

  function handleNext(event) {
    event?.preventDefault()

    // Validasi Halaman 7 (Umur & Tinggi Badan)
    if (currentPage === 7) {
      if (!formData.minUmur || !formData.maxUmur || formData.minUmur >= formData.maxUmur) {
        alert("Peringatan: Rentang umur preferensi tidak valid!")
        return
      }

      if (!formData.minTinggi || !formData.maxTinggi || formData.minTinggi >= formData.maxTinggi) {
        alert("Peringatan: Rentang tinggi badan preferensi tidak valid!")
        return
      }
      nextStep()
    } 
    // Validasi & Navigasi Halaman 8 (Slide 1: Hobi -> Slide 2: Love Language -> Selesai)
    else if (currentPage === 8) {
      if (section2Step === 1) {
        if (!Array.isArray(formData.hobby) || formData.hobby.length === 0) {
          alert("Peringatan: Harap pilih minimal 1 hobi yang menarik perhatian kamu!")
          return
        }
        setSection2Step(2)
        return
      }

      if (!Array.isArray(formData.loveLanguage) || formData.loveLanguage.length === 0) {
        alert("Peringatan: Harap pilih minimal 1 love language ideal pasangan kamu!")
        return
      }

      handleSubmit()
    }
  }

  function handleBack() {
    if (currentPage === 8 && section2Step === 2) {
      setSection2Step(1)
      return
    }
    backStep()
  }

  function handleSubmit() {
    // Pop-up konfirmasi sebelum data disimpan & dikirim (karena setelah ini tidak bisa back)
    const isConfirmed = window.confirm("Apakah Anda sudah yakin dengan data preferensi Anda? Setelah ini data tidak dapat diubah kembali.");

    if (!isConfirmed) {
      return; // Batal submit jika user klik "Cancel"
    }

    const dataFinal = {
      ...dataUser,
      preference: formData
    }

    setData(dataFinal)
    hasPreference(true)

    if (typeof addToDB === "function") {
      addToDB(dataFinal)
    }
  }

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant"
    })
  }, [currentPage, section2Step])

  const isFinalStep = currentPage === 8 && section2Step === 2

  return (
    <form className="preference-form-pref" onSubmit={handleNext}>
      {currentPage === 7 && (
        <PreferenceSection1
          handle={handleChange}
          formData={formData}
        />
      )}

      {currentPage === 8 && (
        <PreferenceSection2
          step={section2Step}
          handle={handleChange}
          formData={formData}
        />
      )}

      <div className="bottom-btn-container-pref">
        <button
          className="preference-btn-pref"
          type="button"
          onClick={handleBack}
        >
          Back
        </button>

        <button
          className="preference-btn-pref is-primary-pref"
          type="submit"
        >
          {isFinalStep ? "Finish" : "Next"}
        </button>
      </div>
    </form>
  )
}