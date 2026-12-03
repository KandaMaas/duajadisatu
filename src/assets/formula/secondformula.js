/* =====================================================
   MATCHING CONFIGURATION (Strict Rule Priority)
===================================================== */

const MATCHING_CONFIG = {

  // Batasan maksimal rekomendasi per peserta
  MAX_RECOMMENDATIONS: 3,

  // Skor minimum dibuat fleksibel agar tidak 0 rekomendasi
  MINIMUM_SCORE: 10,

  // Filter wajib
  FILTER: {
    gender: true, // WAJIB BEDA GENDER
    age: false,   // Dinonaktifkan agar fokus ke reciprocal score & top 3 terbesar
    height: false
  },

  WEIGHTS: {
    age: 15,
    height: 10,
    hobby: 10,
    socialEnergy: 10,
    productive: 5,
    communication: 15,
    freetime: 10,
    foods: 5,
    weekend: 5,
    loveLanguage: 10,
    entertainment: 5
  },

  MATCH_LEVEL: {
    exact: 100,
    close: 70,
    different: 40
  }
};


/* =====================================================
   QUESTIONNAIRE COMPATIBILITY
===================================================== */

const MATCH_RELATION = {
  socialEnergy: {
    Introvert: { Introvert: "exact", Ambivert: "close", Extrovert: "different" },
    Ambivert: { Introvert: "close", Ambivert: "exact", Extrovert: "close" },
    Extrovert: { Introvert: "different", Ambivert: "close", Extrovert: "exact" }
  },
  productive: {
    Morning: { Morning: "exact", "Night Owl": "different" },
    "Night Owl": { Morning: "different", "Night Owl": "exact" }
  },
  communication: {
    "Fast responder": { "Fast responder": "exact", "Slow responder": "different" },
    "Slow responder": { "Fast responder": "different", "Slow responder": "exact" }
  },
  freetime: {
    "Me time": { "Me time": "exact", Hangout: "different", "Chill at home": "close" },
    Hangout: { "Me time": "different", Hangout: "exact", "Chill at home": "close" },
    "Chill at home": { "Me time": "close", Hangout: "close", "Chill at home": "exact" }
  },
  foods: {
    "Asian food": { "Asian food": "exact", Western: "different", "Indonesian food": "close", "Comfort food": "close", "Healthy set": "different" },
    Western: { "Asian food": "different", Western: "exact", "Indonesian food": "different", "Comfort food": "close", "Healthy set": "different" },
    "Indonesian food": { "Asian food": "close", Western: "different", "Indonesian food": "exact", "Comfort food": "close", "Healthy set": "different" },
    "Comfort food": { "Asian food": "close", Western: "close", "Indonesian food": "close", "Comfort food": "exact", "Healthy set": "different" },
    "Healthy set": { "Asian food": "different", Western: "different", "Indonesian food": "different", "Comfort food": "different", "Healthy set": "exact" }
  },
  weekend: {
    "Chill at home": { "Chill at home": "exact", "Hangout with friends": "different", "Cafe Hopping": "different", "Food Hunting": "different", Workout: "different" },
    "Hangout with friends": { "Chill at home": "different", "Hangout with friends": "exact", "Cafe Hopping": "close", "Food Hunting": "close", Workout: "different" },
    "Cafe Hopping": { "Chill at home": "different", "Hangout with friends": "close", "Cafe Hopping": "exact", "Food Hunting": "close", Workout: "different" },
    "Food Hunting": { "Chill at home": "different", "Hangout with friends": "close", "Cafe Hopping": "close", "Food Hunting": "exact", Workout: "different" },
    Workout: { "Chill at home": "different", "Hangout with friends": "different", "Cafe Hopping": "different", "Food Hunting": "different", Workout: "exact" }
  },
  loveLanguage: {
    "Words of affirmation": { "Words of affirmation": "exact", "Giving a gift": "close", "Quality time": "close", "Physical touch": "different" },
    "Giving a gift": { "Words of affirmation": "close", "Giving a gift": "exact", "Quality time": "close", "Physical touch": "different" },
    "Quality time": { "Words of affirmation": "close", "Giving a gift": "close", "Quality time": "exact", "Physical touch": "close" },
    "Physical touch": { "Words of affirmation": "different", "Giving a gift": "different", "Quality time": "close", "Physical touch": "exact" }
  },
  entertainment: {
    "Drama & Romance": { "Drama & Romance": "exact", Comedy: "different", "Horror & Thriller": "different", "Music & Concerts": "close" },
    Comedy: { "Drama & Romance": "different", Comedy: "exact", "Horror & Thriller": "different", "Music & Concerts": "close" },
    "Horror & Thriller": { "Drama & Romance": "different", Comedy: "different", "Horror & Thriller": "exact", "Music & Concerts": "different" },
    "Music & Concerts": { "Drama & Romance": "close", Comedy: "close", "Horror & Thriller": "different", "Music & Concerts": "exact" }
  }
};


