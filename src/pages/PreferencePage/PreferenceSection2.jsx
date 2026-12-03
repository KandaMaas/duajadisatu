import iconPS2 from "../../assets/images/Asset_UI_PS2.png"
import iconPS3 from "../../assets/images/Asset_UI_PS3.png"

export default function PreferenceSection2({ step = 1, handle, formData }) {
  // Daftar semua pilihan love language
  const ALL_LOVE_LANGUAGES = [
    "Words of affirmation",
    "Giving gifts",
    "Quality time",
    "Acts of service",
    "Physical touch",
  ];

  // Fungsi untuk menangani batasan klik dan mengubah data menjadi Array
  const handleCheckbox = (e, totalOptions) => {
    const { name, value, checked } = e.target;
    // Pastikan nilai default adalah array jika belum ada
    const currentValues = Array.isArray(formData[name]) ? formData[name] : [];

    // Logika limitasi: jika opsi > 4 maksimal 3, jika 4 ke bawah maksimal 2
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

  // Handler khusus untuk "All of them" pada Love Language
  const handleSelectAllLoveLanguages = (e) => {
    const { checked } = e.target;

    handle({
      target: {
        name: "loveLanguage",
        // Jika dicentang, masukkan SEMUA opsi. Jika dilepas, kosongkan array.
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
      <div className="preference-container-pref quiz-container-pref">

        <header className="header-preference-pref">
          <h1>
            What&apos;s You&apos;re Looking For
          </h1>
          <p className="preference-font-sub-header-pref">
            First step to finding your kind of connection
          </p>
        </header>

        {step === 1 && (
          <>
            {/* [SLOT GAMBAR / ILUSTRASI HOBBY] */}
            <div className="preference-illustration-box-pref">
              <img src={iconPS2} alt="iconPS2" />
            </div>

            <section className="section-container-pref">
              <p className="question-pref">What hobby catches your attention?</p>
              <div className="label-container-pref">
                <label className="radio-option-pref calc-pref">
                  Travelling
                  <input
                    type="checkbox"
                    name="hobby"
                    value="Travelling"
                    checked={formData.hobby?.includes("Travelling") || false}
                    onChange={(e) => handleCheckbox(e, 7)}
                  />
                </label>

                <label className="radio-option-pref calc-pref">
                  Sports
                  <input
                    type="checkbox"
                    name="hobby"
                    value="Olahraga"
                    checked={formData.hobby?.includes("Olahraga") || false}
                    onChange={(e) => handleCheckbox(e, 7)}
                  />
                </label>

                <label className="radio-option-pref calc-pref">
                  Cooking
                  <input
                    type="checkbox"
                    name="hobby"
                    value="Memasak"
                    checked={formData.hobby?.includes("Memasak") || false}
                    onChange={(e) => handleCheckbox(e, 7)}
                  />
                </label>

                <label className="radio-option-pref calc-pref">
                  Reading
                  <input
                    type="checkbox"
                    name="hobby"
                    value="Baca buku"
                    checked={formData.hobby?.includes("Baca buku") || false}
                    onChange={(e) => handleCheckbox(e, 7)}
                  />
                </label>

                <label className="radio-option-pref calc-pref">
                  Music
                  <input
                    type="checkbox"
                    name="hobby"
                    value="Main musik"
                    checked={formData.hobby?.includes("Main musik") || false}
                    onChange={(e) => handleCheckbox(e, 7)}
                  />
                </label>

                <label className="radio-option-pref calc-pref">
                  Watching Films
                  <input
                    type="checkbox"
                    name="hobby"
                    value="Nonton Film"
                    checked={formData.hobby?.includes("Nonton Film") || false}
                    onChange={(e) => handleCheckbox(e, 7)}
                  />
                </label>

                <label className="radio-option-pref calc-pref">
                  Beauty &amp; fashion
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

        {step === 2 && (
          <>
            {/* [SLOT GAMBAR / ILUSTRASI LOVE LANGUAGE] */}
            <div className="preference-illustration-box-pref">
              <img src={iconPS3} alt="iconPS3" />
            </div>

            <section className="section-container-pref">
              <p className="question-pref">Your ideal partner's love language</p>

              <div className="label-container-pref">
                
                <label className="radio-option-pref calc-pref">
                  Words of affirmation
                  <input
                    type="checkbox"
                    name="loveLanguage"
                    value="Words of affirmation"
                    checked={formData.loveLanguage?.includes("Words of affirmation") || false}
                    onChange={(e) => handleCheckbox(e, 5)}
                  />
                </label>

                <label className="radio-option-pref calc-pref">
                  Giving gifts
                  <input
                    type="checkbox"
                    name="loveLanguage"
                    value="Giving gifts"
                    checked={formData.loveLanguage?.includes("Giving gifts") || false}
                    onChange={(e) => handleCheckbox(e, 5)}
                  />
                </label>

                <label className="radio-option-pref calc-pref">
                  Quality time
                  <input
                    type="checkbox"
                    name="loveLanguage"
                    value="Quality time"
                    checked={formData.loveLanguage?.includes("Quality time") || false}
                    onChange={(e) => handleCheckbox(e, 5)}
                  />
                </label>

                <label className="radio-option-pref calc-pref">
                  Acts of service
                  <input
                    type="checkbox"
                    name="loveLanguage"
                    value="Acts of service"
                    checked={formData.loveLanguage?.includes("Acts of service") || false}
                    onChange={(e) => handleCheckbox(e, 5)}
                  />
                </label>

                <label className="radio-option-pref calc-pref">
                  Physical touch
                  <input
                    type="checkbox"
                    name="loveLanguage"
                    value="Physical touch"
                    checked={formData.loveLanguage?.includes("Physical touch") || false}
                    onChange={(e) => handleCheckbox(e, 5)}
                  />
                </label>

                {/* Checkbox All of them */}
                <label className="radio-option-pref calc-pref">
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