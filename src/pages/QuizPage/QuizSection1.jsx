import { useEffect } from "react";
import iconQS1 from "../../assets/images/Asset_UI_QS1.png";
import iconQS2 from "../../assets/images/Asset_UI_QS2.png";

export default function QuizSection1({ step, handle, formData }) {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [step]);

  return (
    <>
      <div className="quiz-container-qs">
        <div className="header-quiz-qs">
          <h1>A Little About You</h1>
          <p className="sub-header-qs">
            So, what makes you... you??
          </p>
        </div>
        {step === 1 && (
          <>
            {/* [SLOT GAMBAR 1: Social Vibe] */}
            <div className="quiz-illustration-box-qs">
              <img src={iconQS1} alt="icon-QS1" />
            </div>

            <section className="section-container-qs">
              <p className="question-qs">
                So, what is your social vibe?
              </p>

              <div className="label-container-qs">
                <label className="radio-option-qs">
                  Introvert
                  <input
                    type="radio"
                    name="socialEnergy"
                    value="Introvert"
                    onChange={handle}
                    checked={formData.socialEnergy === "Introvert"}
                  />
                </label>

                <label className="radio-option-qs">
                  Ambivert
                  <input
                    type="radio"
                    name="socialEnergy"
                    value="Ambivert"
                    onChange={handle}
                    checked={formData.socialEnergy === "Ambivert"}
                  />
                </label>

                <label className="radio-option-qs">
                  Extrovert
                  <input
                    type="radio"
                    name="socialEnergy"
                    value="Extrovert"
                    onChange={handle}
                    checked={formData.socialEnergy === "Extrovert"}
                  />
                </label>
              </div>
            </section>
          </>
        )}

        {step === 2 && (
          <>
            {/* [SLOT GAMBAR 2: Daily Style] */}
            <div className="quiz-illustration-box-qs">
              <img src={iconQS2} alt="icon-QS2" />
            </div>

            {/* PRODUCTIVE */}
            <section className="section-container-qs next-pages-qs">
              <p className="question-qs">
                Your daily style?
              </p>

              <div className="label-container-qs">
                <label className="radio-option-qs calc-qs">
                  Morning Person
                  <input
                    type="radio"
                    name="productive"
                    value="Morning Person"
                    onChange={handle}
                    checked={formData.productive === "Morning Person"}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Night Owl
                  <input
                    type="radio"
                    name="productive"
                    value="Night Owl"
                    onChange={handle}
                    checked={formData.productive === "Night Owl"}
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