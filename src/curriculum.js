/* eslint-disable */
// Single source of truth for the zuwad curriculum.
//
// Verse text is the Uthmani text from api.alquran.cloud (Tanzil), verbatim.
// The "what we learned" text is the ar.muyassar edition (التفسير الميسر), verbatim.
// Nothing here is paraphrased or generated. To change the order or add surahs,
// edit CURRICULUM - no component holds verse text.
//
// Order agreed with the owner: Al-Ikhlas, Al-Falaq, An-Nas, then backwards
// through the short surahs.

export const RECITER = 'Alafasy_128kbps';

export const audioFor = (surah, ayah) =>
  `https://everyayah.com/data/${RECITER}/${String(surah).padStart(3, '0')}${String(ayah).padStart(3, '0')}.mp3`;

export const SECTION_COUNT = 4;

export const CURRICULUM = [
 {
  "id": 1,
  "surah": 112,
  "name": "سُورَةُ الإِخۡلَاصِ",
  "stages": [
   {
    "id": 1,
    "ayah": 1,
    "text": "قُلْ هُوَ ٱللَّهُ أَحَدٌ",
    "words": [
     "قُلْ",
     "هُوَ",
     "ٱللَّهُ",
     "أَحَدٌ"
    ],
    "tafsir": "قل -أيها الرسول-: هو الله المتفرد بالألوهية والربوبية والأسماء والصفات، لا يشاركه أحد فيها."
   },
   {
    "id": 2,
    "ayah": 2,
    "text": "ٱللَّهُ ٱلصَّمَدُ",
    "words": [
     "ٱللَّهُ",
     "ٱلصَّمَدُ"
    ],
    "tafsir": "الله وحده المقصود في قضاء الحوائج والرغائب."
   },
   {
    "id": 3,
    "ayah": 3,
    "text": "لَمْ يَلِدْ وَلَمْ يُولَدْ",
    "words": [
     "لَمْ",
     "يَلِدْ",
     "وَلَمْ",
     "يُولَدْ"
    ],
    "tafsir": "ليس له ولد ولا والد ولا صاحبة."
   },
   {
    "id": 4,
    "ayah": 4,
    "text": "وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ",
    "words": [
     "وَلَمْ",
     "يَكُن",
     "لَّهُۥ",
     "كُفُوًا",
     "أَحَدٌۢ"
    ],
    "tafsir": "ولم يكن له مماثلا ولا مشابهًا أحد من خلقه، لا في أسمائه ولا في صفاته، ولا في أفعاله، تبارك وتعالى وتقدَّس."
   }
  ]
 },
 {
  "id": 2,
  "surah": 113,
  "name": "سُورَةُ الفَلَقِ",
  "stages": [
   {
    "id": 1,
    "ayah": 1,
    "text": "قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ",
    "words": [
     "قُلْ",
     "أَعُوذُ",
     "بِرَبِّ",
     "ٱلْفَلَقِ"
    ],
    "tafsir": "قل -أيها الرسول-: أعوذ وأعتصم برب الفلق، وهو الصبح."
   },
   {
    "id": 2,
    "ayah": 2,
    "text": "مِن شَرِّ مَا خَلَقَ",
    "words": [
     "مِن",
     "شَرِّ",
     "مَا",
     "خَلَقَ"
    ],
    "tafsir": "من شر جميع المخلوقات وأذاها."
   },
   {
    "id": 3,
    "ayah": 3,
    "text": "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ",
    "words": [
     "وَمِن",
     "شَرِّ",
     "غَاسِقٍ",
     "إِذَا",
     "وَقَبَ"
    ],
    "tafsir": "ومن شر ليل شديد الظلمة إذا دخل وتغلغل، وما فيه من الشرور والمؤذيات."
   },
   {
    "id": 4,
    "ayah": 4,
    "text": "وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِى ٱلْعُقَدِ",
    "words": [
     "وَمِن",
     "شَرِّ",
     "ٱلنَّفَّٰثَٰتِ",
     "فِى",
     "ٱلْعُقَدِ"
    ],
    "tafsir": "ومن شر الساحرات اللاتي ينفخن فيما يعقدن من عُقَد بقصد السحر."
   },
   {
    "id": 5,
    "ayah": 5,
    "text": "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
    "words": [
     "وَمِن",
     "شَرِّ",
     "حَاسِدٍ",
     "إِذَا",
     "حَسَدَ"
    ],
    "tafsir": "ومن شر حاسد مبغض للناس إذا حسدهم على ما وهبهم الله من نعم، وأراد زوالها عنهم، وإيقاع الأذى بهم."
   }
  ]
 },
 {
  "id": 3,
  "surah": 114,
  "name": "سُورَةُ النَّاسِ",
  "stages": [
   {
    "id": 1,
    "ayah": 1,
    "text": "قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ",
    "words": [
     "قُلْ",
     "أَعُوذُ",
     "بِرَبِّ",
     "ٱلنَّاسِ"
    ],
    "tafsir": "قل -أيها الرسول-: أعوذ وأعتصم برب الناس، القادر وحده على ردِّ شر الوسواس."
   },
   {
    "id": 2,
    "ayah": 2,
    "text": "مَلِكِ ٱلنَّاسِ",
    "words": [
     "مَلِكِ",
     "ٱلنَّاسِ"
    ],
    "tafsir": "ملك الناس المتصرف في كل شؤونهم، الغنيِّ عنهم."
   },
   {
    "id": 3,
    "ayah": 3,
    "text": "إِلَٰهِ ٱلنَّاسِ",
    "words": [
     "إِلَٰهِ",
     "ٱلنَّاسِ"
    ],
    "tafsir": "إله الناس الذي لا معبود بحق سواه."
   },
   {
    "id": 4,
    "ayah": 4,
    "text": "مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ",
    "words": [
     "مِن",
     "شَرِّ",
     "ٱلْوَسْوَاسِ",
     "ٱلْخَنَّاسِ"
    ],
    "tafsir": "من أذى الشيطان الذي يوسوس عند الغفلة، ويختفي عند ذكر الله."
   },
   {
    "id": 5,
    "ayah": 5,
    "text": "ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ",
    "words": [
     "ٱلَّذِى",
     "يُوَسْوِسُ",
     "فِى",
     "صُدُورِ",
     "ٱلنَّاسِ"
    ],
    "tafsir": "الذي يبثُّ الشر والشكوك في صدور الناس."
   },
   {
    "id": 6,
    "ayah": 6,
    "text": "مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ",
    "words": [
     "مِنَ",
     "ٱلْجِنَّةِ",
     "وَٱلنَّاسِ"
    ],
    "tafsir": "من شياطين الجن والإنس."
   }
  ]
 },
 {
  "id": 4,
  "surah": 111,
  "name": "سُورَةُ المَسَدِ",
  "stages": [
   {
    "id": 1,
    "ayah": 1,
    "text": "تَبَّتْ يَدَآ أَبِى لَهَبٍۢ وَتَبَّ",
    "words": [
     "تَبَّتْ",
     "يَدَآ",
     "أَبِى",
     "لَهَبٍۢ",
     "وَتَبَّ"
    ],
    "tafsir": "خسرت يدا أبي لهب وشقي بإيذائه رسول الله محمدا صلى الله عليه وسلم، وقد تحقق خسران أبي لهب."
   },
   {
    "id": 2,
    "ayah": 2,
    "text": "مَآ أَغْنَىٰ عَنْهُ مَالُهُۥ وَمَا كَسَبَ",
    "words": [
     "مَآ",
     "أَغْنَىٰ",
     "عَنْهُ",
     "مَالُهُۥ",
     "وَمَا",
     "كَسَبَ"
    ],
    "tafsir": "ما أغنى عنه ماله وولده، فلن يَرُدَّا عنه شيئًا من عذاب الله إذا نزل به."
   },
   {
    "id": 3,
    "ayah": 3,
    "text": "سَيَصْلَىٰ نَارًۭا ذَاتَ لَهَبٍۢ",
    "words": [
     "سَيَصْلَىٰ",
     "نَارًۭا",
     "ذَاتَ",
     "لَهَبٍۢ"
    ],
    "tafsir": "سيدخل نارًا متأججة، هو وامرأته التي كانت تحمل الشوك، فتطرحه في طريق النبي صلى الله عليه وسلم؛ لأذيَّته."
   },
   {
    "id": 4,
    "ayah": 4,
    "text": "وَٱمْرَأَتُهُۥ حَمَّالَةَ ٱلْحَطَبِ",
    "words": [
     "وَٱمْرَأَتُهُۥ",
     "حَمَّالَةَ",
     "ٱلْحَطَبِ"
    ],
    "tafsir": "سيدخل نارًا متأججة، هو وامرأته التي كانت تحمل الشوك، فتطرحه في طريق النبي صلى الله عليه وسلم؛ لأذيَّته."
   },
   {
    "id": 5,
    "ayah": 5,
    "text": "فِى جِيدِهَا حَبْلٌۭ مِّن مَّسَدٍۭ",
    "words": [
     "فِى",
     "جِيدِهَا",
     "حَبْلٌۭ",
     "مِّن",
     "مَّسَدٍۭ"
    ],
    "tafsir": "في عنقها حبل محكم الفَتْلِ مِن ليف شديد خشن، تُرْفَع به في نار جهنم، ثم تُرْمى إلى أسفلها."
   }
  ]
 },
 {
  "id": 5,
  "surah": 110,
  "name": "سُورَةُ النَّصۡرِ",
  "stages": [
   {
    "id": 1,
    "ayah": 1,
    "text": "إِذَا جَآءَ نَصْرُ ٱللَّهِ وَٱلْفَتْحُ",
    "words": [
     "إِذَا",
     "جَآءَ",
     "نَصْرُ",
     "ٱللَّهِ",
     "وَٱلْفَتْحُ"
    ],
    "tafsir": "إذا تمَّ لك -أيها الرسول- النصر على كفار قريش، وتم لك فتح \"مكة\"."
   },
   {
    "id": 2,
    "ayah": 2,
    "text": "وَرَأَيْتَ ٱلنَّاسَ يَدْخُلُونَ فِى دِينِ ٱللَّهِ أَفْوَاجًۭا",
    "words": [
     "وَرَأَيْتَ",
     "ٱلنَّاسَ",
     "يَدْخُلُونَ",
     "فِى",
     "دِينِ",
     "ٱللَّهِ",
     "أَفْوَاجًۭا"
    ],
    "tafsir": "ورأيت الكثير من الناس يدخلون في الإسلام جماعات جماعات."
   },
   {
    "id": 3,
    "ayah": 3,
    "text": "فَسَبِّحْ بِحَمْدِ رَبِّكَ وَٱسْتَغْفِرْهُ ۚ إِنَّهُۥ كَانَ تَوَّابًۢا",
    "words": [
     "فَسَبِّحْ",
     "بِحَمْدِ",
     "رَبِّكَ",
     "وَٱسْتَغْفِرْهُ",
     "ۚ",
     "إِنَّهُۥ",
     "كَانَ",
     "تَوَّابًۢا"
    ],
    "tafsir": "إذا وقع ذلك فتهيأ للقاء ربك بالإكثار من التسبيح بحمده والإكثار من استغفاره، إنه كان توابًا على المسبحين والمستغفرين، يتوب عليهم ويرحمهم ويقبل توبتهم."
   }
  ]
 },
 {
  "id": 6,
  "surah": 109,
  "name": "سُورَةُ الكَافِرُونَ",
  "stages": [
   {
    "id": 1,
    "ayah": 1,
    "text": "قُلْ يَٰٓأَيُّهَا ٱلْكَٰفِرُونَ",
    "words": [
     "قُلْ",
     "يَٰٓأَيُّهَا",
     "ٱلْكَٰفِرُونَ"
    ],
    "tafsir": "قل -أيها الرسول- للذين كفروا بالله ورسوله: يا أيها الكافرون بالله."
   },
   {
    "id": 2,
    "ayah": 2,
    "text": "لَآ أَعْبُدُ مَا تَعْبُدُونَ",
    "words": [
     "لَآ",
     "أَعْبُدُ",
     "مَا",
     "تَعْبُدُونَ"
    ],
    "tafsir": "لا أعبد ما تعبدون من الأصنام والآلهة الزائفة."
   },
   {
    "id": 3,
    "ayah": 3,
    "text": "وَلَآ أَنتُمْ عَٰبِدُونَ مَآ أَعْبُدُ",
    "words": [
     "وَلَآ",
     "أَنتُمْ",
     "عَٰبِدُونَ",
     "مَآ",
     "أَعْبُدُ"
    ],
    "tafsir": "ولا أنتم عابدون ما أعبد من إله واحد، هو الله رب العالمين المستحق وحده للعبادة."
   },
   {
    "id": 4,
    "ayah": 4,
    "text": "وَلَآ أَنَا۠ عَابِدٌۭ مَّا عَبَدتُّمْ",
    "words": [
     "وَلَآ",
     "أَنَا۠",
     "عَابِدٌۭ",
     "مَّا",
     "عَبَدتُّمْ"
    ],
    "tafsir": "ولا أنا عابد ما عبدتم من الأصنام والآلهة الباطلة."
   },
   {
    "id": 5,
    "ayah": 5,
    "text": "وَلَآ أَنتُمْ عَٰبِدُونَ مَآ أَعْبُدُ",
    "words": [
     "وَلَآ",
     "أَنتُمْ",
     "عَٰبِدُونَ",
     "مَآ",
     "أَعْبُدُ"
    ],
    "tafsir": "ولا أنتم عابدون مستقبلا ما أعبد. وهذه الآية نزلت في أشخاص بأعيانهم من المشركين، قد علم الله أنهم لا يؤمنون أبدًا."
   },
   {
    "id": 6,
    "ayah": 6,
    "text": "لَكُمْ دِينُكُمْ وَلِىَ دِينِ",
    "words": [
     "لَكُمْ",
     "دِينُكُمْ",
     "وَلِىَ",
     "دِينِ"
    ],
    "tafsir": "لكم دينكم الذي أصررتم على اتباعه، ولي ديني الذي لا أبغي غيره."
   }
  ]
 },
 {
  "id": 7,
  "surah": 108,
  "name": "سُورَةُ الكَوۡثَرِ",
  "stages": [
   {
    "id": 1,
    "ayah": 1,
    "text": "إِنَّآ أَعْطَيْنَٰكَ ٱلْكَوْثَرَ",
    "words": [
     "إِنَّآ",
     "أَعْطَيْنَٰكَ",
     "ٱلْكَوْثَرَ"
    ],
    "tafsir": "إنا أعطيناك -أيها النبي- الخير الكثير في الدنيا والآخرة، ومن ذلك نهر الكوثر في الجنة الذي حافتاه خيام اللؤلؤ المجوَّف، وطينه المسك."
   },
   {
    "id": 2,
    "ayah": 2,
    "text": "فَصَلِّ لِرَبِّكَ وَٱنْحَرْ",
    "words": [
     "فَصَلِّ",
     "لِرَبِّكَ",
     "وَٱنْحَرْ"
    ],
    "tafsir": "فأخلص لربك صلاتك كلها، واذبح ذبيحتك له وعلى اسمه وحده."
   },
   {
    "id": 3,
    "ayah": 3,
    "text": "إِنَّ شَانِئَكَ هُوَ ٱلْأَبْتَرُ",
    "words": [
     "إِنَّ",
     "شَانِئَكَ",
     "هُوَ",
     "ٱلْأَبْتَرُ"
    ],
    "tafsir": "إن مبغضك ومبغض ما جئت به من الهدى والنور، هو المنقطع أثره، المقطوع من كل خير."
   }
  ]
 },
 {
  "id": 8,
  "surah": 107,
  "name": "سُورَةُ المَاعُونِ",
  "stages": [
   {
    "id": 1,
    "ayah": 1,
    "text": "أَرَءَيْتَ ٱلَّذِى يُكَذِّبُ بِٱلدِّينِ",
    "words": [
     "أَرَءَيْتَ",
     "ٱلَّذِى",
     "يُكَذِّبُ",
     "بِٱلدِّينِ"
    ],
    "tafsir": "أرأيت حال ذلك الذي يكذِّب بالبعث والجزاء؟"
   },
   {
    "id": 2,
    "ayah": 2,
    "text": "فَذَٰلِكَ ٱلَّذِى يَدُعُّ ٱلْيَتِيمَ",
    "words": [
     "فَذَٰلِكَ",
     "ٱلَّذِى",
     "يَدُعُّ",
     "ٱلْيَتِيمَ"
    ],
    "tafsir": "فذلك الذي يدفع اليتيم بعنف وشدة عن حقه؛ لقساوة قلبه."
   },
   {
    "id": 3,
    "ayah": 3,
    "text": "وَلَا يَحُضُّ عَلَىٰ طَعَامِ ٱلْمِسْكِينِ",
    "words": [
     "وَلَا",
     "يَحُضُّ",
     "عَلَىٰ",
     "طَعَامِ",
     "ٱلْمِسْكِينِ"
    ],
    "tafsir": "ولا يحضُّ غيره على إطعام المسكين، فكيف له أن يطعمه بنفسه؟"
   },
   {
    "id": 4,
    "ayah": 4,
    "text": "فَوَيْلٌۭ لِّلْمُصَلِّينَ",
    "words": [
     "فَوَيْلٌۭ",
     "لِّلْمُصَلِّينَ"
    ],
    "tafsir": "فعذاب شديد للمصلين الذين هم عن صلاتهم لاهون، لا يقيمونها على وجهها، ولا يؤدونها في وقتها."
   },
   {
    "id": 5,
    "ayah": 5,
    "text": "ٱلَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ",
    "words": [
     "ٱلَّذِينَ",
     "هُمْ",
     "عَن",
     "صَلَاتِهِمْ",
     "سَاهُونَ"
    ],
    "tafsir": "فعذاب شديد للمصلين الذين هم عن صلاتهم لاهون، لا يقيمونها على وجهها، ولا يؤدونها في وقتها."
   },
   {
    "id": 6,
    "ayah": 6,
    "text": "ٱلَّذِينَ هُمْ يُرَآءُونَ",
    "words": [
     "ٱلَّذِينَ",
     "هُمْ",
     "يُرَآءُونَ"
    ],
    "tafsir": "الذين هم يتظاهرون بأعمال الخير مراءاة للناس."
   },
   {
    "id": 7,
    "ayah": 7,
    "text": "وَيَمْنَعُونَ ٱلْمَاعُونَ",
    "words": [
     "وَيَمْنَعُونَ",
     "ٱلْمَاعُونَ"
    ],
    "tafsir": "ويمنعون إعارة ما لا تضر إعارته من الآنية وغيرها، فلا هم أحسنوا عبادة ربهم، ولا هم أحسنوا إلى خلقه."
   }
  ]
 }
];