/* =====================================================
   HELPER & SCORING
===================================================== */

function getMatchValue(level) {
  return MATCHING_CONFIG.MATCH_LEVEL[level] ?? 0;
}

function calculateRangeScore(value, min, max) {
  if (value >= min && value <= max) return 100;
  return 50;
}

function calculateHobbyScore(preferenceA, userB) {
  if (!preferenceA?.hobby || !userB?.questionnaire?.hobby) return 50;
  if (preferenceA.hobby === userB.questionnaire.hobby) return 100;
  return MATCHING_CONFIG.MATCH_LEVEL.different;
}

function calculateQuestionnaireScore(field, valueA, valueB) {
  if (!valueA || !valueB) return 50;
  if (valueA === valueB) return MATCHING_CONFIG.MATCH_LEVEL.exact;
  const relation = MATCH_RELATION[field]?.[valueA]?.[valueB];
  if (!relation) return MATCHING_CONFIG.MATCH_LEVEL.different;
  return getMatchValue(relation);
}

function calculateOneWayScore(userA, userB) {
  const preference = userA.preference || {};
  const questionnaireA = userA.questionnaire || {};
  const questionnaireB = userB.questionnaire || {};

  let score = 0;

  const ageScore = calculateRangeScore(Number(userB.umur), Number(preference.minUmur || 18), Number(preference.maxUmur || 50));
  score += (ageScore * MATCHING_CONFIG.WEIGHTS.age) / 100;

  const heightScore = calculateRangeScore(Number(userB.tinggi), Number(preference.minTinggi || 140), Number(preference.maxTinggi || 200));
  score += (heightScore * MATCHING_CONFIG.WEIGHTS.height) / 100;

  const hobbyScore = calculateHobbyScore(preference, userB);
  score += (hobbyScore * MATCHING_CONFIG.WEIGHTS.hobby) / 100;

  const socialEnergyScore = calculateQuestionnaireScore("socialEnergy", questionnaireA.socialEnergy, questionnaireB.socialEnergy);
  score += (socialEnergyScore * MATCHING_CONFIG.WEIGHTS.socialEnergy) / 100;

  const productiveScore = calculateQuestionnaireScore("productive", questionnaireA.productive, questionnaireB.productive);
  score += (productiveScore * MATCHING_CONFIG.WEIGHTS.productive) / 100;

  const communicationScore = calculateQuestionnaireScore("communication", questionnaireA.communication, questionnaireB.communication);
  score += (communicationScore * MATCHING_CONFIG.WEIGHTS.communication) / 100;

  const freeTimeScore = calculateQuestionnaireScore("freetime", questionnaireA.freetime, questionnaireB.freetime);
  score += (freeTimeScore * MATCHING_CONFIG.WEIGHTS.freetime) / 100;

  const foodsScore = calculateQuestionnaireScore("foods", questionnaireA.foods, questionnaireB.foods);
  score += (foodsScore * MATCHING_CONFIG.WEIGHTS.foods) / 100;

  const weekendScore = calculateQuestionnaireScore("weekend", questionnaireA.weekend, questionnaireB.weekend);
  score += (weekendScore * MATCHING_CONFIG.WEIGHTS.weekend) / 100;

  const loveLanguageScore = calculateQuestionnaireScore("loveLanguage", questionnaireA.loveLanguage, questionnaireB.loveLanguage);
  score += (loveLanguageScore * MATCHING_CONFIG.WEIGHTS.loveLanguage) / 100;

  const entertainmentScore = calculateQuestionnaireScore("entertainment", questionnaireA.entertainment, questionnaireB.entertainment);
  score += (entertainmentScore * MATCHING_CONFIG.WEIGHTS.entertainment) / 100;

  return Number(score.toFixed(2));
}


