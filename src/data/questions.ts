import { Question } from '../types';

export const PRIMARY_QUESTIONS: Question[] = [
  {
    id: 'q1',
    level: 1,
    prize: 1000,
    formattedPrize: '₹1,000',
    formattedPrizeHi: '₹१,०००',
    question: 'In the game of Cricket, how many stumps make up a single wicket set?',
    questionHi: 'क्रिकेट के खेल में, एक विकेट सेट में कुल कितने स्टंप्स (विकेट डंडे) होते हैं?',
    options: {
      A: 'Two',
      B: 'Three',
      C: 'Four',
      D: 'Five',
    },
    optionsHi: {
      A: 'दो',
      B: 'तीन',
      C: 'चार',
      D: 'पांच',
    },
    correctAnswer: 'B',
    category: 'Sports',
    categoryHi: 'खेलकूद',
    explanation: 'A cricket wicket consists of three wooden stumps topped with two bails.',
    explanationHi: 'क्रिकेट में एक विकेट तीन लकड़ी के स्टंप्स और दो बेल्स (गिल्लियों) से मिलकर बनता है।'
  },
  {
    id: 'q2',
    level: 2,
    prize: 2000,
    formattedPrize: '₹2,000',
    formattedPrizeHi: '₹२,०००',
    question: 'Which sweet dish is traditionally associated with the festival of Eid?',
    questionHi: 'पारंपरिक रूप से ईद-उल-फ़ित्र के त्यौहार से कौन सा मीठा व्यंजन विशेष रूप से जुड़ा है?',
    options: {
      A: 'Sheer Khurma',
      B: 'Modak',
      C: 'Ghevar',
      D: 'Gujiya',
    },
    optionsHi: {
      A: 'शीर खुरमा',
      B: 'मोदक',
      C: 'घेवर',
      D: 'गुझिया',
    },
    correctAnswer: 'A',
    category: 'Culture & Food',
    categoryHi: 'संस्कृति एवं खानपान',
    explanation: 'Sheer Khurma (vermicelli pudding with milk and dry fruits) is a hallmark dessert of Eid-ul-Fitr.',
    explanationHi: 'शीर खुरमा सेवई, दूध और मेवों से बना पारंपरिक व्यंजन है जो ईद पर खास बनाया जाता है।'
  },
  {
    id: 'q3',
    level: 3,
    prize: 3000,
    formattedPrize: '₹3,000',
    formattedPrizeHi: '₹३,०००',
    question: 'Which organ in the human body is primarily responsible for filtering blood and forming urine?',
    questionHi: 'मानव शरीर का कौन सा अंग रक्त को छानने और मूत्र निर्माण के लिए मुख्य रूप से जिम्मेदार है?',
    options: {
      A: 'Liver',
      B: 'Lungs',
      C: 'Kidney',
      D: 'Pancreas',
    },
    optionsHi: {
      A: 'यकृत (Liver)',
      B: 'फेफड़े (Lungs)',
      C: 'गुर्दा / वृक्क (Kidney)',
      D: 'अग्न्याशय (Pancreas)',
    },
    correctAnswer: 'C',
    category: 'Science',
    categoryHi: 'विज्ञान एवं स्वास्थ्य',
    explanation: 'The kidneys filter waste products and excess fluid from the blood to produce urine.',
    explanationHi: 'गुर्दे (किडनी) रक्त में से हानिकारक अपशिष्ट पदार्थों को छानकर मूत्र बनाते हैं।'
  },
  {
    id: 'q4',
    level: 4,
    prize: 10000,
    formattedPrize: '₹10,000',
    formattedPrizeHi: '₹१०,०००',
    question: 'What is the national heritage animal of India designated by the Government in 2010?',
    questionHi: 'वर्ष 2010 में भारत सरकार द्वारा किस पशु को राष्ट्रीय विरासत पशु घोषित किया गया था?',
    options: {
      A: 'Bengal Tiger',
      B: 'Indian Elephant',
      C: 'Snow Leopard',
      D: 'One-horned Rhinoceros',
    },
    optionsHi: {
      A: 'रॉयल बंगाल टाइगर',
      B: 'भारतीय हाथी (Elephant)',
      C: 'हिम तेंदुआ',
      D: 'एक सींग वाला गैंडा',
    },
    correctAnswer: 'B',
    category: 'Flora & Fauna',
    categoryHi: 'पर्यावरण एवं वन्यजीव',
    explanation: 'The Indian Elephant was declared the National Heritage Animal of India in October 2010.',
    explanationHi: 'अक्टूबर 2010 में भारत सरकार ने एशियाई हाथी को राष्ट्रीय विरासत पशु का दर्जा दिया था।'
  },
  {
    id: 'q5',
    level: 5,
    prize: 25000,
    formattedPrize: '₹25,000',
    formattedPrizeHi: '₹२५,०००',
    question: 'Who composed the national song of India, "Vande Mataram"?',
    questionHi: 'भारत के राष्ट्रीय गीत "वन्दे मातरम्" की रचना किसने की थी?',
    options: {
      A: 'Rabindranath Tagore',
      B: 'Bankim Chandra Chattopadhyay',
      C: 'Sarojini Naidu',
      D: 'Kavi Pradeep',
    },
    optionsHi: {
      A: 'रवींद्रनाथ टैगोर',
      B: 'बंकिम चंद्र चट्टोपाध्याय',
      C: 'सरोजिनी नायडू',
      D: 'कवि प्रदीप',
    },
    correctAnswer: 'B',
    category: 'Indian History',
    categoryHi: 'भारतीय इतिहास',
    explanation: '"Vande Mataram" was penned by Bankim Chandra Chattopadhyay in his 1882 novel Anandamath.',
    explanationHi: 'वन्दे मातरम् की रचना 1882 में बंकिम चंद्र चट्टोपाध्याय द्वारा अपने उपन्यास आनंदमठ में की गई थी।'
  },
  {
    id: 'q6',
    level: 6,
    prize: 50000,
    formattedPrize: '₹50,000',
    formattedPrizeHi: '₹५०,०००',
    question: 'Which planet in our Solar System spins backwards (clockwise) compared to most other planets?',
    questionHi: 'हमारे सौरमंडल का कौन सा ग्रह अन्य अधिकांश ग्रहों के विपरीत दक्षिणावर्त (पूर्व से पश्चिम) घूमता है?',
    options: {
      A: 'Venus',
      B: 'Mars',
      C: 'Jupiter',
      D: 'Mercury',
    },
    optionsHi: {
      A: 'शुक्र (Venus)',
      B: 'मंगल (Mars)',
      C: 'बृहस्पति (Jupiter)',
      D: 'बुध (Mercury)',
    },
    correctAnswer: 'A',
    category: 'Astronomy',
    categoryHi: 'खगोल विज्ञान',
    explanation: 'Venus rotates clockwise on its axis in retrograde rotation, unlike the majority of solar planets.',
    explanationHi: 'शुक्र ग्रह अपनी धुरी पर पूर्व से पश्चिम की ओर विपरीत दिशा (Retrograde) में घूर्णन करता है।'
  },
  {
    id: 'q7',
    level: 7,
    prize: 100000,
    formattedPrize: '₹1,00,00,0',
    formattedPrizeHi: '₹१,००,०००',
    question: 'In the epic Mahabharata, who was the real biological father of Karna?',
    questionHi: 'महाकाव्य महाभारत में दानवीर कर्ण के वास्तविक जैविक पिता कौन थे?',
    options: {
      A: 'Indra',
      B: 'Surya (Sun God)',
      C: 'Agni',
      D: 'Vayu',
    },
    optionsHi: {
      A: 'इंद्र देव',
      B: 'भगवान सूर्य (Sun God)',
      C: 'अग्नि देव',
      D: 'पवन देव',
    },
    correctAnswer: 'B',
    category: 'Mythology',
    categoryHi: 'पौराणिक गाथा',
    explanation: 'Karna was born to Kunti through the invocation of Surya, the Sun God.',
    explanationHi: 'माता कुंती को दुर्वासा ऋषि के वरदान द्वारा सूर्य देव के अनुग्रह से कर्ण की प्राप्ति हुई थी।'
  },
  {
    id: 'q8',
    level: 8,
    prize: 160000,
    formattedPrize: '₹1,60,000',
    formattedPrizeHi: '₹१,६०,०००',
    question: 'Which Indian city is renowned globally as the "Silicon Valley of India"?',
    questionHi: 'भारत का कौन सा शहर विश्व भर में "भारत की सिलिकॉन वैली" के नाम से विख्यात है?',
    options: {
      A: 'Hyderabad',
      B: 'Pune',
      C: 'Bengaluru',
      D: 'Gurugram',
    },
    optionsHi: {
      A: 'हैदराबाद',
      B: 'पुणे',
      C: 'बेंगलुरु',
      D: 'गुरुग्राम',
    },
    correctAnswer: 'C',
    category: 'Geography & Economy',
    categoryHi: 'भूगोल एवं अर्थव्यवस्था',
    explanation: 'Bengaluru earned the moniker "Silicon Valley of India" as the nation’s foremost IT hub.',
    explanationHi: 'देश की अग्रणी सॉफ्टवेयर और आईटी राजधानी होने के कारण बेंगलुरु को सिलिकॉन वैली कहा जाता है।'
  },
  {
    id: 'q9',
    level: 9,
    prize: 320000,
    formattedPrize: '₹3,20,000',
    formattedPrizeHi: '₹३,२०,०००',
    question: 'Which chemical element has the highest thermal conductivity and hardness on Mohs scale?',
    questionHi: 'मोह पैमाने (Mohs Scale) पर 10 की अधिकतम कठोरता और उच्चतम तापीय चालकता किस पदार्थ की है?',
    options: {
      A: 'Graphite',
      B: 'Diamond (Carbon)',
      C: 'Titanium',
      D: 'Tungsten',
    },
    optionsHi: {
      A: 'ग्रेफाइट',
      B: 'हीरा (कार्बन)',
      C: 'टाइटेनियम',
      D: 'टंगस्टन',
    },
    correctAnswer: 'B',
    category: 'Chemistry',
    categoryHi: 'रसायन विज्ञान',
    explanation: 'Diamond, an allotrope of carbon, defines hardness 10 on the Mohs scale and conducts heat exceptionally.',
    explanationHi: 'हीरा कार्बन का एक बहुरूप है जो पृथ्वी पर प्राकृतिक रूप से पाया जाने वाला सबसे कठोर खनिज है।'
  },
  {
    id: 'q10',
    level: 10,
    prize: 500000,
    formattedPrize: '₹5,00,000',
    formattedPrizeHi: '₹५,००,०००',
    question: 'Who was the first female governor of an Indian state after independence in 1947?',
    questionHi: 'वर्ष 1947 में स्वतंत्रता के बाद किसी भारतीय राज्य की पहली महिला राज्यपाल कौन बनी थीं?',
    options: {
      A: 'Sucheta Kripalani',
      B: 'Sarojini Naidu',
      C: 'Vijayalakshmi Pandit',
      D: 'Padmaja Naidu',
    },
    optionsHi: {
      A: 'सुचेता कृपलानी',
      B: 'सरोजिनी नायडू',
      C: 'विजयालक्ष्मी पंडित',
      D: 'पद्मजा नायडू',
    },
    correctAnswer: 'B',
    category: 'Indian Polity',
    categoryHi: 'भारतीय राजव्यवस्था',
    explanation: 'Sarojini Naidu served as the Governor of the United Provinces (now Uttar Pradesh) from 1947 to 1949.',
    explanationHi: 'सरोजिनी नायडू 15 अगस्त 1947 को संयुक्त प्रांत (वर्तमान उत्तर प्रदेश) की राज्यपाल बनी थीं।'
  },
  {
    id: 'q11',
    level: 11,
    prize: 750000,
    formattedPrize: '₹7,50,000',
    formattedPrizeHi: '₹७,५०,०००',
    question: 'Which UNESCO World Heritage site was built by Emperor Ashoka to preserve relics of the Buddha?',
    questionHi: 'भगवान बुद्ध के पवित्र अवशेषों को संजोने के लिए सम्राट अशोक द्वारा कौन सा विश्व धरोहर स्मारक बनवाया गया था?',
    options: {
      A: 'Konark Sun Temple',
      B: 'Ajanta Caves',
      C: 'Great Stupa at Sanchi',
      D: 'Khajuraho Temples',
    },
    optionsHi: {
      A: 'कोणार्क सूर्य मंदिर',
      B: 'अजंता की गुफाएं',
      C: 'सांची का महान स्तूप',
      D: 'खजुराहो के मंदिर',
    },
    correctAnswer: 'C',
    category: 'Art & Heritage',
    categoryHi: 'कला एवं ऐतिहासिक धरोहर',
    explanation: 'The Great Stupa at Sanchi in Madhya Pradesh was originally commissioned by Mauryan emperor Ashoka.',
    explanationHi: 'मध्य प्रदेश में स्थित सांची का महास्तूप ईसा पूर्व तीसरी शताब्दी में सम्राट अशोक द्वारा निर्मित कराया गया था।'
  },
  {
    id: 'q12',
    level: 12,
    prize: 1250000,
    formattedPrize: '₹12,50,000',
    formattedPrizeHi: '₹१२,५०,०००',
    question: 'Which was the first Indian satellite launched into space on 19 April 1975?',
    questionHi: '19 अप्रैल 1975 को अंतरिक्ष में प्रक्षेपित किया गया भारत का पहला उपग्रह कौन सा था?',
    options: {
      A: 'Rohini',
      B: 'Aryabhata',
      C: 'Bhaskara-I',
      D: 'INSAT-1A',
    },
    optionsHi: {
      A: 'रोहिणी',
      B: 'आर्यभट्ट (Aryabhata)',
      C: 'भास्कर-प्रथम',
      D: 'इंसैट-1ए',
    },
    correctAnswer: 'B',
    category: 'Science & Aerospace',
    categoryHi: 'विज्ञान एवं अंतरिक्ष',
    explanation: 'Aryabhata was India’s first satellite, named after the prominent 5th-century astronomer and mathematician.',
    explanationHi: 'भारत के पहले कृत्रिम उपग्रह का नाम महान खगोलविद् एवं गणितज्ञ आर्यभट्ट के सम्मान में रखा गया था।'
  },
  {
    id: 'q13',
    level: 13,
    prize: 2500000,
    formattedPrize: '₹25,00,000',
    formattedPrizeHi: '₹२५,००,०००',
    question: 'Which treaty ended the First Anglo-Sikh War in March 1846?',
    questionHi: 'मार्च 1846 में प्रथम आंग्ल-सिख युद्ध का समापन किस ऐतिहासिक संधि द्वारा हुआ था?',
    options: {
      A: 'Treaty of Amritsar',
      B: 'Treaty of Lahore',
      C: 'Treaty of Rawalpindi',
      D: 'Treaty of Sagauli',
    },
    optionsHi: {
      A: 'अमृतसर की संधि',
      B: 'लाहौर की संधि',
      C: 'रावलपिंडी की संधि',
      D: 'सुगौली की संधि',
    },
    correctAnswer: 'B',
    category: 'History',
    categoryHi: 'भारतीय इतिहास',
    explanation: 'The Treaty of Lahore was signed on March 9, 1846, between the British East India Company and Maharaja Duleep Singh.',
    explanationHi: '9 मार्च 1846 को ब्रिटिश कंपनी और युवा महाराजा दलीप सिंह के बीच लाहौर की संधि संपन्न हुई थी।'
  },
  {
    id: 'q14',
    level: 14,
    prize: 5000000,
    formattedPrize: '₹50,00,000',
    formattedPrizeHi: '₹५०,००,०००',
    question: 'Which Indian mathematician introduced the infinite series for Pi centuries before Gregory and Leibniz?',
    questionHi: 'ग्रेगरी और लीबनिज से सदियों पूर्व किस प्राचीन भारतीय गणितज्ञ ने पाई (π) की अनंत श्रेणी का प्रतिपादन किया था?',
    options: {
      A: 'Madhava of Sangamagrama',
      B: 'Brahmagupta',
      C: 'Varahamihira',
      D: 'Bhaskara II',
    },
    optionsHi: {
      A: 'संगमग्राम के माधव (Madhava)',
      B: 'ब्रह्मगुप्त',
      C: 'वराहमिहिर',
      D: 'भास्कराचार्य द्वितीय',
    },
    correctAnswer: 'A',
    category: 'Mathematics & History',
    categoryHi: 'गणित एवं ऐतिहासिक विज्ञान',
    explanation: 'Madhava of Sangamagrama (14th century Kerala school) developed the infinite series for trigonometric functions and Pi.',
    explanationHi: '14वीं शताब्दी में केरल के संगमग्राम के माधव ने कलन (Calculus) और त्रिकोणमिति की अनंत श्रेणियां खोजी थीं।'
  },
  {
    id: 'q15',
    level: 15,
    prize: 10000000,
    formattedPrize: '₹1,00,00,000',
    formattedPrizeHi: '₹१,००,००,०००',
    question: 'Who was the first recipient of the prestigious Bharat Ratna award when it was instituted in 1954?',
    questionHi: 'वर्ष 1954 में जब देश का सर्वोच्च सम्मान "भारत रत्न" आरंभ हुआ, तो सबसे पहले किसे प्रदान किया गया था?',
    options: {
      A: 'Jawaharlal Nehru',
      B: 'C. Rajagopalachari',
      C: 'Dr. Rajendra Prasad',
      D: 'Sardar Vallabhbhai Patel',
    },
    optionsHi: {
      A: 'जवाहरलाल नेहरू',
      B: 'सी. राजगोपालाचारी',
      C: 'डॉ. राजेंद्र प्रसाद',
      D: 'सरदार वल्लभभाई पटेल',
    },
    correctAnswer: 'B',
    category: 'National Honors',
    categoryHi: 'राष्ट्रीय गौरव एवं सम्मान',
    explanation: 'In 1954, C. Rajagopalachari, Dr. Sarvepalli Radhakrishnan, and C. V. Raman were the inaugural recipients, with C. Rajagopalachari receiving it first.',
    explanationHi: '1954 में स्वतंत्र भारत के अंतिम गवर्नर-जनरल चक्रवर्ती राजगोपालाचारी को सर्वप्रथम भारत रत्न से विभूषित किया गया था।'
  },
  {
    id: 'q16',
    level: 16,
    prize: 70000000,
    formattedPrize: '₹7,00,00,000',
    formattedPrizeHi: '₹७,००,००,०००',
    question: 'Which ancient seaport of the Indus Valley Civilization featured the world’s earliest known tidal dockyard?',
    questionHi: 'सिंधु घाटी सभ्यता के किस प्राचीन स्थल पर विश्व की सबसे प्राचीन ज्ञात ज्वारीय गोदी (Tidal Dockyard) मिली थी?',
    options: {
      A: 'Kalibangan',
      B: 'Dholavira',
      C: 'Lothal',
      D: 'Rakhigarhi',
    },
    optionsHi: {
      A: 'कालीबंगन',
      B: 'धौलावीरा',
      C: 'लोथल (Lothal)',
      D: 'राखीगढ़ी',
    },
    correctAnswer: 'C',
    category: 'Ancient Archaeology',
    categoryHi: 'प्राचीन पुरातत्व एवं सिंधु सभ्यता',
    explanation: 'Lothal in modern Gujarat had a massive, engineered brick basin identified as the world’s earliest tidal dock connecting to the Sabarmati river route.',
    explanationHi: 'गुजरात के लोथल में साबरमती की प्राचीन धारा से जुड़ी पक्की ईंटों की विश्व-प्रसिद्ध प्राचीन गोदी स्थित थी।'
  }
];