export const findLevel = (levelId) =>
  CURRICULUM.find((level) => String(level.id) === String(levelId));

export const findStage = (levelId, stageId) => {
  const level = findLevel(levelId);
  if (!level) return null;
  return level.stages.find((stage) => String(stage.id) === String(stageId)) || null;
};

/* ---------------------------------------------------------------- progress
   One place that answers "what is open". Progress is the set of finished
   sections, keyed "<level>-<stage>-<section>", kept in localStorage.
   Everything is sequential: on a fresh device only level 1, its first stage
   and that stage's first section are open, and each next item opens when the
   previous one is finished.                                                */

const KEY = 'zuwad.progress.v1';

const empty = () => ({ sections: {} });

export const loadProgress = () => {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(KEY));
    if (!parsed || typeof parsed !== 'object' || !parsed.sections) return empty();
    return parsed;
  } catch (e) {
    return empty();
  }
};

const save = (progress) => {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(progress));
  } catch (e) {
    /* storage can be unavailable in private mode; the session still works */
  }
};

export const sectionKey = (levelId, stageId, section) => `${levelId}-${stageId}-${section}`;

export const isSectionDone = (levelId, stageId, section) =>
  Boolean(loadProgress().sections[sectionKey(levelId, stageId, section)]);

export const markSectionDone = (levelId, stageId, section) => {
  const progress = loadProgress();
  progress.sections[sectionKey(levelId, stageId, section)] = true;
  save(progress);
  return progress;
};

