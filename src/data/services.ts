import type { ServiceItem } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'orton-gillingham',
    title: 'Orton-Gillingham Tutoring',
    shortDesc: 'Targeted, multisensory reading, writing, math & ESL interventions.',
    fullDesc:
      'Intensive, individualized instruction using the structured, sequential Orton-Gillingham approach. Lessons engage visual, auditory, kinesthetic, and tactile pathways simultaneously to build lasting neural connections.',
    iconName: 'Sparkles',
    accentColor: 'sage',
    highlights: [
      'Targeted reading interventions',
      'Writing and spelling support',
      'Math intervention',
      'ESL (English as a Second Language) support',
      'Individualized teaching plans',
      'Short, engaging learning activities',
      'Multisensory instruction',
    ],
    whoItHelps: [
      'Students with dyslexia or reading difficulties',
      'Learners with ADHD or processing challenges',
      'Students needing structured, confidence-building support',
    ],
    approach:
      'Every session is diagnostic and prescriptive—tailored to your child’s pace, strengths, and immediate learning needs.',
  },
  {
    id: 'reading-support',
    title: 'Reading Support',
    shortDesc: 'Fluency, comprehension, phonological awareness, decoding & sight words.',
    fullDesc:
      'Explicit, systematic reading instruction designed to help children unlock the structure of language, read with greater ease, and truly understand what they read.',
    iconName: 'BookOpen',
    accentColor: 'peach',
    highlights: [
      'Reading fluency',
      'Reading comprehension',
      'Phonological awareness',
      'Decoding strategies',
      'Sight words mastery',
      'Word attack skills',
    ],
    whoItHelps: [
      'Emerging readers building foundational phonics',
      'Students who guess at words or struggle with fluency',
      'Learners working to strengthen comprehension',
    ],
    approach:
      'We break reading down into manageable, logical steps so children experience early wins and growing confidence.',
  },
  {
    id: 'writing-support',
    title: 'Writing Support',
    shortDesc: 'Spelling, written expression, penmanship, letter formation & encoding.',
    fullDesc:
      'Supportive, structured writing instruction that helps students organize their thoughts, master spelling patterns, and develop legible, comfortable handwriting.',
    iconName: 'PenTool',
    accentColor: 'yellow',
    highlights: [
      'Spelling & encoding rules',
      'Written expression & sentence structure',
      'Penmanship & legibility',
      'Letter formation',
      'Paragraph organization',
    ],
    whoItHelps: [
      'Students with dysgraphia or writing anxiety',
      'Children who struggle to get ideas onto paper',
      'Learners needing explicit spelling & mechanics support',
    ],
    approach:
      'Using tactile and visual cues alongside structured graphic organizers, writing becomes less overwhelming and more rewarding.',
  },
  {
    id: 'math-support',
    title: 'Math Support',
    shortDesc: 'Math fluency, core concepts, basic operations & problem-solving.',
    fullDesc:
      'Concrete-to-abstract math instruction that builds genuine number sense rather than rote memorization, helping students feel capable and calm with numbers.',
    iconName: 'Calculator',
    accentColor: 'sage',
    highlights: [
      'Math fluency & number sense',
      'Core mathematical concepts',
      'Basic operations (addition, subtraction, multiplication, division)',
      'Word problem-solving skills',
    ],
    whoItHelps: [
      'Students who feel anxious or stuck in math',
      'Learners needing hands-on visual models',
      'Children building foundational arithmetic fluency',
    ],
    approach:
      'We use manipulatives, visual models, and step-by-step reasoning so concepts click naturally.',
  },
  {
    id: 'parent-consultation',
    title: 'Parent Consultation',
    shortDesc: 'IEP reviews, school meetings, report cards & educational advocacy.',
    fullDesc:
      'Guidance and advocacy for parents navigating public and private school systems in British Columbia—helping you understand assessments, advocate effectively, and support your child.',
    iconName: 'Users',
    accentColor: 'peach',
    highlights: [
      'IEP (Individualized Education Program) reviews',
      'IEP meeting preparation & attendance',
      'Report card & psycho-educational assessment review',
      'Ministry funding guidance',
      'Parent guidance & home strategies',
      'School communication & liaison',
      'Educational advocacy',
    ],
    whoItHelps: [
      'Parents preparing for an IEP or school-based team meeting',
      'Families seeking clarity on psycho-educational reports',
      'Parents wanting a knowledgeable advocate in their corner',
    ],
    approach:
      'Collaborative, empathetic, and grounded in years of experience as a Special Education Teacher and Learning Support Lead.',
  },
  {
    id: 'assessment',
    title: 'Assessment of Learning Needs',
    shortDesc: 'Comprehensive literacy, phonological, spelling & math assessments.',
    fullDesc:
      'Detailed, child-friendly educational assessments that pinpoint your child’s exact strengths and areas for growth, forming the blueprint for an individualized learning plan.',
    iconName: 'ClipboardCheck',
    accentColor: 'yellow',
    highlights: [
      'Comprehensive literacy assessment',
      'Oral reading fluency',
      'Reading comprehension',
      'Phonological awareness',
      'Spelling & encoding assessment',
      'Mathematics assessment',
    ],
    whoItHelps: [
      'Families starting tutoring who want a clear baseline',
      'Parents seeking to understand why a child is struggling',
      'Students needing targeted intervention goals',
    ],
    approach:
      'Conducted in a warm, low-stress environment so your child feels comfortable showing what they know.',
  },
];
