import { BuzzerQuestion } from '../types';

export const BUZZER_QUESTIONS: BuzzerQuestion[] = [
  {
    id: 'fff-1',
    question: 'Arrange these historic events in India in chronological order, from earliest to latest:',
    questionHi: 'भारत की इन ऐतिहासिक घटनाओं को कालक्रमानुसार सबसे पहले से सबसे बाद के क्रम में व्यवस्थित कीजिए:',
    category: 'Indian History',
    categoryHi: 'भारतीय इतिहास',
    items: [
      { id: 'A', text: 'First Passenger Train Run in India (Mumbai to Thane)', textHi: 'भारत में प्रथम यात्री रेलगाड़ी (मुंबई से ठाणे)' },
      { id: 'B', text: 'First War of Indian Independence (1857 Revolt)', textHi: 'भारतीय स्वतंत्रता का प्रथम संग्राम (1857 की क्रांति)' },
      { id: 'C', text: 'Quit India Movement launched', textHi: 'भारत छोड़ो आंदोलन की शुरुआत' },
      { id: 'D', text: 'Constitution of India came into effect', textHi: 'भारतीय संविधान का लागू होना' }
    ],
    correctSequence: ['A', 'B', 'C', 'D'],
    explanation: 'First Train (1853) -> 1857 Revolt (1857) -> Quit India Movement (1942) -> Constitution (1950).',
    explanationHi: 'प्रथम रेलगाड़ी (1853) -> 1857 क्रांति -> भारत छोड़ो (1942) -> संविधान (1950)।'
  },
  {
    id: 'fff-2',
    question: 'Starting with the lowest, arrange these currency notes in ascending order of their face value:',
    questionHi: 'सबसे छोटे मूल्य से शुरू करते हुए, इन भारतीय मुद्रा नोटों को उनके अंकित मूल्य के आरोही क्रम में लगाइए:',
    category: 'General Awareness',
    categoryHi: 'सामान्य ज्ञान',
    items: [
      { id: 'A', text: 'Fifty Rupees (₹50)', textHi: 'पचास रुपये (₹50)' },
      { id: 'B', text: 'Twenty Rupees (₹20)', textHi: 'बीस रुपये (₹20)' },
      { id: 'C', text: 'Two Hundred Rupees (₹200)', textHi: 'दो सौ रुपये (₹200)' },
      { id: 'D', text: 'One Hundred Rupees (₹100)', textHi: 'एक सौ रुपये (₹100)' }
    ],
    correctSequence: ['B', 'A', 'D', 'C'],
    explanation: '₹20 -> ₹50 -> ₹100 -> ₹200.',
    explanationHi: '₹20 -> ₹50 -> ₹100 -> ₹200.'
  },
  {
    id: 'fff-3',
    question: 'Arrange these planets in order of their distance from the Sun, starting from the nearest:',
    questionHi: 'सूर्य से दूरी के क्रम में, सबसे निकट से शुरू करते हुए इन ग्रहों को सही क्रम में लगाइए:',
    category: 'Astronomy',
    categoryHi: 'खगोल विज्ञान',
    items: [
      { id: 'A', text: 'Mars', textHi: 'मंगल (Mars)' },
      { id: 'B', text: 'Earth', textHi: 'पृथ्वी (Earth)' },
      { id: 'C', text: 'Mercury', textHi: 'बुध (Mercury)' },
      { id: 'D', text: 'Venus', textHi: 'शुक्र (Venus)' }
    ],
    correctSequence: ['C', 'D', 'B', 'A'],
    explanation: 'Mercury -> Venus -> Earth -> Mars.',
    explanationHi: 'बुध -> शुक्र -> पृथ्वी -> मंगल।'
  },
  {
    id: 'fff-4',
    question: 'Arrange these Hindi films starring Amitabh Bachchan in order of their release, from earliest to latest:',
    questionHi: 'अमिताभ बच्चन द्वारा अभिनीत इन हिंदी फिल्मों को उनके प्रदर्शन (रिलीज) के सही कालक्रम में लगाइए:',
    category: 'Cinema',
    categoryHi: 'भारतीय सिनेमा',
    items: [
      { id: 'A', text: 'Zanjeer', textHi: 'ज़ंजीर (Zanjeer)' },
      { id: 'B', text: 'Sholay', textHi: 'शोले (Sholay)' },
      { id: 'C', text: 'Agneepath', textHi: 'अग्निपथ (Agneepath)' },
      { id: 'D', text: 'Piku', textHi: 'पीकू (Piku)' }
    ],
    correctSequence: ['A', 'B', 'C', 'D'],
    explanation: 'Zanjeer (1973) -> Sholay (1975) -> Agneepath (1990) -> Piku (2015).',
    explanationHi: 'ज़ंजीर (1973) -> शोले (1975) -> अग्निपथ (1990) -> पीकू (2015)।'
  },
  {
    id: 'fff-5',
    question: 'Arrange these Indian cities geographically from North to South:',
    questionHi: 'भारत के इन शहरों को भौगोलिक रूप से उत्तर से दक्षिण की दिशा में क्रमबद्ध कीजिए:',
    category: 'Geography',
    categoryHi: 'भारतीय भूगोल',
    items: [
      { id: 'A', text: 'Srinagar', textHi: 'श्रीनगर' },
      { id: 'B', text: 'New Delhi', textHi: 'नई दिल्ली' },
      { id: 'C', text: 'Bhopal', textHi: 'भोपाल' },
      { id: 'D', text: 'Bengaluru', textHi: 'बेंगलुरु' }
    ],
    correctSequence: ['A', 'B', 'C', 'D'],
    explanation: 'Srinagar (J&K) -> New Delhi -> Bhopal (MP) -> Bengaluru (Karnataka).',
    explanationHi: 'श्रीनगर (जम्मू-कश्मीर) -> नई दिल्ली -> भोपाल -> बेंगलुरु।'
  },
  {
    id: 'fff-6',
    question: 'Arrange these Mughal Emperors in chronological order of their reign in India:',
    category: 'Indian History',
    items: [
      { id: 'A', text: 'Babur' },
      { id: 'B', text: 'Akbar' },
      { id: 'C', text: 'Shah Jahan' },
      { id: 'D', text: 'Aurangzeb' }
    ],
    correctSequence: ['A', 'B', 'C', 'D'],
    explanation: 'Babur (1526) -> Akbar (1556) -> Shah Jahan (1628) -> Aurangzeb (1658).'
  },
  {
    id: 'fff-7',
    question: 'Arrange these Indian national days in chronological calendar order starting from January:',
    category: 'National Days',
    items: [
      { id: 'A', text: 'Republic Day' },
      { id: 'B', text: 'Independence Day' },
      { id: 'C', text: 'Teachers Day (Dr. Radhakrishnan)' },
      { id: 'D', text: 'Gandhi Jayanti' }
    ],
    correctSequence: ['A', 'B', 'C', 'D'],
    explanation: 'Republic Day (26 Jan) -> Independence Day (15 Aug) -> Teachers Day (5 Sep) -> Gandhi Jayanti (2 Oct).'
  },
  {
    id: 'fff-8',
    question: 'Arrange these rivers of India in order of their total length, starting from the longest to shortest:',
    category: 'Geography',
    items: [
      { id: 'A', text: 'Ganga' },
      { id: 'B', text: 'Godavari' },
      { id: 'C', text: 'Krishna' },
      { id: 'D', text: 'Yamuna' }
    ],
    correctSequence: ['A', 'B', 'C', 'D'],
    explanation: 'Ganga (~2,525 km) -> Godavari (~1,465 km) -> Krishna (~1,400 km) -> Yamuna (~1,376 km).'
  },
  {
    id: 'fff-9',
    question: 'Starting from the lowest, arrange these military ranks of the Indian Army in ascending order:',
    category: 'Defense',
    items: [
      { id: 'A', text: 'Lieutenant' },
      { id: 'B', text: 'Captain' },
      { id: 'C', text: 'Major' },
      { id: 'D', text: 'Colonel' }
    ],
    correctSequence: ['A', 'B', 'C', 'D'],
    explanation: 'Lieutenant -> Captain -> Major -> Colonel.'
  },
  {
    id: 'fff-10',
    question: 'Arrange these cricketers in order of when they led India to an ICC World Cup Trophy:',
    category: 'Sports',
    items: [
      { id: 'A', text: 'Kapil Dev (ODI World Cup)' },
      { id: 'B', text: 'MS Dhoni (T20 World Cup)' },
      { id: 'C', text: 'MS Dhoni (ODI World Cup)' },
      { id: 'D', text: 'Rohit Sharma (T20 World Cup)' }
    ],
    correctSequence: ['A', 'B', 'C', 'D'],
    explanation: 'Kapil Dev (1983) -> Dhoni (2007 T20) -> Dhoni (2011 ODI) -> Rohit Sharma (2024 T20).'
  }
];

export function getRandomBuzzerQuestion(): BuzzerQuestion {
  const randomIndex = Math.floor(Math.random() * BUZZER_QUESTIONS.length);
  return BUZZER_QUESTIONS[randomIndex];
}
