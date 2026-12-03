import { useEffect } from "react";
import iconQS5 from "../../assets/images/Asset_UI_QS5.png"
import iconQS6 from "../../assets/images/Asset_UI_QS6.png"

export default function QuizSection3({ step, handle, formData }) {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [step]);

  // Fungsi untuk menangani batasan klik dan mengubah data menjadi Array
  const handleCheckbox = (e, totalOptions) => {
    const { name, value, checked } = e.target;
    // Pastikan nilai default adalah array jika belum ada
    const currentValues = Array.isArray(formData[name]) ? formData[name] : [];

    // Logika limitasi
    const maxLimit = totalOptions > 4 ? 3 : 2;

    if (checked) {
      if (currentValues.length < maxLimit) {
        // Kirim event buatan ke fungsi handle parent
        handle({
          target: {
            name,
            value: [...currentValues, value],
          },
        });
      }
    } else {
      // Hapus data dari array jika di-uncheck
      handle({
        target: {
          name,
          value: currentValues.filter((item) => item !== value),
        },
      });
    }
  };

  return (
    <>
      <div className="quiz-container-qs">
        <div className="header-quiz-qs">
          <h1>A Little About You</h1>
          <p className="sub-header-qs">
            So, what makes you... you??
          </p>
        </div>

        {step === 5 && (
          <>
            {/* [SLOT GAMBAR 5: Masukkan gambar/ilustrasi Food Preference di sini, misal <img src={iconQS5} alt="icon-QS5" />] */}
            <div className="quiz-illustration-box-qs">
              <img src={iconQS5} alt="iconQS5" />
            </div>

            <section className="section-container-qs next-pages-qs">
              <p className="question-qs">Your food preference</p>
              <div className="label-container-qs">
                <label className="radio-option-qs calc-qs">
                  Asian food
                  <input
                    type="checkbox"
                    name="foods"
                    value="Asian food"
                    onChange={(e) => handleCheckbox(e, 5)}
                    checked={formData.foods?.includes("Asian food") || false}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Western
                  <input
                    type="checkbox"
                    name="foods"
                    value="Western"
                    onChange={(e) => handleCheckbox(e, 5)}
                    checked={formData.foods?.includes("Western") || false}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Indonesian food
                  <input
                    type="checkbox"
                    name="foods"
                    value="Indonesian food"
                    onChange={(e) => handleCheckbox(e, 5)}
                    checked={formData.foods?.includes("Indonesian food") || false}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Comfort food
                  <input
                    type="checkbox"
                    name="foods"
                    value="Comfort food"
                    onChange={(e) => handleCheckbox(e, 5)}
                    checked={formData.foods?.includes("Comfort food") || false}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Healthy set
                  <input
                    type="checkbox"
                    name="foods"
                    value="Healthy set"
                    onChange={(e) => handleCheckbox(e, 5)}
                    checked={formData.foods?.includes("Healthy set") || false}
                  />
                </label>
              </div>
            </section>
          </>
        )}

        {step === 6 && (
          <>
            {/* [SLOT GAMBAR 6: Masukkan gambar/ilustrasi Ideal Weekend di sini, misal <img src={iconQS6} alt="icon-QS6" />] */}
            <div className="quiz-illustration-box-qs">
              <img src={iconQS6} alt="iconQS6" />
            </div>

            <section className="section-container-qs">
              <p className="question-qs">Your ideal weekend looks like?</p>

              <div className="label-container-qs">
                <label className="radio-option-qs calc-qs">
                  Chill at home
                  <input
                    type="checkbox"
                    name="weekend"
                    value="Chill at home"
                    checked={formData.weekend?.includes("Chill at home") || false}
                    onChange={(e) => handleCheckbox(e, 5)}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Hangout with friends
                  <input
                    type="checkbox"
                    name="weekend"
                    value="Hangout with friends"
                    checked={formData.weekend?.includes("Hangout with friends") || false}
                    onChange={(e) => handleCheckbox(e, 5)}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Cafe hopping
                  <input
                    type="checkbox"
                    name="weekend"
                    value="Cafe Hopping"
                    checked={formData.weekend?.includes("Cafe Hopping") || false}
                    onChange={(e) => handleCheckbox(e, 5)}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Food hunting
                  <input
                    type="checkbox"
                    name="weekend"
                    value="Food Hunting"
                    checked={formData.weekend?.includes("Food Hunting") || false}
                    onChange={(e) => handleCheckbox(e, 5)}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Workout
                  <input
                    type="checkbox"
                    name="weekend"
                    value="Workout"
                    checked={formData.weekend?.includes("Workout") || false}
                    onChange={(e) => handleCheckbox(e, 5)}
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