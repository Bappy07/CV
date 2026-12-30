export const siteConfig = {
  name: "Mahafuzur Rahaman Bappy",
  title: "CSE Graduate | Entry-Level Professional",
  tagline:
    "Motivated and adaptable graduate with a background in computer science, digital documentation, problem-solving, and academic software projects. Eager to contribute to a professional organization while developing practical workplace experience.",
  location: "Dhaka, Bangladesh",
  // Update these with your actual contact details.
  email: "mahafuzurrahamanbappy@gmail.com",
  phone: "+8801990618158",
  phoneDisplay: "+880 1990-618158",
  linkedin: "https://www.linkedin.com/in/your-linkedin-profile",
  // Place your CV file in /public and update the path if needed.
  cvPath: "/cv.pdf",
  // Optional: place a profile photo in /public (e.g. /profile.jpg) and set this value.
  profileImage: "/profile.jpg",
  siteUrl: "https://your-domain.vercel.app",
  seo: {
    description:
      "Professional portfolio of Mahafuzur Rahaman Bappy, a Computer Science and Engineering graduate from Dhaka, Bangladesh. Motivated entry-level professional with strengths in computer literacy, documentation, problem-solving, and adaptability.",
    keywords: [
      "Mahafuzur Rahaman Bappy",
      "CSE Graduate",
      "Entry-Level Professional",
      "Dhaka Bangladesh",
      "Portfolio",
      "Computer Science and Engineering",
      "Daffodil International University",
      "Administrative Assistant",
      "Customer Support",
      "Office Executive",
    ],
  },
  about: {
    heading: "About Me",
    paragraphs: [
      "I am a Computer Science and Engineering graduate from Daffodil International University. I have worked on academic and practical software projects that helped me develop computer literacy, analytical thinking, information management, and problem-solving abilities.",
      "I am interested in starting my professional career in a structured organization where I can contribute through my computer knowledge, responsible attitude, adaptability, and willingness to learn.",
    ],
  },
  education: {
    degree: "Bachelor of Science in Computer Science and Engineering",
    institution: "Daffodil International University",
    year: "2026",
    note: "Graduation Year",
  },
  skills: {
    professional: [
      {
        name: "Computer Literacy",
        description:
          "Comfortable working with computers, digital tools, and common workplace software.",
      },
      {
        name: "Digital Documentation",
        description:
          "Able to prepare, organize, and maintain clear digital documents and records.",
      },
      {
        name: "Data Entry & Information Management",
        description:
          "Careful and organized when handling information, records, and structured data.",
      },
      {
        name: "Email & Internet Communication",
        description:
          "Familiar with professional email use and effective internet-based communication.",
      },
      {
        name: "Problem-Solving",
        description:
          "Approaches challenges with a calm, analytical, and practical mindset.",
      },
      {
        name: "Basic Data Analysis",
        description:
          "Able to review data, identify patterns, and present findings clearly.",
      },
      {
        name: "Time Management",
        description:
          "Manages tasks responsibly and meets deadlines with consistent effort.",
      },
      {
        name: "Team Collaboration",
        description:
          "Works respectfully with others and contributes positively to group goals.",
      },
      {
        name: "Adaptability",
        description:
          "Open to new environments, responsibilities, and ways of working.",
      },
      {
        name: "Quick Learning",
        description:
          "Eager to learn new tools, processes, and skills in a professional setting.",
      },
    ],
    tools: [
      "Microsoft Word",
      "Microsoft Excel",
      "Google Docs",
      "Google Sheets",
      "Email Applications",
      "Internet Browsing",
    ],
    note: "Familiar with these tools and open to learning new software as needed.",
  },
  projects: [
    {
      name: "BUS JATRA",
      type: "Academic Project",
      subtitle: "Bus Transportation Management Platform",
      description:
        "A web-based transportation management platform developed as an academic project. Gained practical experience in digital information management, system workflows, and problem-solving.",
      highlights: [
        "Information management",
        "System workflows",
        "Problem-solving",
      ],
    },
    {
      name: "CareSync",
      type: "Academic Project",
      subtitle: "Healthcare Management Platform",
      description:
        "A healthcare management application focused on organizing information and supporting digital service workflows, completed as an academic project.",
      highlights: [
        "Information organization",
        "Digital workflows",
        "Service support",
      ],
    },
    {
      name: "CarryBee",
      type: "Academic Project",
      subtitle: "Data Analytics Dashboard",
      description:
        "Worked with delivery and operational datasets as part of an academic project, performed data analysis, and presented findings through interactive dashboards.",
      highlights: ["Data analysis", "Reporting", "Dashboard presentation"],
    },
  ],
  strengths: [
    {
      title: "Responsible & Disciplined",
      description:
        "Takes ownership of tasks and follows through with care and consistency.",
    },
    {
      title: "Willingness to Learn",
      description:
        "Eager to learn new responsibilities and grow within a professional role.",
    },
    {
      title: "Adaptable",
      description:
        "Comfortable adjusting to new working environments and expectations.",
    },
    {
      title: "Attention to Detail",
      description:
        "Pays close attention to accuracy, especially in documentation and data.",
    },
    {
      title: "Problem-Solving Mindset",
      description:
        "Approaches challenges thoughtfully and looks for practical solutions.",
    },
    {
      title: "Professional Communication",
      description:
        "Interested in clear, respectful communication and customer service.",
    },
  ],
  languages: [
    { name: "Bangla", level: "Native" },
    { name: "English", level: "Basic Communication" },
  ],
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],
  footerQuote: "Building knowledge, developing skills, and growing professionally.",
} as const;

export type SiteConfig = typeof siteConfig;
