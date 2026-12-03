import { useEffect } from "react";
import iconQS3 from "../../assets/images/Asset_UI_QS3.png"
import iconQS4 from "../../assets/images/Asset_UI_QS4.png"
export default function QuizSection2({ step, handle, formData }) {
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
            So, what makes you... you?
          </p>
        </div>

        {step === 3 && (
          <>
            {/* [SLOT GAMBAR 3: Masukkan gambar/ilustrasi Chat Style di sini, misal <img src={iconQS3} alt="icon-QS3" />] */}
            <div className="quiz-illustration-box-qs">
              <img src={iconQS3} alt="iconQS3" />
            </div>

            <section className="section-container-qs next-pages-qs">
              <p className="question-qs">
                When texting someone new, you're...
              </p>

              <div className="label-container-qs">
                <label className="radio-option-qs calc-qs">
                  Fast Responder
                  <input
                    type="radio"
                    name="communication"
                    value="Fast responder"
                    onChange={handle}
                    checked={formData.communication === "Fast responder"}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Slow Responder
                  <input
                    type="radio"
                    name="communication"
                    value="Slow responder"
                    onChange={handle}
                    checked={formData.communication === "Slow responder"}
                  />
                </label>
              </div>
            </section>
          </>
        )}

        {step === 4 && (
          <>
            {/* [SLOT GAMBAR 4: Masukkan gambar/ilustrasi Free Time Activity di sini, misal <img src={iconQS4} alt="icon-QS4" />] */}
            <div className="quiz-illustration-box-qs">
              <img src={iconQS4} alt="iconQS4" />
            </div>

            {/* FREE TIME */}
            <section className="section-container-qs">
              <p className="question-qs">
                What's your go-to activity when you're free?
              </p>

              <div className="label-container-qs">
                <label className="radio-option-qs calc-qs">
                  Me Time
                  <input
                    type="radio"
                    name="freeTime"
                    value="Me time"
                    onChange={handle}
                    checked={formData.freeTime === "Me time"}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Hangout
                  <input
                    type="radio"
                    name="freeTime"
                    value="Hangout"
                    onChange={handle}
                    checked={formData.freeTime === "Hangout"}
                  />
                </label>

                <label className="radio-option-qs calc-qs">
                  Chill At Home
                  <input
                    type="radio"
                    name="freeTime"
                    value="Chill at Home"
                    onChange={handle}
                    checked={formData.freeTime === "Chill at Home"}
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