export const stageDone = (levelId, stageId) => {
  for (let section = 1; section <= SECTION_COUNT; section += 1) {
    if (!isSectionDone(levelId, stageId, section)) return false;
  }
  return true;
};

export const stageSectionsDone = (levelId, stageId) => {
  let done = 0;
  for (let section = 1; section <= SECTION_COUNT; section += 1) {
    if (isSectionDone(levelId, stageId, section)) done += 1;
  }
  return done;
};

export const levelDone = (levelId) => {
  const level = findLevel(levelId);
  if (!level) return false;
  return level.stages.every((stage) => stageDone(level.id, stage.id));
};

export const isLevelUnlocked = (levelId) => {
  const level = findLevel(levelId);
  if (!level) return false;
  if (level.id === 1) return true;
  const previous = CURRICULUM.find((item) => item.id === level.id - 1);
  return previous ? levelDone(previous.id) : false;
};

export const isStageUnlocked = (levelId, stageId) => {
  const level = findLevel(levelId);
  if (!level || !isLevelUnlocked(level.id)) return false;
  const index = level.stages.findIndex((item) => String(item.id) === String(stageId));
  if (index < 0) return false;
  if (index === 0) return true;
  return stageDone(level.id, level.stages[index - 1].id);
};

export const isSectionUnlocked = (levelId, stageId, section) => {
  if (!isStageUnlocked(levelId, stageId)) return false;
  if (section <= 1) return true;
  return isSectionDone(levelId, stageId, section - 1);
};

export const resetProgress = () => save(empty());
