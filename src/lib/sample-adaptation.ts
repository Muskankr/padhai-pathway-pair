import { applyOptions, type Lesson, type LessonOptions } from "./lesson";
const variants = {
  "Beginner-friendly": {
    english:
      "Every living thing needs energy. Unlike us, plants can make their own food. They use light from the Sun. This process is called photosynthesis.\n\nFirst, roots take up water from the soil. Leaves take in carbon dioxide, a gas in the air. Inside leaf cells are small structures called chloroplasts. They contain chlorophyll, the green pigment that captures light energy.\n\nThe plant uses this energy to turn water and carbon dioxide into glucose, a sugar. Glucose stores energy that helps the plant grow. Oxygen is released as a by-product. Think of a leaf as a small food factory powered by sunlight.\n\nPlants support food chains by making this food. They also remove some carbon dioxide from the air and release oxygen that many living things need to breathe.",
    hindi:
      "हर जीव को ऊर्जा चाहिए। हमारी तरह भोजन खाने के बजाय पौधे अपना भोजन स्वयं बना सकते हैं। वे सूर्य के प्रकाश का उपयोग करते हैं। इसे प्रकाश संश्लेषण कहते हैं।\n\nपहले जड़ें मिट्टी से पानी लेती हैं। पत्तियाँ हवा से कार्बन डाइऑक्साइड लेती हैं। पत्तियों की कोशिकाओं में हरितलवक होते हैं। इनमें क्लोरोफिल नाम का हरा वर्णक होता है, जो प्रकाश की ऊर्जा लेता है।\n\nपौधा इस ऊर्जा से पानी और कार्बन डाइऑक्साइड को ग्लूकोज़ नाम की शर्करा में बदलता है। ग्लूकोज़ बढ़ने के लिए ऊर्जा देता है। इस प्रक्रिया में ऑक्सीजन भी निकलती है। पत्ती सूर्य के प्रकाश से चलने वाला छोटा भोजन कारखाना जैसी है।\n\nपौधों का बनाया भोजन खाद्य श्रृंखलाओं का आधार है। पौधे हवा से कुछ कार्बन डाइऑक्साइड लेते हैं और ऑक्सीजन छोड़ते हैं।",
  },
  Standard: {
    english:
      "Photosynthesis converts light energy into chemical energy stored in glucose. In green plants, it occurs in chloroplasts, which contain the light-absorbing pigment chlorophyll.\n\nPlants absorb water through their roots and carbon dioxide from the atmosphere. Using light energy, they synthesize glucose from these raw materials and release oxygen as a by-product. A simplified summary is: carbon dioxide + water + light energy → glucose + oxygen.\n\nGlucose provides fuel for cellular respiration and supports growth. Photosynthesis is the foundation of most food chains and helps regulate atmospheric carbon dioxide.",
    hindi:
      "प्रकाश संश्लेषण प्रकाश की ऊर्जा को ग्लूकोज़ में संचित रासायनिक ऊर्जा में बदलता है। हरे पौधों में यह हरितलवकों में होता है। इनमें प्रकाश अवशोषित करने वाला क्लोरोफिल वर्णक होता है।\n\nपौधे जड़ों से पानी और वायुमंडल से कार्बन डाइऑक्साइड लेते हैं। प्रकाश की ऊर्जा से इन पदार्थों को ग्लूकोज़ में बदलते हैं और उपोत्पाद के रूप में ऑक्सीजन छोड़ते हैं। सरल सार है: कार्बन डाइऑक्साइड + पानी + प्रकाश की ऊर्जा → ग्लूकोज़ + ऑक्सीजन।\n\nग्लूकोज़ कोशिकीय श्वसन के लिए ऊर्जा स्रोत है और वृद्धि में मदद करता है। प्रकाश संश्लेषण अधिकांश खाद्य श्रृंखलाओं का आधार है और वायुमंडलीय कार्बन डाइऑक्साइड को नियंत्रित करने में भूमिका निभाता है।",
  },
};
const hindiOptions = [
  ["मिट्टी", "सूर्य का प्रकाश", "ऑक्सीजन", "हवा"],
  ["ग्लूकोज़", "पानी", "क्लोरोफिल", "कार्बन डाइऑक्साइड"],
  ["कार्बन डाइऑक्साइड", "ऑक्सीजन", "हीलियम", "हाइड्रोजन"],
  ["नमक", "प्रोटीन", "पानी", "ग्लूकोज़"],
  ["नाइट्रोजन", "कार्बन डाइऑक्साइड", "ऑक्सीजन", "मीथेन"],
];
const hindiExplanations = [
  "सूर्य का प्रकाश पौधों को ग्लूकोज़ बनाने के लिए ऊर्जा देता है।",
  "क्लोरोफिल सूर्य के प्रकाश को लेने वाला हरा वर्णक है।",
  "पौधे पानी के साथ हवा की कार्बन डाइऑक्साइड से ग्लूकोज़ बनाते हैं।",
  "प्रकाश संश्लेषण से ग्लूकोज़ बनता है। यह ऊर्जा संचित करने वाली शर्करा है।",
  "प्रकाश संश्लेषण के उपोत्पाद के रूप में ऑक्सीजन निकलती है।",
];
export function adaptSample(lesson: Lesson, options: LessonOptions): Lesson {
  const variant =
    options.level === "Simple"
      ? { english: lesson.english, hindi: lesson.hindi }
      : variants[options.level];
  const adapted = applyOptions({ ...lesson, ...variant }, options);
  if (options.language === "English") return adapted;
  return {
    ...adapted,
    quiz: adapted.quiz.map((q, i) => ({
      ...q,
      options: q.options.map((o, j) =>
        options.language === "Hindi"
          ? (hindiOptions[i]?.[j] ?? o)
          : `${o} · ${hindiOptions[i]?.[j] ?? o}`,
      ),
      explanation:
        options.language === "Hindi"
          ? (hindiExplanations[i] ?? q.explanation)
          : `${q.explanation} ${hindiExplanations[i] ?? ""}`,
    })),
  };
}
