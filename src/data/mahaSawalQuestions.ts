import { Question } from '../types';

export const MAHA_SAWAL_QUESTIONS: Question[] = [
  {
    id: 'maha-1',
    level: 5,
    prize: 25000,
    formattedPrize: '₹25,000',
    isMahaSawal: true,
    question: 'MAHA SAWAL: Which legendary ancient Indian university had a massive library named "Dharmaganja" comprising three buildings: Ratnasagara, Ratnodadhi, and Ratnaranjaka?',
    options: {
      A: 'Takshashila',
      B: 'Nalanda',
      C: 'Vikramashila',
      D: 'Valabhi'
    },
    correctAnswer: 'B',
    category: 'Ancient Indian History',
    explanation: 'The grand library of ancient Nalanda Mahavihara was known as Dharmaganja and held thousands of sacred manuscripts.'
  },
  {
    id: 'maha-2',
    level: 5,
    prize: 25000,
    formattedPrize: '₹25,000',
    isMahaSawal: true,
    question: 'MAHA SAWAL: What was the code name of India’s first successful nuclear bomb test conducted on 18 May 1974 at Pokhran?',
    options: {
      A: 'Operation Shakti',
      B: 'Smiling Buddha',
      C: 'Operation Vijay',
      D: 'Operation Meghdoot'
    },
    correctAnswer: 'B',
    category: 'Modern Indian History',
    explanation: 'The test was officially assigned the code name "Smiling Buddha" (Pokhran-I) by the Indian Ministry of External Affairs.'
  },
  {
    id: 'maha-3',
    level: 5,
    prize: 25000,
    formattedPrize: '₹25,000',
    isMahaSawal: true,
    question: 'MAHA SAWAL: In Indian mythology, which mighty celestial bow of Lord Shiva was strung and snapped by Lord Rama at Sita’s Swayamvara?',
    options: {
      A: 'Gandiva',
      B: 'Pinaka',
      C: 'Sharanga',
      D: 'Vijaya'
    },
    correctAnswer: 'B',
    category: 'Epic Mythology',
    explanation: 'Pinaka (also called Shiva Dhanush) was the divine bow of Lord Shiva broken by Lord Rama during the Swayamvara.'
  }
];
