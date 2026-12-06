import type { Lesson } from "./lesson";
export const sampleLesson: Lesson = {
  id: "photosynthesis",
  title: "Understanding Photosynthesis",
  subject: "Biology",
  language: "Bilingual",
  level: "Simple",
  source: "sample",
  createdAt: "2026-12-06T00:00:00.000Z",
  original:
    "Photosynthesis is the biochemical process by which green plants convert light energy into chemical energy. Chlorophyll, a pigment present in chloroplasts, absorbs sunlight to facilitate the synthesis of glucose from carbon dioxide and water. During this process, oxygen is released as a by-product. The glucose produced serves as an energy source for cellular respiration and supports plant growth. Photosynthesis is fundamental to most ecosystems, forming the basis of food chains and helping regulate atmospheric carbon dioxide levels.",
  english:
    "Plants make their own food using sunlight. This process is called photosynthesis.\n\nLeaves contain a green substance called chlorophyll. It captures energy from sunlight. The plant takes in water through its roots and carbon dioxide from the air. It uses light energy to turn these into a sugar called glucose.\n\nGlucose gives the plant energy to grow. As the plant makes its food, it releases oxygen into the air. This oxygen helps humans and animals breathe.",
  hindi:
    "पौधे सूर्य के प्रकाश से अपना भोजन बनाते हैं। इस प्रक्रिया को प्रकाश संश्लेषण कहते हैं।\n\nपत्तियों में क्लोरोफिल नाम का हरा पदार्थ होता है। यह सूर्य के प्रकाश से ऊर्जा लेता है। पौधा जड़ों से पानी और हवा से कार्बन डाइऑक्साइड लेता है। प्रकाश की ऊर्जा से वह इन्हें ग्लूकोज़ नाम की शर्करा में बदलता है।\n\nग्लूकोज़ पौधे को बढ़ने के लिए ऊर्जा देता है। भोजन बनाते समय पौधा हवा में ऑक्सीजन छोड़ता है। यह ऑक्सीजन मनुष्यों और जानवरों को साँस लेने में मदद करती है।",
  concepts: [
    {
      title: "Sunlight is the energy",
      description: "Light provides the energy a plant needs to make food.",
      hindi: "सूर्य का प्रकाश भोजन बनाने के लिए ऊर्जा देता है।",
    },
    {
      title: "Leaves are the food makers",
      description: "Chlorophyll in leaves captures light energy.",
      hindi: "पत्तियों का क्लोरोफिल प्रकाश की ऊर्जा लेता है।",
    },
    {
      title: "Sugar in, oxygen out",
      description: "Plants produce glucose for growth and release oxygen.",
      hindi: "पौधे ग्लूकोज़ बनाते हैं और ऑक्सीजन छोड़ते हैं।",
    },
  ],
  vocabulary: [
    {
      word: "Photosynthesis",
      meaning: "The process plants use to make food using light.",
      hindi: "प्रकाश संश्लेषण — प्रकाश से भोजन बनाने की प्रक्रिया",
    },
    {
      word: "Chlorophyll",
      meaning: "The green pigment that absorbs sunlight.",
      hindi: "क्लोरोफिल — सूर्य का प्रकाश लेने वाला हरा वर्णक",
    },
    {
      word: "Carbon dioxide",
      meaning: "A gas in the air that plants use to make food.",
      hindi: "कार्बन डाइऑक्साइड — भोजन बनाने में उपयोग होने वाली गैस",
    },
    {
      word: "Glucose",
      meaning: "A simple sugar that stores energy for the plant.",
      hindi: "ग्लूकोज़ — ऊर्जा देने वाली सरल शर्करा",
    },
    {
      word: "Chloroplast",
      meaning: "A small structure inside plant cells where photosynthesis happens.",
      hindi: "हरितलवक — पौधों की कोशिका में प्रकाश संश्लेषण का स्थान",
    },
  ],
  examples: [
    {
      title: "Think of a leaf as a tiny kitchen",
      description:
        "Sunlight powers the kitchen. Water and carbon dioxide are the ingredients. Glucose is the food it makes, and oxygen is released along the way. Unlike our kitchens, plants use light rather than heat to make their food.",
      hindi:
        "पत्ती एक छोटी रसोई जैसी है। सूर्य का प्रकाश ऊर्जा देता है। पानी और कार्बन डाइऑक्साइड सामग्री हैं। ग्लूकोज़ भोजन है और ऑक्सीजन बाहर निकलती है।",
    },
  ],
  quiz: [
    {
      question: "What provides the energy for photosynthesis?",
      hindi: "प्रकाश संश्लेषण के लिए ऊर्जा कहाँ से मिलती है?",
      options: ["Soil", "Sunlight", "Oxygen", "Wind"],
      correct: 1,
      explanation: "Sunlight provides the energy that plants use to make glucose.",
    },
    {
      question: "Which substance makes leaves green and absorbs light?",
      hindi: "पत्तियों को हरा कौन बनाता है और प्रकाश कौन लेता है?",
      options: ["Glucose", "Water", "Chlorophyll", "Carbon dioxide"],
      correct: 2,
      explanation: "Chlorophyll is the green pigment that captures sunlight.",
    },
    {
      question: "Which gas do plants take in to make food?",
      hindi: "भोजन बनाने के लिए पौधे कौन सी गैस लेते हैं?",
      options: ["Carbon dioxide", "Oxygen", "Helium", "Hydrogen"],
      correct: 0,
      explanation:
        "Plants use carbon dioxide from the air, together with water, to produce glucose.",
    },
    {
      question: "What food does photosynthesis produce?",
      hindi: "प्रकाश संश्लेषण से कौन सा भोजन बनता है?",
      options: ["Salt", "Protein", "Water", "Glucose"],
      correct: 3,
      explanation: "Photosynthesis produces glucose, a sugar that stores energy.",
    },
    {
      question: "Which gas is released during photosynthesis?",
      hindi: "प्रकाश संश्लेषण के दौरान कौन सी गैस निकलती है?",
      options: ["Nitrogen", "Carbon dioxide", "Oxygen", "Methane"],
      correct: 2,
      explanation: "Oxygen is released as a by-product of photosynthesis.",
    },
  ],
};
