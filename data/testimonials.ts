export type Testimonial = {
  id: string
  name: string
  initials: string
  role: string
  relationship?: string
  date?: string
  linkedinUrl?: string
  /** Shown once the file exists in public/. Until then the initials are displayed. */
  photo: string
  /** Short passage quoted word for word from the full testimonial. */
  excerpt: string
  quote: string[]
}

export const testimonials: Testimonial[] = [
  {
    id: 'abigail-ede',
    excerpt: 'I have worked with many professionals in my career, but Abdul Qoyyum is in a category of his own.',
    name: 'Abigail Ede',
    initials: 'AE',
    role: 'Program Manager at OrderPoll',
    linkedinUrl: 'https://www.linkedin.com/in/abigail-ede-a87970253/',
    photo: '/images/testimonials/a.png',
    quote: [
      'I have worked with many professionals in my career, but Abdul Qoyyum is in a category of his own.',
      "Abdul built my portfolio website from scratch, and the result was nothing short of extraordinary. From the moment I described my vision to the moment the site went live, he took every detail seriously, brought ideas I had not even thought of, and delivered something that genuinely stopped people in their tracks. I have had employers and potential clients visit my portfolio and immediately comment on how professional and impressive it looks. That is entirely Abdul's work.",
      'What sets Abdul apart is not just his technical skill, though that is exceptional. It is the way he works. He is efficient, thorough, and deeply committed to getting things right. He does not just build what you ask for. He builds what you actually need, and there is a huge difference between those two things.',
      'If you are looking for a web developer who will treat your project with the same care and precision he would give his own, Abdul is your person. I would recommend him without hesitation to anyone looking for high quality, results driven web development that actually delivers. He is not just skilled. He is exceptional. And whoever gets to work with him next is very lucky.',
    ],
  },
  {
    id: 'roxanna-ezenekwe',
    excerpt: 'He identified gaps, clarified direction, and brought structure to my digital presence with precision.',
    name: 'Prof. Roxanna Ezenekwe',
    initials: 'RE',
    role: 'Professor of Mathematics, Financial Literacy Advocate, Author, Founder & CEO of RoxyEZ74 Consulting LLC',
    linkedinUrl: 'https://www.linkedin.com/in/rezenekwe/',
    photo: '/images/testimonials/r.png',
    quote: [
      'From the very beginning, his audit process set the tone. He didn’t approach my website as a design task, but as a growth asset. He identified gaps, clarified direction, and brought structure to my digital presence with precision.',
      'What he built goes beyond aesthetics. The website is clean, elevated, and intentionally designed to communicate authority, serve my audience, and support long-term business growth.',
      'Abdul combines technical skill with strategic thinking—a rare and valuable combination. He listens, executes, and delivers with excellence.',
      'If you are serious about building a brand that is both impactful and scalable, Abdul is someone you want in your corner.',
    ],
  },
  {
    id: 'ndidiamaka-ezeliora',
    excerpt: 'I highly recommend Abdul for web development work.',
    name: 'Ndidiamaka Ezeliora',
    initials: 'NE',
    role: 'Authority Content Strategist and Product Marketer',
    linkedinUrl: 'https://www.linkedin.com/in/ndidiamaka-ezeliora-/',
    photo: '/images/testimonials/n.png',
    quote: [
      'I highly recommend Abdul for web development work. He played a key role in building my portfolio, demonstrating strong technical skills, attention to detail, and a clear understanding of modern design principles. Communication was smooth throughout the process, and he consistently delivered high-quality results on time. I\'m very pleased with the outcome and would gladly work with him again.',
    ],
  },
  {
    id: 'vivian-magnus',
    excerpt: 'He listens, pays attention to details and is very patient.',
    name: 'Dr. Vivian Magnus',
    initials: 'VM',
    role: 'Go-to-Market Strategy / Business Growth Consultant',
    photo: '/images/testimonials/v.png',
    quote: [
      'I am so fascinated about Abdul, because he is such a kind and an amazing person to work with. He listens, pays attention to details and is very patient. He took the time to understand what I wanted and made sure the website reflected my vision. I enjoyed working with him and would gladly recommend his services. He was so truthful and timely, and was never overwhelmed with my demands. I keep recommending his services to anyone I know ...I appreciate you my star ✨',
    ],
  },
  {
    id: 'abidogun-remilekun',
    excerpt: "I'm happy with the work and would recommend him to anyone looking for a reliable web developer.",
    name: 'Abidogun A. Remilekun',
    initials: 'AR',
    role: 'Sales & Growth Marketing Specialist',
    linkedinUrl: 'https://www.linkedin.com/in/realremsey',
    photo: '/images/testimonials/b.png',
    quote: [
      "Abdul did a great job building my portfolio website. He listened to what I wanted, paid attention to the details and was patient throughout the process. I'm happy with the work and would recommend him to anyone looking for a reliable web developer.",
    ],
  },
  {
    id: 'akande-adesina',
    excerpt: 'Abdul is an exceptional communicator and client relationship manager.',
    name: 'Akande A. Adesina',
    initials: 'AA',
    role: 'Backend & Fullstack Developer | Node.js · MongoDB · React',
    relationship: 'Worked with Abdul on the same team.',
    date: 'May 2, 2026',
    linkedinUrl: 'https://www.linkedin.com/in/akande-a-adesina/',
    photo: '/images/testimonials/k.png',
    quote: [
      'Abdul is an exceptional communicator and client relationship manager. I had the pleasure of working alongside him on a full e-commerce website migration project and other web projects, and his ability to manage client expectations, negotiate professionally and keep projects moving under pressure is outstanding. He handled every challenge with patience and professionalism. I would highly recommend Abdul to anyone looking for a reliable and client-focused web professional.',
    ],
  },
]