/* =====================================================
   GENERATE REASONS (Mendukung Love Language Array & String, Max 4)
===================================================== */

function generateReasons(userA, userB) {
  let reasons = [];
  const qA = userA.questionnaire || {};
  const qB = userB.questionnaire || {};
  const prefA = userA.preference || {};

  // Helper untuk menambahkan trait secara bersih & utuh
  const addCleanTrait = (trait) => {
    if (!trait) return;

    // Jika data berupa Array (seperti loveLanguage di db Anda), ambil item-item di dalamnya
    if (Array.isArray(trait)) {
      trait.forEach((item) => {
        if (typeof item === "string") {
          addCleanTrait(item);
        }
      });
      return;
    }

    if (typeof trait !== "string") return;
    const fixedTrait = trait.trim();

    if (/[a-z][A-Z]/.test(fixedTrait)) {
      const parts = fixedTrait.split(/(?=[A-Z])/);
      parts.forEach((p) => {
        const cleaned = p.trim();
        if (cleaned && !reasons.includes(cleaned) && reasons.length < 4) {
          reasons.push(cleaned);
        }
      });
    } else {
      if (fixedTrait && !reasons.includes(fixedTrait) && reasons.length < 4) {
        reasons.push(fixedTrait);
      }
    }
  };

  // 1. PRIORITAS UTAMA: Love Language (Bisa berupa Array atau String di questionnaire / root user)
  const loveLang = qB.loveLanguage || userB.loveLanguage || userB.love_language;
  if (loveLang) {
    addCleanTrait(loveLang);
  }

  // 2. PRIORITAS KEDUA: Social Energy (Introvert / Extrovert / Ambivert)
  const socialEng = qB.socialEnergy || userB.socialEnergy || userB.social_energy;
  if (socialEng) {
    addCleanTrait(socialEng);
  }

  // 3. Hobi (Cek dari questionnaire atau preference)
  const hobbyB = qB.hobby || userB.hobby;
  if (hobbyB) {
    addCleanTrait(hobbyB);
  }

  // 4. Kuesioner pendukung lainnya hingga maksimal 4 kotak
  const otherFields = ["productive", "communication", "freetime", "foods", "weekend", "entertainment"];
  otherFields.forEach((field) => {
    const valB = qB[field] || userB[field];
    if (!valB) return;
    addCleanTrait(valB);
  });

  // Fallback jika kosong
  if (reasons.length === 0) {
    reasons.push("Aktif");
  }

  // Ambil mutlak maksimal 4 elemen terpisah
  return reasons.slice(0, 4);
}
/* =====================================================
   HARD FILTER (GENDER WAJIB BEDA)
===================================================== */

function isEligible(userA, userB) {
  if (MATCHING_CONFIG.FILTER.gender) {
    if (userA.gender === userB.gender) {
      return false;
    }
  }
  return true;
}


/* =====================================================
   RECIPROCAL SCORE & PAIRS BUILDING
===================================================== */

function calculateReciprocalScore(userA, userB) {
  const scoreAB = calculateOneWayScore(userA, userB);
  const scoreBA = calculateOneWayScore(userB, userA);
  const reciprocalScore = (scoreAB + scoreBA) / 2; // Berlaku dua belah pihak

  return {
    scoreAB,
    scoreBA,
    reciprocalScore: Number(reciprocalScore.toFixed(2))
  };
}

