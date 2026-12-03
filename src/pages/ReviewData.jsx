import { useState } from "react";
import "../assets/style/review.css";

export default function ReviewData({ srcData, setData, submitting, nextStep }) {
  const [editDiri, setEditDiri] = useState(false);
  const [editTentang, setEditTentang] = useState(false);

  /* =========================
     OPTION QUESTIONNAIRE
  ========================= */

  const socialVibeOptions = [
    "Introvert",
    "Extrovert",
    "Ambivert"
  ];

  const activityOptions = [
    "Hangout",
    "Me time",
    "Olahraga",
    "Travelling",
    "Nonton film",
    "Chill at Home"
  ];

  const dailyStyleOptions = [
    "Morning person",
    "Night owl",
    "Morning Person",
    "Night Owl"
  ];

  const textingStyleOptions = [
    "Fast responder",
    "Slow responder",
    "Sometimes disappear"
  ];

  const uniqueDailyStyleOptions = [...new Set(dailyStyleOptions)];

  /* =========================
     DATA DIRI
  ========================= */

  function handleEditDiri() {
    if (editDiri) {
      if (
        !srcData.nama?.trim() ||
        !srcData.umur ||
        !srcData.tinggi ||
        !srcData.instagram?.trim()
      ) {
        alert("Semua data diri harus diisi.");
        return;
      }
    }
    setEditDiri(!editDiri);
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setData((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  /* =========================
     QUESTIONNAIRE
  ========================= */

  function handleQuestionnaireChange(event) {
    const { name, value } = event.target;
    setData((prev) => ({
      ...prev,
      questionnaire: {
        ...prev.questionnaire,
        [name]: value
      }
    }));
  }

  function handleSubmit() {
    submitting(srcData);
    nextStep();
  }

  const firstFood = Array.isArray(srcData.questionnaire?.foods)
    ? srcData.questionnaire.foods[0]
    : srcData.questionnaire?.foods;

  const firstWeekend = Array.isArray(srcData.questionnaire?.weekend)
    ? srcData.questionnaire.weekend[0]
    : srcData.questionnaire?.weekend;

  const firstHobby = Array.isArray(srcData.questionnaire?.hobby)
    ? srcData.questionnaire.hobby[0]
    : Array.isArray(srcData.questionnaire?.hobbies)
    ? srcData.questionnaire.hobbies[0]
    : srcData.questionnaire?.hobby;

  const firstLoveLanguage = Array.isArray(srcData.questionnaire?.loveLanguage)
    ? srcData.questionnaire.loveLanguage[0]
    : srcData.questionnaire?.loveLanguage;

  const summaryItems = [
    {
      key: "socialEnergy",
      label: "Social Vibe",
      value: srcData.questionnaire?.socialEnergy || "Introvert",
      options: socialVibeOptions
    },
    {
      key: "productive",
      label: "Daily Style",
      value: srcData.questionnaire?.productive || "Morning Person",
      options: uniqueDailyStyleOptions
    },
    {
      key: "communication",
      label: "Texting Style",
      value: srcData.questionnaire?.communication || "Fast responder",
      options: textingStyleOptions
    },
    {
      key: "freeTime",
      label: "Go To Activity",
      value: srcData.questionnaire?.freeTime || "Me time",
      options: activityOptions
    },
    {
      key: "food",
      label: "Food",
      value: firstFood || "Asian food",
      options: null
    },
    {
      key: "weekend",
      label: "Weekend",
      value: firstWeekend || "Chill at home",
      options: null
    },
    {
      key: "hobby",
      label: "Hobby",
      value: firstHobby || "Travelling",
      options: null
    },
    {
      key: "loveLanguage",
      label: "Love Language",
      value: firstLoveLanguage || "Words of affirmation",
      options: null
    }
  ];

  const formattedInstagram = srcData.instagram
    ? srcData.instagram.startsWith("@")
      ? srcData.instagram
      : `@${srcData.instagram}`
    : "";

  const GearIcon = () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );

  return (
    <div className="review-container-rev">
      <div className="review-header-rev">
        <h1>
          One Last Check
        </h1>
        <p className="review-subtitle-rev">
          before we find your perfect match!
        </p>
      </div>

      {/* =========================
          FOTO PROFIL & DATA DIRI
      ========================= */}
      <div className="review-avatar-wrapper-rev">
        <div className="review-avatar-circle-rev">
          {srcData.photoUrl ? (
            <img
              src={srcData.photoUrl}
              alt={srcData.nama || "Profile"}
              className="review-avatar-img-rev"
            />
          ) : (
            <span className="review-avatar-placeholder-rev">Foto</span>
          )}
        </div>
      </div>

      <section className="review-section-rev review-card-rev">
        <div className="review-section-head-rev">
          <h2>Your Data</h2>
          <button
            type="button"
            className={`review-edit-button-rev ${editDiri ? "is-active-rev" : ""}`}
            onClick={handleEditDiri}
            title={editDiri ? "selesai" : "ubah"}
            aria-label={editDiri ? "selesai edit data diri" : "ubah data diri"}
          >
            <GearIcon />
          </button>
        </div>

        <div className="review-data-rev">
          <div className="review-row-rev">
            <span>Name</span>
            <input
              type="text"
              name="nama"
              value={srcData.nama || ""}
              onChange={handleChange}
              disabled={!editDiri}
            />
          </div>

          <div className="review-row-rev">
            <span>Age</span>
            <div className="review-value-rev">
              <input
                type="number"
                name="umur"
                value={srcData.umur || ""}
                onChange={handleChange}
                disabled={!editDiri}
              />
            </div>
          </div>

          <div className="review-row-rev">
            <span>Height</span>
            <div className="review-value-rev">
              <input
                type="number"
                name="tinggi"
                value={srcData.tinggi || ""}
                onChange={handleChange}
                disabled={!editDiri}
              />
              <span className="units-rev">cm</span>
            </div>
          </div>

          <div className="review-row-rev">
            <span>Instagram</span>
            <input
              type="text"
              name="instagram"
              value={editDiri ? (srcData.instagram || "") : formattedInstagram}
              onChange={handleChange}
              disabled={!editDiri}
            />
          </div>
        </div>
      </section>

      {/* =========================
          TENTANG KAMU
      ========================= */}
      <section className="review-section-rev tentang-section-rev">
        <div className="review-section-head-rev">
          <h2>Tentang Kamu</h2>
          <button
            type="button"
            className={`review-edit-button-rev ${editTentang ? "is-active-rev" : ""}`}
            onClick={() => setEditTentang(!editTentang)}
            title={editTentang ? "selesai" : "ubah"}
            aria-label={editTentang ? "selesai edit tentang kamu" : "ubah tentang kamu"}
          >
            <GearIcon />
          </button>
        </div>

        <div className="review-pills-grid-rev">
          {summaryItems.map((item) => (
            <div key={item.key} className="review-pill-card-rev">
              {editTentang && item.options ? (
                <select
                  className="review-select-rev"
                  name={item.key}
                  value={srcData.questionnaire?.[item.key] || item.value}
                  onChange={handleQuestionnaireChange}
                >
                  {item.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <span className="review-answer-rev">{item.value}</span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* =========================
          SUBMIT
      ========================= */}
      <button
        type="button"
        onClick={handleSubmit}
        className="review-submit-rev"
      >
        Submit
      </button>
    </div>
  );
}