export const FLIP_REPLACEMENT_QUESTIONS: Record<number, Question> = {
  1: {
    id: 'flip_q1',
    level: 1,
    prize: 1000,
    formattedPrize: '₹1,000',
    question: 'How many players are on the field for one team in a standard game of Field Hockey?',
    options: {
      A: '9',
      B: '10',
      C: '11',
      D: '12',
    },
    correctAnswer: 'C',
    category: 'Sports',
    explanation: 'A field hockey team has 11 players on the pitch including the goalkeeper.'
  },
  2: {
    id: 'flip_q2',
    level: 2,
    prize: 2000,
    formattedPrize: '₹2,000',
    question: 'Which device is used to measure body temperature accurately?',
    options: {
      A: 'Barometer',
      B: 'Thermometer',
      C: 'Altimeter',
      D: 'Anemometer',
    },
    correctAnswer: 'B',
    category: 'Science',
    explanation: 'Thermometers measure temperature in Celsius, Fahrenheit, or Kelvin.'
  },
  3: {
    id: 'flip_q3',
    level: 3,
    prize: 3000,
    formattedPrize: '₹3,000',
    question: 'In the Ramayana, what was the name of Ravana’s golden city?',
    options: {
      A: 'Ayodhya',
      B: 'Lanka',
      C: 'Kishkindha',
      D: 'Mithila',
    },
    correctAnswer: 'B',
    category: 'Mythology',
    explanation: 'Ravana ruled the island kingdom of golden Lanka.'
  },
  4: {
    id: 'flip_q4',
    level: 4,
    prize: 5000,
    formattedPrize: '₹5,000',
    question: 'Which gas makes up approximately 78% of Earth’s atmosphere by volume?',
    options: {
      A: 'Oxygen',
      B: 'Nitrogen',
      C: 'Carbon Dioxide',
      D: 'Argon',
    },
    correctAnswer: 'B',
    category: 'Science',
    explanation: 'Nitrogen constitutes roughly 78.08% of Earth’s dry atmosphere.'
  },
  5: {
    id: 'flip_q5',
    level: 5,
    prize: 10000,
    formattedPrize: '₹10,000',
    question: 'Which monument was constructed by Mughal Emperor Shah Jahan in memory of his beloved wife Mumtaz Mahal?',
    options: {
      A: 'Qutub Minar',
      B: 'Taj Mahal',
      C: 'Red Fort',
      D: 'Fatehpur Sikri',
    },
    correctAnswer: 'B',
    category: 'History & Architecture',
    explanation: 'The Taj Mahal in Agra was commissioned by Shah Jahan in 1631.'
  },
  6: {
    id: 'flip_q6',
    level: 6,
    prize: 20000,
    formattedPrize: '₹20,000',
    question: 'Which Indian classical dance form originated in the temples of Tamil Nadu?',
    options: {
      A: 'Kathakali',
      B: 'Bharatanatyam',
      C: 'Odissi',
      D: 'Kuchipudi',
    },
    correctAnswer: 'B',
    category: 'Art & Culture',
    explanation: 'Bharatanatyam traces its roots back to ancient Hindu temples of Tamil Nadu.'
  },
  7: {
    id: 'flip_q7',
    level: 7,
    prize: 40000,
    formattedPrize: '₹40,000',
    question: 'Which is the largest freshwater lake in India by surface area?',
    options: {
      A: 'Wular Lake',
      B: 'Dal Lake',
      C: 'Chilika Lake',
      D: 'Loktak Lake',
    },
    correctAnswer: 'A',
    category: 'Geography',
    explanation: 'Wular Lake in Bandipora district of Jammu and Kashmir is India’s largest freshwater lake.'
  },
  8: {
    id: 'flip_q8',
    level: 8,
    prize: 80000,
    formattedPrize: '₹80,000',
    question: 'What is the currency unit of Japan?',
    options: {
      A: 'Won',
      B: 'Yuan',
      C: 'Yen',
      D: 'Ringgit',
    },
    correctAnswer: 'C',
    category: 'World Economy',
    explanation: 'The Japanese Yen (¥) is the official currency of Japan.'
  },
  9: {
    id: 'flip_q9',
    level: 9,
    prize: 160000,
    formattedPrize: '₹1,60,000',
    question: 'Who formulated the famous laws of planetary motion in the early 17th century?',
    options: {
      A: 'Johannes Kepler',
      B: 'Nicolaus Copernicus',
      C: 'Galileo Galilei',
      D: 'Isaac Newton',
    },
    correctAnswer: 'A',
    category: 'Physics & Astronomy',
    explanation: 'Johannes Kepler published his three fundamental laws of planetary motion based on Tycho Brahe’s observations.'
  },
  10: {
    id: 'flip_q10',
    level: 10,
    prize: 320000,
    formattedPrize: '₹3,20,000',
    question: 'Which article of the Indian Constitution provides the Right to Constitutional Remedies, called the "Heart and Soul" of the Constitution by Dr. B.R. Ambedkar?',
    options: {
      A: 'Article 14',
      B: 'Article 21',
      C: 'Article 32',
      D: 'Article 370',
    },
    correctAnswer: 'C',
    category: 'Indian Constitution',
    explanation: 'Article 32 allows citizens to petition the Supreme Court directly for the enforcement of Fundamental Rights.'
  },
  11: {
    id: 'flip_q11',
    level: 11,
    prize: 640000,
    formattedPrize: '₹6,40,000',
    question: 'In which year did the Dandi March (Salt Satyagraha) led by Mahatma Gandhi begin from Sabarmati Ashram?',
    options: {
      A: '1920',
      B: '1930',
      C: '1942',
      D: '1919',
    },
    correctAnswer: 'B',
    category: 'Modern History',
    explanation: 'Mahatma Gandhi embarked on the historic Dandi March on 12 March 1930, reaching Dandi on 6 April 1930.'
  },
  12: {
    id: 'flip_q12',
    level: 12,
    prize: 1250000,
    formattedPrize: '₹12,50,000',
    question: 'Which is the deepest oceanic trench on Earth located in the western Pacific Ocean?',
    options: {
      A: 'Java Trench',
      B: 'Mariana Trench',
      C: 'Puerto Rico Trench',
      D: 'Sunda Trench',
    },
    correctAnswer: 'B',
    category: 'Geography',
    explanation: 'The Mariana Trench features the Challenger Deep, reaching an approximate depth of nearly 11,000 meters.'
  },
  13: {
    id: 'flip_q13',
    level: 13,
    prize: 2500000,
    formattedPrize: '₹25,00,000',
    question: 'Which renowned scientist discovered penicillin in 1928, ushering in the era of modern antibiotics?',
    options: {
      A: 'Alexander Fleming',
      B: 'Louis Pasteur',
      C: 'Robert Koch',
      D: 'Edward Jenner',
    },
    correctAnswer: 'A',
    category: 'Medicine',
    explanation: 'Sir Alexander Fleming observed that Penicillium notatum mould prevented the growth of staphylococci.'
  },
  14: {
    id: 'flip_q14',
    level: 14,
    prize: 5000000,
    formattedPrize: '₹50,00,000',
    question: 'Which Indian space mission made India the first nation to reach Martian orbit on its very first maiden attempt?',
    options: {
      A: 'Chandrayaan-1',
      B: 'Mangalyaan (MOM)',
      C: 'Aditya-L1',
      D: 'Gaganyaan',
    },
    correctAnswer: 'B',
    category: 'Space Exploration',
    explanation: 'ISRO’s Mars Orbiter Mission (Mangalyaan) entered Martian orbit on 24 September 2014 on its maiden attempt.'
  },
  15: {
    id: 'flip_q15',
    level: 15,
    prize: 10000000,
    formattedPrize: '₹1,00,00,000',
    question: 'Which Sanskrit play written by Kalidasa revolves around the lost ring and love of King Dushyanta?',
    options: {
      A: 'Abhijnanasakuntalam',
      B: 'Malavikagnimitram',
      C: 'Mrichhakatika',
      D: 'Mudrarakshasa',
    },
    correctAnswer: 'A',
    category: 'Classical Literature',
    explanation: 'Abhijnanasakuntalam is widely regarded as Kalidasa’s masterpiece dramatizing the story of Sakuntala and Dushyanta.'
  },
  16: {
    id: 'flip_q16',
    level: 16,
    prize: 70000000,
    formattedPrize: '₹7,00,00,000',
    question: 'Which ancient Indian astronomical treatise by Aryabhata contains the earliest recorded mathematical calculation of the Earth’s circumference with remarkable precision?',
    options: {
      A: 'Siddhanta Shiromani',
      B: 'Aryabhatiya',
      C: 'Brahmasphutasiddhanta',
      D: 'Surya Siddhanta',
    },
    correctAnswer: 'B',
    category: 'Ancient Science',
    explanation: 'In the Aryabhatiya (499 CE), Aryabhata calculated Earth’s circumference as 39,968 km (extraordinarily close to modern 40,075 km).'
  }
};

