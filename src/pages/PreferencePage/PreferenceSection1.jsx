import iconPS1 from "../../assets/images/Asset_UI_PS1.png"
export default function PreferenceSection1({ handle, formData }) {

  const umurMinPosition =
    ((formData.minUmur - 18) / (45 - 18)) * 100

  const umurMaxPosition =
    ((formData.maxUmur - 18) / (45 - 18)) * 100

  const tinggiMinPosition =
    ((formData.minTinggi - 140) / (200 - 140)) * 100

  const tinggiMaxPosition =
    ((formData.maxTinggi - 140) / (200 - 140)) * 100


  // =====================================================
  // HANDLE UMUR MIN
  // =====================================================

  function changeMinUmur(event) {

    const value = Number(event.target.value)

    if (value > formData.maxUmur) {
      return
    }

    handle({
      target: {
        name: "minUmur",
        value: value
      }
    })
  }


  // =====================================================
  // HANDLE UMUR MAX
  // =====================================================

  function changeMaxUmur(event) {

    const value = Number(event.target.value)

    if (value < formData.minUmur) {
      return
    }

    handle({
      target: {
        name: "maxUmur",
        value: value
      }
    })
  }


  // =====================================================
  // HANDLE TINGGI MIN
  // =====================================================

  function changeMinTinggi(event) {

    const value = Number(event.target.value)

    if (value > formData.maxTinggi) {
      return
    }

    handle({
      target: {
        name: "minTinggi",
        value: value
      }
    })
  }


  // =====================================================
  // HANDLE TINGGI MAX
  // =====================================================

  function changeMaxTinggi(event) {

    const value = Number(event.target.value)

    if (value < formData.minTinggi) {
      return
    }

    handle({
      target: {
        name: "maxTinggi",
        value: value
      }
    })
  }


  return (
    <div className="bg-black preference-container-pref">

      <header className="header-preference-pref">

        <h1>
          What&apos;s You&apos;re Looking For
        </h1>

        <p className="preference-font-sub-header-pref">
          First step to finding your kind of connection
        </p>

      </header>


      {/* [SLOT GAMBAR / ILUSTRASI PREFERENCE 1: Masukkan <img src={...} alt="..." /> milik Anda di sini] */}
      <div className="preference-illustration-box-pref">
        <img src={iconPS1} alt="iconPS1" />
      </div>


      {/* =========================
          RANGE UMUR
      ========================= */}

      <div className="range-section-pref">

        <label className="preference-label-pref">
          Your ideal partner's age range:
        </label>

        <div className="range-box-pref">

          <div className="range-track-pref">

            <div
              className="range-active-pref"
              style={{
                left: `calc(${umurMinPosition}% + ${10 - umurMinPosition * 0.2}px)`,
                width: `calc(${umurMaxPosition - umurMinPosition}% - ${(umurMaxPosition - umurMinPosition) * 0.2}px)`
              }}
            />


            {/* SLIDER MIN UMUR */}

            <input
              type="range"
              name="minUmur"
              min="18"
              max="45"
              value={formData.minUmur}
              onChange={changeMinUmur}
            />


            {/* SLIDER MAX UMUR */}

            <input
              type="range"
              name="maxUmur"
              min="18"
              max="45"
              value={formData.maxUmur}
              onChange={changeMaxUmur}
            />


            {/* ANGKA MIN */}

            <div
              className="range-value-pref min"
              style={{
                left: `calc(${umurMinPosition}% + ${10 - umurMinPosition * 0.2}px)`
              }}
            >
              {formData.minUmur}
            </div>


            {/* ANGKA MAX */}

            <div
              className="range-value-pref max"
              style={{
                left: `calc(${umurMaxPosition}% + ${10 - umurMaxPosition * 0.2}px)`
              }}
            >
              {formData.maxUmur}
            </div>

          </div>


          <div className="range-labels-pref">

            <span className="value-preference-pref">
              18 Years old
            </span>

            <span className="value-preference-pref">
              45 Years old
            </span>

          </div>

        </div>

      </div>


      {/* =========================
          RANGE TINGGI
      ========================= */}

      <div className="range-section-pref">

        <label className="preference-label-pref">
          Your ideal partner's height range:
        </label>

        <div className="range-box-pref">

          <div className="range-track-pref">

            <div
              className="range-active-pref"
              style={{
                left: `calc(${tinggiMinPosition}% + ${10 - tinggiMinPosition * 0.2}px)`,
                width: `calc(${tinggiMaxPosition - tinggiMinPosition}% - ${(tinggiMaxPosition - tinggiMinPosition) * 0.2}px)`
              }}
            />


            {/* SLIDER MIN TINGGI */}

            <input
              type="range"
              name="minTinggi"
              min="140"
              max="200"
              value={formData.minTinggi}
              onChange={changeMinTinggi}
            />


            {/* SLIDER MAX TINGGI */}

            <input
              type="range"
              name="maxTinggi"
              min="140"
              max="200"
              value={formData.maxTinggi}
              onChange={changeMaxTinggi}
            />


            {/* ANGKA MIN */}

            <div
              className="range-value-pref min"
              style={{
                left: `calc(${tinggiMinPosition}% + ${10 - tinggiMinPosition * 0.2}px)`
              }}
            >
              {formData.minTinggi}
            </div>


            {/* ANGKA MAX */}

            <div
              className="range-value-pref max"
              style={{
                left: `calc(${tinggiMaxPosition}% + ${10 - tinggiMaxPosition * 0.2}px)`
              }}
            >
              {formData.maxTinggi}
            </div>

          </div>


          <div className="range-labels-pref">

            <span className="value-preference-pref">
              140 cm
            </span>

            <span className="value-preference-pref">
              200 cm
            </span>

          </div>

        </div>

      </div>

    </div>
  )
}