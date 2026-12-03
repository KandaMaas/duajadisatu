import { useEffect } from "react";
import iconQS7 from "../../assets/images/Asset_UI_QS7.png"
import iconQS8 from "../../assets/images/Asset_UI_QS8.png"

export default function QuizSection4({ step, handle, formData }) {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [step]);

  // Daftar semua pilihan love language
  const ALL_LOVE_LANGUAGES = [
    "Words of affirmation",
    "Giving gifts",
    "Quality time",
    "Acts of service",
    "Physical touch",
  ];

  // Auto-select opsi pertama secara default jika data masih kosong
  useEffect(() => {
    if (!formData.hobby || formData.hobby.length === 0) {
      handle({
        target: {
          name: "hobby",
          value: ["Travelling"],
        },
      });
    }

    if (!formData.loveLanguage || formData.loveLanguage.length === 0) {
      handle({
        target: {
          name: "loveLanguage",
          value: ["Words of affirmation"],
        },
      });
    }
  }, []);

  // Fungsi untuk menangani batasan klik dan mengubah data menjadi Array
  const handleCheckbox = (e, totalOptions) => {
    const { name, value, checked } = e.target;
    const currentValues = Array.isArray(formData[name]) ? formData[name] : [];
    const maxLimit = totalOptions > 4 ? 3 : 2;

    if (checked) {
      // Cegah penambahan manual jika sudah mencapai/melebihi limit
      if (currentValues.length >= maxLimit) return;

      handle({
        target: {
          name,
          value: [...currentValues, value],
        },
      });
    } else {
      // Uncheck selalu bisa, meskipun sedang pilih "All of them"
      handle({
        target: {
          name,
          value: currentValues.filter((item) => item !== value),
        },
      });
    }
  };

  // Handler khusus untuk "All of them" pada Love Language
  const handleSelectAllLoveLanguages = (e) => {
    const { checked } = e.target;

    handle({
      target: {
        name: "loveLanguage",
        value: checked ? [...ALL_LOVE_LANGUAGES] : [],
      },
    });
  };

  // Cek apakah SEMUA opsi love language saat ini sudah terpilih
  const isAllLoveLanguagesSelected = ALL_LOVE_LANGUAGES.every((option) =>
    formData.loveLanguage?.includes(option)
  );

  return (
    <>
      <div className="quiz-container-qs">
        <div className="header-quiz-qs">
          <h1>A Little About You</h1>
          <p className="sub-header-qs">
            So, what makes you... you??
          </p>
        </div>

        {step === 7 && (
          <>
            {/* [SLOT GAMBAR 7: Masukkan gambar/ilustrasi Hobby di sini, misal <img src={iconQS7} alt="icon-QS7" />] */}
            <div className="quiz-illustration-box-qs">
               <img src={iconQS7} alt="iconQS7" />
            </div>

            <section className="section-container-qs next-pages-qs">
              <p className="question-qs">What hobby catches your attention?</p>
              <div className="label-container-qs">
                <label className="radio-option-qs calc-qs">
                  Travelling
                  <input
                    type="checkbox"
                    name="hobby"
                    value="Travelling"
                    checked={formData.hobby?.includes("Travelling") || false}
                    onChange={(e) => handleCheckbox(e, 7)}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Sports
                  <input
                    type="checkbox"
                    name="hobby"
                    value="Olahraga"
                    checked={formData.hobby?.includes("Olahraga") || false}
                    onChange={(e) => handleCheckbox(e, 7)}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Cooking
                  <input
                    type="checkbox"
                    name="hobby"
                    value="Memasak"
                    checked={formData.hobby?.includes("Memasak") || false}
                    onChange={(e) => handleCheckbox(e, 7)}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Reading
                  <input
                    type="checkbox"
                    name="hobby"
                    value="Baca buku"
                    checked={formData.hobby?.includes("Baca buku") || false}
                    onChange={(e) => handleCheckbox(e, 7)}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Music
                  <input
                    type="checkbox"
                    name="hobby"
                    value="Main musik"
                    checked={formData.hobby?.includes("Main musik") || false}
                    onChange={(e) => handleCheckbox(e, 7)}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Watching Films
                  <input
                    type="checkbox"
                    name="hobby"
                    value="Nonton film"
                    checked={formData.hobby?.includes("Nonton film") || false}
                    onChange={(e) => handleCheckbox(e, 7)}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Beauty & fashion
                  <input
                    type="checkbox"
                    name="hobby"
                    value="Beauty & fashion"
                    checked={formData.hobby?.includes("Beauty & fashion") || false}
                    onChange={(e) => handleCheckbox(e, 7)}
                  />
                </label>
              </div>
            </section>
          </>
        )}

        {step === 8 && (
          <>
            {/* [SLOT GAMBAR 8: Masukkan gambar/ilustrasi Love Language di sini, misal <img src={iconQS8} alt="icon-QS8" />] */}
            <div className="quiz-illustration-box-qs">
              <img src={iconQS8} alt="iconQS8" />
            </div>

            <section className="section-container-qs">
              <p className="question-qs">
                What is your love languages?
              </p>

              <div className="label-container-qs">
                <label className="radio-option-qs calc-qs">
                  Words of affirmation
                  <input
                    type="checkbox"
                    name="loveLanguage"
                    value="Words of affirmation"
                    checked={
                      formData.loveLanguage?.includes("Words of affirmation") ||
                      false
                    }
                    onChange={(e) => handleCheckbox(e, 5)}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Giving gifts
                  <input
                    type="checkbox"
                    name="loveLanguage"
                    value="Giving gifts"
                    checked={
                      formData.loveLanguage?.includes("Giving gifts") || false
                    }
                    onChange={(e) => handleCheckbox(e, 5)}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Quality time
                  <input
                    type="checkbox"
                    name="loveLanguage"
                    value="Quality time"
                    checked={
                      formData.loveLanguage?.includes("Quality time") || false
                    }
                    onChange={(e) => handleCheckbox(e, 5)}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Acts of service
                  <input
                    type="checkbox"
                    name="loveLanguage"
                    value="Acts of service"
                    checked={
                      formData.loveLanguage?.includes("Acts of service") || false
                    }
                    onChange={(e) => handleCheckbox(e, 5)}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Physical touch
                  <input
                    type="checkbox"
                    name="loveLanguage"
                    value="Physical touch"
                    checked={
                      formData.loveLanguage?.includes("Physical touch") || false
                    }
                    onChange={(e) => handleCheckbox(e, 5)}
                  />
                </label>

                {/* Checkbox All of them */}
                <label className="radio-option-qs calc-qs">
                  <strong>All of them</strong>
                  <input
                    type="checkbox"
                    name="loveLanguageAll"
                    checked={isAllLoveLanguagesSelected}
                    onChange={handleSelectAllLoveLanguages}
                  />
                </label>
              </div>
            </section>
          </>
        )}
      </div>
    </>
  );
}