export const QUESTION_POOL_BY_LEVEL: Record<number, Question[]> = {
  1: [
    PRIMARY_QUESTIONS[0],
    {
      id: 'q1_b',
      level: 1,
      prize: 1000,
      formattedPrize: '₹1,000',
      question: 'How many colors are there in a standard rainbow (VIBGYOR)?',
      options: { A: '5', B: '6', C: '7', D: '8' },
      correctAnswer: 'C',
      category: 'General Science',
      explanation: 'A rainbow displays seven distinct spectral colors: Violet, Indigo, Blue, Green, Yellow, Orange, and Red.'
    },
    {
      id: 'q1_c',
      level: 1,
      prize: 1000,
      formattedPrize: '₹1,000',
      question: 'Which of the following is the National Bird of India?',
      options: { A: 'Indian Peafowl (Peacock)', B: 'House Sparrow', C: 'Great Indian Bustard', D: 'Parrot' },
      correctAnswer: 'A',
      category: 'Flora & Fauna',
      explanation: 'The Indian Peacock (Pavo cristatus) was declared the National Bird of India in 1963.'
    }
  ],
  2: [
    PRIMARY_QUESTIONS[1],
    {
      id: 'q2_b',
      level: 2,
      prize: 2000,
      formattedPrize: '₹2,000',
      question: 'In which Indian coastal city is the historic monument "Gateway of India" located?',
      options: { A: 'Kolkata', B: 'Chennai', C: 'Mumbai', D: 'Kochi' },
      correctAnswer: 'C',
      category: 'Geography & Monuments',
      explanation: 'The Gateway of India is an iconic 20th-century arch monument located on the waterfront in Mumbai, Maharashtra.'
    },
    {
      id: 'q2_c',
      level: 2,
      prize: 2000,
      formattedPrize: '₹2,000',
      question: 'How many total squares are on a standard 8x8 Chess board?',
      options: { A: '54', B: '64', C: '72', D: '80' },
      correctAnswer: 'B',
      category: 'Sports & Games',
      explanation: 'A chessboard has an 8x8 grid of 64 alternating light and dark squares.'
    }
  ],
  3: [
    PRIMARY_QUESTIONS[2],
    {
      id: 'q3_b',
      level: 3,
      prize: 3000,
      formattedPrize: '₹3,000',
      question: 'Who is recognized as the "Father of the Indian Constitution"?',
      options: { A: 'Mahatma Gandhi', B: 'Dr. B.R. Ambedkar', C: 'Jawaharlal Nehru', D: 'Sardar Patel' },
      correctAnswer: 'B',
      category: 'Indian Polity',
      explanation: 'Dr. Bhimrao Ramji Ambedkar served as the Chairman of the Drafting Committee of the Constitution of India.'
    },
    {
      id: 'q3_c',
      level: 3,
      prize: 3000,
      formattedPrize: '₹3,000',
      question: 'Where is the headquarters of the Indian Space Research Organisation (ISRO) located?',
      options: { A: 'New Delhi', B: 'Hyderabad', C: 'Bengaluru', D: 'Thiruvananthapuram' },
      correctAnswer: 'C',
      category: 'Science & Tech',
      explanation: 'ISRO headquarters (Antariksh Bhavan) is located in Bengaluru, Karnataka.'
    }
  ],
  4: [
    PRIMARY_QUESTIONS[3],
    {
      id: 'q4_b',
      level: 4,
      prize: 10000,
      formattedPrize: '₹10,000',
      question: 'Who was the first Indian citizen to travel into outer space aboard Soyuz T-11 in 1984?',
      options: { A: 'Rakesh Sharma', B: 'Kalpana Chawla', C: 'Sunita Williams', D: 'Ravish Malhotra' },
      correctAnswer: 'A',
      category: 'Space Exploration',
      explanation: 'Wing Commander Rakesh Sharma became the first Indian in space on 3 April 1984.'
    },
    {
      id: 'q4_c',
      level: 4,
      prize: 10000,
      formattedPrize: '₹10,000',
      question: 'Which is the longest national highway in India connecting Srinagar to Kanyakumari?',
      options: { A: 'NH 44', B: 'NH 19', C: 'NH 48', D: 'NH 27' },
      correctAnswer: 'A',
      category: 'Geography',
      explanation: 'National Highway 44 (NH 44) is India’s longest major North–South highway spanning over 3,745 km.'
    }
  ],
  5: [
    PRIMARY_QUESTIONS[4],
    {
      id: 'q5_b',
      level: 5,
      prize: 25000,
      formattedPrize: '₹25,000',
      question: 'How many spokes are there in the Ashoka Chakra featured on the National Flag of India?',
      options: { A: '18', B: '20', C: '24', D: '28' },
      correctAnswer: 'C',
      category: 'National Symbols',
      explanation: 'The Ashoka Chakra in the center of the Indian Tricolor depicts 24 spokes representing 24 hours of dharma and righteousness.'
    },
    {
      id: 'q5_c',
      level: 5,
      prize: 25000,
      formattedPrize: '₹25,000',
      question: 'Who was the first Asian to win the Nobel Prize, awarded in Literature in 1913?',
      options: { A: 'Rabindranath Tagore', B: 'C.V. Raman', C: 'Mother Teresa', D: 'Amartya Sen' },
      correctAnswer: 'A',
      category: 'Literature & Honours',
      explanation: 'Rabindranath Tagore was awarded the Nobel Prize in Literature in 1913 for his poetry collection Gitanjali.'
    }
  ],
  6: [
    PRIMARY_QUESTIONS[5],
    {
      id: 'q6_b',
      level: 6,
      prize: 50000,
      formattedPrize: '₹50,000',
      question: 'In which year did Mahatma Gandhi lead the historic Salt March (Dandi Satyagraha)?',
      options: { A: '1920', B: '1930', C: '1942', D: '1919' },
      correctAnswer: 'B',
      category: 'Freedom Struggle',
      explanation: 'Mahatma Gandhi launched the 24-day Salt March from Sabarmati Ashram to Dandi from 12 March to 6 April 1930.'
    },
    {
      id: 'q6_c',
      level: 6,
      prize: 50000,
      formattedPrize: '₹50,000',
      question: 'Which Mughal Emperor commissioned the construction of the Red Fort in Delhi in 1638?',
      options: { A: 'Akbar', B: 'Jahangir', C: 'Shah Jahan', D: 'Babur' },
      correctAnswer: 'C',
      category: 'Indian Architecture',
      explanation: 'Emperor Shah Jahan commissioned the Red Fort (Lal Qila) when he decided to shift his capital from Agra to Delhi.'
    }
  ],
  7: [
    PRIMARY_QUESTIONS[6],
    {
      id: 'q7_b',
      level: 7,
      prize: 160000,
      formattedPrize: '₹1,60,000',
      question: 'Which Indian city is globally recognized as the "Silicon Valley of India"?',
      options: { A: 'Hyderabad', B: 'Bengaluru', C: 'Pune', D: 'Gurugram' },
      correctAnswer: 'B',
      category: 'Economy & Tech',
      explanation: 'Bengaluru earned the moniker "Silicon Valley of India" due to its role as the premier nation-wide IT hub.'
    },
    {
      id: 'q7_c',
      level: 7,
      prize: 160000,
      formattedPrize: '₹1,60,000',
      question: 'Which book was written by Jawaharlal Nehru during his imprisonment at Ahmednagar Fort (1942–1945)?',
      options: { A: 'The Discovery of India', B: 'Glimpses of World History', C: 'My Experiments with Truth', D: 'An Autobiography' },
      correctAnswer: 'A',
      category: 'Indian Literature',
      explanation: 'Nehru penned "The Discovery of India" between 1942 and 1945 while detained at the Ahmednagar Fort prison.'
    }
  ],
  8: [
    PRIMARY_QUESTIONS[7],
    {
      id: 'q8_b',
      level: 8,
      prize: 320000,
      formattedPrize: '₹3,20,000',
      question: 'In which state is the Kaziranga National Park, renowned for the great one-horned rhinoceros, situated?',
      options: { A: 'West Bengal', B: 'Assam', C: 'Odisha', D: 'Meghalaya' },
      correctAnswer: 'B',
      category: 'Wildlife',
      explanation: 'Kaziranga National Park is a UNESCO World Heritage site situated in the Golaghat and Nagaon districts of Assam.'
    },
    {
      id: 'q8_c',
      level: 8,
      prize: 320000,
      formattedPrize: '₹3,20,000',
      question: 'In which year was "Project Tiger" launched in India to protect the Royal Bengal Tiger?',
      options: { A: '1973', B: '1981', C: '1965', D: '1992' },
      correctAnswer: 'A',
      category: 'Conservation',
      explanation: 'Project Tiger was launched on 1 April 1973 by the Government of India during Prime Minister Indira Gandhi’s tenure.'
    }
  ],
  9: [
    PRIMARY_QUESTIONS[8],
    {
      id: 'q9_b',
      level: 9,
      prize: 640000,
      formattedPrize: '₹6,40,000',
      question: 'Which Harappan (Indus Valley) civilization port city located in Gujarat contains the world’s earliest known tidal dockyard?',
      options: { A: 'Dholavira', B: 'Lothal', C: 'Kalibangan', D: 'Rakhigarhi' },
      correctAnswer: 'B',
      category: 'Ancient History',
      explanation: 'Lothal in the Bhal region of modern Gujarat featured a massive tidal dock connecting to the ancient Sabarmati river trade route.'
    },
    {
      id: 'q9_c',
      level: 9,
      prize: 640000,
      formattedPrize: '₹6,40,000',
      question: 'The supersonic cruise missile "BrahMos" is named after which two rivers of India and Russia?',
      options: { A: 'Brahmaputra and Moskva', B: 'Brahmani and Moscow', C: 'Barak and Moskva', D: 'Beas and Mezen' },
      correctAnswer: 'A',
      category: 'Defense & Science',
      explanation: 'BrahMos is a joint venture portmanteau formed from the Brahmaputra River of India and the Moskva River of Russia.'
    }
  ],
  10: [
    PRIMARY_QUESTIONS[9],
    {
      id: 'q10_b',
      level: 10,
      prize: 1250000,
      formattedPrize: '₹12,50,000',
      isMahaSawal: true,
      question: 'Who was the Nawab of Bengal defeated by Robert Clive in the watershed Battle of Plassey in 1757?',
      options: { A: 'Mir Jafar', B: 'Siraj-ud-Daulah', C: 'Mir Qasim', D: 'Alivardi Khan' },
      correctAnswer: 'B',
      category: 'Colonial History',
      explanation: 'Siraj-ud-Daulah, the last independent Nawab of Bengal, was defeated by the British East India Company at Plassey on 23 June 1757.'
    },
    {
      id: 'q10_c',
      level: 10,
      prize: 1250000,
      formattedPrize: '₹12,50,000',
      isMahaSawal: true,
      question: 'Who was the first officer of the Indian Army to be conferred the prestigious rank of Field Marshal?',
      options: { A: 'K.M. Cariappa', B: 'Sam Manekshaw', C: 'Arjan Singh', D: 'K.S. Thimayya' },
      correctAnswer: 'B',
      category: 'Indian Military',
      explanation: 'Sam Hormusji Framji Jamshedji Manekshaw was promoted to the five-star rank of Field Marshal in January 1973.'
    }
  ],
  11: [
    PRIMARY_QUESTIONS[10],
    {
      id: 'q11_b',
      level: 11,
      prize: 2500000,
      formattedPrize: '₹25,00,000',
      question: 'Which constitutional amendment act added Fundamental Duties to Part IVA of the Indian Constitution in 1976?',
      options: { A: '42nd Amendment', B: '44th Amendment', C: '73rd Amendment', D: '86th Amendment' },
      correctAnswer: 'A',
      category: 'Indian Polity',
      explanation: 'The 42nd Amendment Act (1976) introduced Article 51A (Fundamental Duties) upon the recommendation of the Swaran Singh Committee.'
    },
    {
      id: 'q11_c',
      level: 11,
      prize: 2500000,
      formattedPrize: '₹25,00,000',
      question: 'Who is revered as the father of India’s Green Revolution in agriculture?',
      options: { A: 'Dr. M.S. Swaminathan', B: 'Dr. Verghese Kurien', C: 'Dr. Homi Bhabha', D: 'C. Subramaniam' },
      correctAnswer: 'A',
      category: 'Agriculture & Science',
      explanation: 'Mankombu Sambasivan (M.S.) Swaminathan spearheaded the introduction of high-yielding wheat varieties in India.'
    }
  ],
  12: [
    PRIMARY_QUESTIONS[11],
    {
      id: 'q12_b',
      level: 12,
      prize: 5000000,
      formattedPrize: '₹50,00,000',
      question: 'Which is the oldest High Court established in India, inaugurated on 1 July 1862?',
      options: { A: 'Bombay High Court', B: 'Calcutta High Court', C: 'Madras High Court', D: 'Allahabad High Court' },
      correctAnswer: 'B',
      category: 'Judiciary',
      explanation: 'The Calcutta High Court, established under the High Courts Act of 1861, is the oldest high court in the country.'
    },
    {
      id: 'q12_c',
      level: 12,
      prize: 5000000,
      formattedPrize: '₹50,00,000',
      question: 'What was the name of India’s first permanent research base station erected in Antarctica in 1983?',
      options: { A: 'Dakshin Gangotri', B: 'Maitri', C: 'Bharati', D: 'Himadri' },
      correctAnswer: 'A',
      category: 'Polar Science',
      explanation: 'Dakshin Gangotri was established during the third Indian expedition to Antarctica in 1983–84.'
    }
  ],
  13: [
    PRIMARY_QUESTIONS[12],
    {
      id: 'q13_b',
      level: 13,
      prize: 10000000,
      formattedPrize: '₹1,00,00,000',
      question: 'Who served as the very first Chief Election Commissioner of independent India from 1950 to 1958?',
      options: { A: 'Sukumar Sen', B: 'K.V.K. Sundaram', C: 'T.N. Seshan', D: 'S.P. Sen Verma' },
      correctAnswer: 'A',
      category: 'Indian Governance',
      explanation: 'Sukumar Sen (ICS) oversaw India’s momentous first general elections in 1951–52 and 1957.'
    },
    {
      id: 'q13_c',
      level: 13,
      prize: 10000000,
      formattedPrize: '₹1,00,00,000',
      question: 'The famous "Dancing Girl" figurine unearthed from Mohenjo-daro was sculpted using which metallurgical technique?',
      options: { A: 'Lost-wax casting (Cire perdue)', B: 'Cold hammering', C: 'Stone carving', D: 'Sand casting' },
      correctAnswer: 'A',
      category: 'Ancient Metallurgy',
      explanation: 'The circa 2500 BCE bronze statuette was created using the advanced lost-wax casting technique.'
    }
  ],
  14: [
    PRIMARY_QUESTIONS[13],
    {
      id: 'q14_b',
      level: 14,
      prize: 30000000,
      formattedPrize: '₹3,00,00,000',
      question: 'In which ancient writing script are the majority of Emperor Ashoka’s major rock edicts inscribed in India?',
      options: { A: 'Brahmi', B: 'Kharosthi', C: 'Aramaic', D: 'Sharada' },
      correctAnswer: 'A',
      category: 'Epigraphy',
      explanation: 'Most of Ashoka’s rock and pillar edicts across India were written in Prakrit language using the Brahmi script.'
    },
    {
      id: 'q14_c',
      level: 14,
      prize: 30000000,
      formattedPrize: '₹3,00,00,000',
      question: 'Which national park in Madhya Pradesh was chosen in 2022 for the historic reintroduction of African cheetahs to India?',
      options: { A: 'Kuno National Park', B: 'Kanha National Park', C: 'Bandhavgarh National Park', D: 'Pench National Park' },
      correctAnswer: 'A',
      category: 'Ecology & Wildlife',
      explanation: 'Kuno National Park in Sheopur, MP, welcomed eight Namibian cheetahs under Project Cheetah in September 2022.'
    }
  ],
  15: [
    PRIMARY_QUESTIONS[14],
    {
      id: 'q15_b',
      level: 15,
      prize: 50000000,
      formattedPrize: '₹5,00,00,000',
      question: 'Who was the only Indian to serve as the Governor-General of independent India (1948–1950)?',
      options: { A: 'C. Rajagopalachari', B: 'Dr. Rajendra Prasad', C: 'Lord Mountbatten', D: 'Maulana Abul Kalam Azad' },
      correctAnswer: 'A',
      category: 'Modern History',
      explanation: 'Chakravarti Rajagopalachari (Rajaji) succeeded Lord Mountbatten in June 1948 as India’s sole Indian Governor-General.'
    },
    {
      id: 'q15_c',
      level: 15,
      prize: 50000000,
      formattedPrize: '₹5,00,00,000',
      question: 'Which Vedic Sage is traditionally credited with the composition of the sacred Gayatri Mantra in the Rigveda (Mandala 3)?',
      options: { A: 'Vishwamitra', B: 'Vashistha', C: 'Agastya', D: 'Bharadwaja' },
      correctAnswer: 'A',
      category: 'Vedic Literature',
      explanation: 'The Gayatri Mantra (Rigveda 3.62.10) addressed to Savitr was revealed by the revered sage Vishwamitra.'
    }
  ],
  16: [
    PRIMARY_QUESTIONS[15],
    {
      id: 'q16_b',
      level: 16,
      prize: 70000000,
      formattedPrize: '₹7,00,00,000',
      question: 'What was the name of the very first printed newspaper published in India, founded by James Augustus Hicky in 1780?',
      options: { A: 'Hicky’s Bengal Gazette', B: 'The Indian Gazette', C: 'The Calcutta Chronicle', D: 'Bombay Herald' },
      correctAnswer: 'A',
      category: 'Print Media & History',
      explanation: 'Hicky’s Bengal Gazette (or the Original Calcutta General Advertiser) was published in Kolkata on 29 January 1780.'
    },
    {
      id: 'q16_c',
      level: 16,
      prize: 70000000,
      formattedPrize: '₹7,00,00,000',
      question: 'Which mighty Chola emperor launched an audacious overseas naval expedition across the Bay of Bengal in 1025 CE conquering Sri Vijaya in Sumatra and Malaya?',
      options: { A: 'Rajendra Chola I', B: 'Rajaraja Chola I', C: 'Kulothunga Chola I', D: 'Parantaka I' },
      correctAnswer: 'A',
      category: 'Imperial Indian Dynasties',
      explanation: 'Rajendra Chola I commanded the famous naval raid on the maritime kingdom of Srivijaya (modern Indonesia and Malaysia) in 1025 CE.'
    }
  ]
};

export function generateQuestionLadder(useFixedSequence: boolean = true): Question[] {
  if (useFixedSequence) {
    // Return fixed, progressive sequence (Level 1 to 16) with increasing difficulty
    return [...PRIMARY_QUESTIONS];
  }
  const ladder: Question[] = [];
  for (let level = 1; level <= 16; level++) {
    const pool = QUESTION_POOL_BY_LEVEL[level];
    if (pool && pool.length > 0) {
      const randomIndex = Math.floor(Math.random() * pool.length);
      ladder.push(pool[randomIndex]);
    } else {
      ladder.push(PRIMARY_QUESTIONS[level - 1]);
    }
  }
  return ladder;
}