function buildPairs(users) {
  const pairs = [];

  for (let i = 0; i < users.length; i++) {
    for (let j = i + 1; j < users.length; j++) {
      const userA = users[i];
      const userB = users[j];

      // Wajib beda gender
      if (!isEligible(userA, userB)) {
        continue;
      }

      const score = calculateReciprocalScore(userA, userB);

      pairs.push({
        userA,
        userB,
        scoreAB: score.scoreAB,
        scoreBA: score.scoreBA,
        reciprocalScore: score.reciprocalScore
      });
    }
  }

  // Urutkan dari reciprocal score terbesar (Top Tercocok)
  pairs.sort((a, b) => b.reciprocalScore - a.reciprocalScore);
  return pairs;
}


/* =====================================================
   GENERATE MATCHING (Top 3 Terbesar, Max 3 User, No 0 Recs)
===================================================== */

function generateMatching(users) {
  const maxRecommendations = MATCHING_CONFIG.MAX_RECOMMENDATIONS;
  const recommendationCount = {};
  const results = {};

  users.forEach((user) => {
    const idKey = user.uid || user.id;
    recommendationCount[idKey] = 0;
    results[idKey] = {
      user,
      recommendations: []
    };
  });

  let pairs = buildPairs(users);

  // Fallback pengaman mutlak agar tidak pernah 0 rekomendasi (selama beda gender terpenuhi)
  if (pairs.length === 0 && users.length > 1) {
    for (let i = 0; i < users.length; i++) {
      for (let j = i + 1; j < users.length; j++) {
        if (users[i].gender !== users[j].gender) {
          pairs.push({
            userA: users[i],
            userB: users[j],
            scoreAB: 50,
            scoreBA: 50,
            reciprocalScore: 50
          });
        }
      }
    }
  }

  // Iterasi pemilihan berdasarkan skor terbesar (Pairs sudah terurut DESC)
  for (const pair of pairs) {
    const uidA = pair.userA.uid || pair.userA.id;
    const uidB = pair.userB.uid || pair.userB.id;

    // Batasan: Jika salah satu sudah mencapai max rekomendasi, lewati
    if (recommendationCount[uidA] >= maxRecommendations || recommendationCount[uidB] >= maxRecommendations) {
      continue;
    }

    // Cek apakah sudah saling merekomendasikan
    const alreadyA = results[uidA]?.recommendations.some(item => (item.uid || item.id) === uidB);
    const alreadyB = results[uidB]?.recommendations.some(item => (item.uid || item.id) === uidA);

    if (alreadyA || alreadyB) {
      continue;
    }

    // Masukkan A -> B (Top terbesar) + Array Reason (Maksimal 4 Trait Terpisah)
    results[uidA].recommendations.push({
      uid: uidB,
      id: uidB,
      nama: pair.userB.nama,
      umur: pair.userB.umur,
      tinggi: pair.userB.tinggi,
      ig: pair.userB.ig || pair.userB.instagram || "",
      photoUrl: pair.userB.photoUrl || pair.userB.photo || pair.userB.image || pair.userB.foto || "",
      score: pair.scoreAB,
      reciprocalScore: pair.reciprocalScore,
      reason: generateReasons(pair.userA, pair.userB)
    });

    // Masukkan B -> A (Top terbesar) + Array Reason (Maksimal 4 Trait Terpisah)
    results[uidB].recommendations.push({
      uid: uidA,
      id: uidA,
      nama: pair.userA.nama,
      umur: pair.userA.umur,
      tinggi: pair.userA.tinggi,
      ig: pair.userA.ig || pair.userA.instagram || "",
      photoUrl: pair.userA.photoUrl || pair.userA.photo || pair.userA.image || pair.userA.foto || "",
      score: pair.scoreBA,
      reciprocalScore: pair.reciprocalScore,
      reason: generateReasons(pair.userB, pair.userA)
    });

    recommendationCount[uidA]++;
    recommendationCount[uidB]++;
  }

  return Object.values(results);
}


/* =====================================================
   EXPORT
===================================================== */

const matching = {
  MATCHING_CONFIG,
  MATCH_RELATION,
  getMatchValue,
  calculateRangeScore,
  calculateHobbyScore,
  calculateQuestionnaireScore,
  calculateOneWayScore,
  isEligible,
  calculateReciprocalScore,
  buildPairs,
  generateMatching
};

export default matching;