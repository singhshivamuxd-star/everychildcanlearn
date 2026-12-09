import type { ResourceItem } from '../types';

export const RESOURCE_CATEGORIES = [
  'All',
  'IEP Parent Guide',
  'Dyslexia',
  'Dysgraphia',
  'Reading Comprehension',
  'Spelling',
  'Math Learning',
  'ADHD and Focus',
  'Behaviour and Learning Support',
];

export const RESOURCES_DATA: ResourceItem[] = [
  {
    id: 'iep-guide-bc',
    title: 'How to Navigate the IEP Process in BC – A Guide for Parents',
    category: 'IEP Parent Guide',
    shortDesc:
      'A practical step-by-step guide for British Columbia parents on preparing for IEP meetings, understanding designations, and collaborating with schools.',
    readTime: '6 min read',
    isFeatured: true,
    hasPdf: false,
    content: [
      'An Individualized Education Program (IEP) is a documented plan developed for a student with special needs that describes individualized goals, adaptations, modifications, and services.',
      'In British Columbia, parents are essential partners in the IEP process. Preparing ahead of time—by gathering report cards, psycho-educational assessments, and a list of your child’s strengths and interests—helps make the meeting collaborative and productive.',
      'During the meeting, focus on clear, measurable goals and ask how progress will be communicated throughout the school year. Remember that you can request a follow-up review whenever your child’s needs change.',
    ],
    keyTakeaways: [
      'You are an equal member of your child’s school-based team.',
      'Bring a written list of your child’s strengths, motivators, and key concerns.',
      'Ask for specific, measurable goals and clear timelines for review.',
    ],
  },
  {
    id: 'understanding-dyslexia',
    title: 'Understanding Dyslexia & Multisensory Reading',
    category: 'Dyslexia',
    shortDesc:
      'Why structured, multisensory Orton-Gillingham instruction helps children with dyslexia build strong decoding and fluency skills.',
    readTime: '4 min read',
    content: [
      'Dyslexia is a common, language-based learning difference that affects how the brain processes phonological information—the sounds within words.',
      'Children with dyslexia are often bright, creative thinkers who simply need reading instruction that is explicit, systematic, and multisensory.',
      'By engaging visual, auditory, kinesthetic, and tactile pathways together, Orton-Gillingham tutoring helps students master sound-symbol relationships with confidence.',
    ],
    keyTakeaways: [
      'Dyslexia is not a reflection of intelligence or effort.',
      'Explicit phonics and phonological awareness are key.',
      'Multisensory practice reinforces memory and fluency.',
    ],
  },
  {
    id: 'supporting-dysgraphia',
    title: 'Supporting Children with Dysgraphia',
    category: 'Dysgraphia',
    shortDesc:
      'Practical strategies for letter formation, pencil grip, and reducing writing frustration at home and school.',
    readTime: '4 min read',
    content: [
      'Dysgraphia affects handwriting, spelling, and the ability to put thoughts onto paper smoothly. When the physical act of writing takes enormous effort, children can feel exhausted or discouraged.',
      'Breaking writing into smaller steps—brainstorming orally first, using graphic organizers, and practicing tactile letter formation—helps reduce cognitive load.',
    ],
    keyTakeaways: [
      'Separate idea generation from handwriting mechanics.',
      'Use multisensory tools like textured surfaces or sky-writing.',
      'Celebrate effort and clear communication over neatness alone.',
    ],
  },
  {
    id: 'adhd-focus-strategies',
    title: 'ADHD, Focus & Executive Functioning at Home',
    category: 'ADHD and Focus',
    shortDesc:
      'Short, engaging learning blocks and visual routines that help children with ADHD thrive.',
    readTime: '5 min read',
    content: [
      'Children with ADHD often learn best when tasks are broken into short, predictable, and engaging intervals with movement breaks in between.',
      'Visual checklists, clear timers, and positive reinforcement build independence and reduce homework battles.',
    ],
    keyTakeaways: [
      'Use 10–15 minute focused blocks with brief movement breaks.',
      'Keep instructions visual, concrete, and one step at a time.',
      'Focus on building self-esteem alongside organizational skills.',
    ],
  },
  {
    id: 'reading-comprehension-tips',
    title: 'Building Reading Comprehension Together',
    category: 'Reading Comprehension',
    shortDesc:
      'Simple questions and visualization techniques parents can use during daily reading.',
    readTime: '3 min read',
    content: [
      'Comprehension grows when children actively picture what they are reading and connect it to what they already know.',
      'Pausing every few pages to ask "What do you picture happening here?" or "What might happen next?" turns reading into an engaging conversation.',
    ],
    keyTakeaways: [
      'Encourage mental imagery ("making a movie in your mind").',
      'Discuss new vocabulary in everyday conversation.',
      'Read aloud together—even with older elementary students.',
    ],
  },
  {
    id: 'math-confidence-basics',
    title: 'Building Math Fluency Without Anxiety',
    category: 'Math Learning',
    shortDesc:
      'How hands-on manipulatives and visual models help children understand core math concepts.',
    readTime: '4 min read',
    content: [
      'Timed drills can create math anxiety before a child has truly understood how numbers work together. Starting with concrete objects—like blocks or counters—builds real number sense.',
      'Once a child can see and explain why 6 + 7 = 13, fluency follows naturally.',
    ],
    keyTakeaways: [
      'Start with concrete objects before moving to abstract symbols.',
      'Focus on understanding strategies rather than speed.',
      'Praise problem-solving effort and curiosity.',
    ],
  },
];
