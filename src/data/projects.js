
const projectsData = [
  // UI/UX Design Projects
  {
    id: '1',
    title: 'AI Assistant App',
    description: 'Conversational AI interface design with natural language processing and intuitive user experience',
    imageUrl: '/images/mindi1.jpg',
    category: 'UI/UX Design',
    projectType: 'Mobile App Design',
    technologies: ['Figma', 'Prototyping', 'User Research'],
    problem: 'Design an AI assistant that feels human-like and helpful, while maintaining simplicity and avoiding overwhelming users with complex interactions.',
    process: 'User research → Conversational flow mapping → Wireframes → Interactive prototypes → User testing → Final design',
    details: 'I focused on creating a conversational AI assistant that feels natural and helpful. The design process included extensive user research to understand how people interact with AI, followed by mapping conversational flows and iterative prototyping. The final design emphasizes clarity, trust, and ease of use.',
    images: ['/images/mindi1.jpg', '/images/mindi2.jpg', '/images/mindi3.jpg', '/images/mindi4.jpg', '/images/mindi5.jpg', '/images/mindi6.jpg'],
    role: 'ui-ux-designer',
    duration: '1 month',
    demoUrl: 'https://www.figma.com/proto/ACBtBJ1Pd1XixEbwoUfKE4/AI-Assistant-App?node-id=1-2&t=KRvFxBKHsqHZZadi-1',
    logo: '/images/mindilogo.png',
    // AI Assistant App specific design system
    colors: [
      { name: 'Primary Dark Purple', hex: '#05000E' },
      { name: 'Secondary Purple', hex: '#6C51A5' },
      { name: 'Accent Lavender', hex: '#AA82FF' },
      { name: 'Background Light', hex: '#FDFAFF' },
      { name: 'Text Gray', hex: '#545454' },
      { name: 'Text Dark Purple', hex: '#210000' }
    ],
    colorDescription: "Futuristic, soft purple palette with a minimal font to reflect MINDI's smart but friendly personality.",
    typography: {
      primary: 'Roboto',
      secondary: 'Roboto',
      sizes: [
        { size: '12px', text: 'Caption, helper text' },
        { size: '14px', text: 'Secondary info, labels' },
        { size: '16px', text: 'Body text and buttons (default)' },
        { size: '20px', text: 'Section titles, form titles' },
        { size: '28px', text: 'Page titles and modals' },
        { size: '36px', text: 'Hero title or main headlines' }
      ]
    }
  },
  {
    id: '2',
    title: 'Pricing Screen Design',
    description: 'Conversion-optimized pricing interface with clear value proposition and reduced friction',
    imageUrl: '/images/pricing.png',
    category: 'UI/UX Design',
    projectType: 'Web Design',
    technologies: ['Figma', 'User Research', 'A/B Testing', 'Conversion Optimization'],
    problem: 'Create a pricing page that clearly communicates value, reduces purchase anxiety, and converts visitors into customers effectively.',
    process: 'Competitive analysis → User interviews → Value proposition mapping → Design iterations → A/B testing → Optimization',
    details: 'I designed a pricing screen that clearly communicates value and reduces friction in the purchase process. The design focuses on transparency, trust-building elements, and clear feature differentiation to help users make confident decisions.',
    images: ['/images/pricing.png'],
    role: 'ui-ux-designer',
    duration: '2 months',
    logo: '/images/mindilogo.png',
    colors: [
      { name: 'Primary Emerald', hex: '#10B981' },
      { name: 'Secondary Blue', hex: '#3B82F6' },
      { name: 'Accent Amber', hex: '#F59E0B' },
      { name: 'Success Green', hex: '#059669' },
      { name: 'Background Light', hex: '#F8FAFC' },
      { name: 'Text Dark', hex: '#1F2937' }
    ],
    colorDescription: "Trust-building green palette with clear value hierarchy to reduce purchase anxiety and increase conversions.",
    typography: {
      primary: 'Roboto',
      secondary: 'Roboto',
      sizes: [
        { size: '12px', text: 'Caption, helper text' },
        { size: '14px', text: 'Secondary info, labels' },
        { size: '16px', text: 'Body text and buttons (default)' },
        { size: '20px', text: 'Section titles, form titles' },
        { size: '28px', text: 'Page titles and modals' },
        { size: '36px', text: 'Hero title or main headlines' }
      ]
    }
  },
  {
    id: '29',
    title: 'Bizlinker Web Design',
    description: 'Modern business networking platform with intuitive user interface and seamless user experience',
    imageUrl: '/images/bizlinkerweb.png',
    category: 'UI/UX Design',
    projectType: 'Web Application',
    technologies: ['Figma', 'Prototyping', 'User Research', 'Information Architecture'],
    problem: 'Design a business networking platform that helps professionals connect, collaborate, and grow their networks in an intuitive and engaging way.',
    process: 'User research → Information architecture → Wireframes → Interactive prototypes → User testing → Final design',
    details: 'I created a modern business networking platform that focuses on intuitive user experience and seamless professional connections. The design emphasizes networking features, profile management, and collaboration tools.',
    images: ['/images/bizlinkerweb.png', '/images/bizlinkerweb2.png'],
    role: 'ui-ux-designer',
    demoUrl: 'https://www.figma.com/proto/GyS6EhwSBIZB9vjhsNWIdd/Bizlinker?page-id=0%3A1&node-id=1-1147&viewport=208%2C195%2C0.04&t=EQdG4VwoJjOLpswJ-1&scaling=scale-down&content-scaling=fixed',
    duration: '4 months',
    logo: '/images/mindilogo.png',
    colors: [
      { name: 'Primary Blue', hex: '#2563EB' },
      { name: 'Secondary Indigo', hex: '#4F46E5' },
      { name: 'Accent Violet', hex: '#7C3AED' },
      { name: 'Success Green', hex: '#059669' },
      { name: 'Background White', hex: '#FFFFFF' },
      { name: 'Text Dark', hex: '#1F2937' }
    ],
    colorDescription: "Professional blue gradient palette reflecting trust and connectivity for business networking platform.",
    typography: {
      primary: 'Roboto',
      secondary: 'Roboto',
      sizes: [
        { size: '12px', text: 'Caption, helper text' },
        { size: '14px', text: 'Secondary info, labels' },
        { size: '16px', text: 'Body text and buttons (default)' },
        { size: '20px', text: 'Section titles, form titles' },
        { size: '28px', text: 'Page titles and modals' },
        { size: '36px', text: 'Hero title or main headlines' }
      ]
    }
  },
  {
    id: '100',
    title: 'Petzonia',
    description: 'Pet care and community platform with modern, pet-friendly interface design',
    imageUrl: '/images/petzonia.png',
    category: 'UI/UX Design',
    projectType: 'Web Application',
    technologies: ['Figma', 'React', 'User Research', 'Community Design'],
    problem: 'Design a pet care platform that connects pet owners, provides care resources, and builds a supportive community around pet ownership.',
    process: 'User research → Community mapping → Wireframes → Interactive prototypes → User testing → Final design',
    details: 'I designed a comprehensive pet care platform that combines community features with practical pet care resources. The design focuses on creating a warm, welcoming environment for pet owners to connect and share experiences.',
    images: ['/images/petzonia.png'],
    role: 'ui-ux-designer',
    demoUrl: 'https://www.figma.com/proto/Jd8zuD0k63pgFjs2Sfdvf8/Pet-App?node-id=0-1&t=8Mlfj01l8RHvZJ0P-1',
    duration: '3 months',
    logo: '/images/mindilogo.png',
    colors: [
      { name: 'Primary Pink', hex: '#EC4899' },
      { name: 'Secondary Purple', hex: '#8B5CF6' },
      { name: 'Accent Orange', hex: '#F97316' },
      { name: 'Success Green', hex: '#10B981' },
      { name: 'Background Cream', hex: '#FEF7F0' },
      { name: 'Text Dark', hex: '#1F2937' }
    ],
    colorDescription: "Warm and playful pink-purple palette creating a welcoming environment for pet owners and community building.",
    typography: {
      primary: 'Roboto',
      secondary: 'Roboto',
      sizes: [
        { size: '12px', text: 'Caption, helper text' },
        { size: '14px', text: 'Secondary info, labels' },
        { size: '16px', text: 'Body text and buttons (default)' },
        { size: '20px', text: 'Section titles, form titles' },
        { size: '28px', text: 'Page titles and modals' },
        { size: '36px', text: 'Hero title or main headlines' }
      ]
    }
  },
  {
    id: '3',
    title: 'Payment Method UI',
    description: 'Secure and user-friendly payment interface with trust-building design elements',
    imageUrl: '/images/payment.png',
    category: 'UI/UX Design',
    projectType: 'Mobile Design',
    technologies: ['Figma', 'Prototyping', 'Security UX', 'User Research'],
    problem: 'Design a payment interface that feels secure and trustworthy while remaining simple and easy to use for all users.',
    process: 'Security research → User testing → Trust-building design → Iterative prototyping → Accessibility review → Final design',
    details: 'I focused on creating a payment interface that balances security with ease of use. The design incorporates trust-building elements, clear security indicators, and simplified payment flows to reduce anxiety and increase conversion rates.',
    images: ['/images/payment.png', '/images/payment2.png'],
    role: 'ui-ux-designer',
    duration: '2 months',
    logo: '/images/mindilogo.png',
    colors: [
      { name: 'Primary Green', hex: '#059669' },
      { name: 'Secondary Blue', hex: '#2563EB' },
      { name: 'Accent Amber', hex: '#F59E0B' },
      { name: 'Error Red', hex: '#DC2626' },
      { name: 'Background Light', hex: '#F8FAFC' },
      { name: 'Text Dark', hex: '#1F2937' }
    ],
    colorDescription: "Secure green-blue palette with clear error states to build trust and reduce payment anxiety.",
    typography: {
      primary: 'Roboto',
      secondary: 'Roboto',
      sizes: [
        { size: '12px', text: 'Caption, helper text' },
        { size: '14px', text: 'Secondary info, labels' },
        { size: '16px', text: 'Body text and buttons (default)' },
        { size: '20px', text: 'Section titles, form titles' },
        { size: '28px', text: 'Page titles and modals' },
        { size: '36px', text: 'Hero title or main headlines' }
      ]
    }
  },
  {
    id: '4',
    title: 'gider.im App Redesign',
    description: 'Complete redesign of expense tracking app with improved user experience and engagement',
    imageUrl: '/images/giderim.png',
    category: 'UI/UX Design',
    projectType: 'Mobile App Redesign',
    technologies: ['Figma', 'User Research', 'Information Architecture', 'Gamification'],
    problem: 'Redesign an expense tracking app to be more intuitive, engaging, and motivating for users to maintain consistent financial habits.',
    process: 'User research → Journey mapping → Information architecture → Wireframes → Interactive prototypes → User testing → Final design',
    details: 'I completely redesigned the expense tracking app focusing on user engagement and habit formation. The new design includes gamification elements, simplified expense entry, and visual progress tracking to make financial management more enjoyable and sustainable.',
    images: ['/images/giderim.png', '/images/giderim2.png'],
    role: 'ui-ux-designer',
    demoUrl: 'https://www.figma.com/proto/SRF4YcdvK3QX0wzeKJtFoR/gider.im?node-id=0-1&t=06IyD1GOUzDaIWna-1',
    duration: '6 months',
    logo: '/images/mindilogo.png',
    colors: [
      { name: 'Primary Teal', hex: '#0D9488' },
      { name: 'Secondary Blue', hex: '#3B82F6' },
      { name: 'Accent Amber', hex: '#F59E0B' },
      { name: 'Success Green', hex: '#10B981' },
      { name: 'Background Light', hex: '#F0FDFA' },
      { name: 'Text Dark', hex: '#1F2937' }
    ],
    colorDescription: "Fresh teal-blue palette with gamification elements to make financial tracking engaging and motivating.",
    typography: {
      primary: 'Roboto',
      secondary: 'Roboto',
      sizes: [
        { size: '12px', text: 'Caption, helper text' },
        { size: '14px', text: 'Secondary info, labels' },
        { size: '16px', text: 'Body text and buttons (default)' },
        { size: '20px', text: 'Section titles, form titles' },
        { size: '28px', text: 'Page titles and modals' },
        { size: '36px', text: 'Hero title or main headlines' }
      ]
    }
  },

  // Development Projects
  {
    id: '5',
    title: 'Fintech Web Application',
    description: 'Full-stack financial technology web application',
    imageUrl: '/images/Fintechcover.png',
    category: 'Development',
    projectType: 'Web Application',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    problem: 'Build a modern fintech platform with real-time data and secure transactions',
    colors: [
      { name: 'Primary Blue', hex: '#1E40AF' },
      { name: 'Secondary Green', hex: '#059669' },
      { name: 'Accent Amber', hex: '#F59E0B' },
      { name: 'Success Green', hex: '#10B981' },
      { name: 'Background Light', hex: '#F8FAFC' },
      { name: 'Text Dark', hex: '#1F2937' }
    ],
    colorDescription: "Professional blue-green palette reflecting financial stability and modern fintech innovation.",
    typography: {
      primary: 'Inter',
      secondary: 'SF Pro Display',
      sizes: [
        { size: '14px', text: 'Financial data and descriptions' },
        { size: '16px', text: 'Transaction amounts and buttons' },
        { size: '18px', text: 'Section headings' },
        { size: '20px', text: 'Account information' },
        { size: '24px', text: 'Balance displays' },
        { size: '32px', text: 'Main headlines' }
      ]
    },
    process: 'Requirements gathering → Architecture design → Development → Testing → Deployment',
    details: 'Developed a comprehensive fintech web application with real-time data visualization, secure payment processing, and responsive design.',
    images: ['/images/Fintech3.png', '/images/Fintech4.png', '/images/fintech.png'],
    role: 'ui-ux-developer',
    demoUrl: 'https://www.figma.com/proto/X8pBIsyG0k4xTaXVLFoyTZ/Fintech-Web-UI?node-id=182-1219&t=riMElFlBakJjmXTw-1'
  },
  {
    id: '7',
    title: 'Cybersecurity Web Platform',
    description: 'Security-focused web application with real-time monitoring',
    imageUrl: '/images/cybercover.png',
    category: 'Development',
    projectType: 'Web Application',
    technologies: ['React', 'Node.js', 'WebSocket', 'MongoDB'],
    problem: 'Develop a cybersecurity monitoring platform with real-time alerts',
    process: 'Security requirements → Frontend development → Backend API → Real-time features',
    details: 'Developed a cybersecurity web platform with real-time monitoring, alert systems, and comprehensive reporting.',
    images: ['/images/cyber1.png', '/images/cyber2.png'],
    role: 'ui-ux-developer',
    demoUrl: 'https://www.figma.com/proto/wjuCS6hn0h8aZXnGQqNNSs/Cybersecurity?node-id=266-2481&t=YksujOV7ZV189BK8-1',
    colors: [
      { name: 'Primary Red', hex: '#DC2626' },
      { name: 'Secondary Orange', hex: '#F59E0B' },
      { name: 'Accent Gold', hex: '#FCD34D' },
      { name: 'Success Green', hex: '#10B981' },
      { name: 'Background Dark', hex: '#1F2937' },
      { name: 'Text Light', hex: '#F9FAFB' }
    ],
    colorDescription: "Alert-focused red-orange palette with dark theme for cybersecurity monitoring and threat detection.",
    typography: {
      primary: 'Inter',
      secondary: 'SF Pro Display',
      sizes: [
        { size: '14px', text: 'Security alerts and status info' },
        { size: '16px', text: 'Monitoring data and buttons' },
        { size: '18px', text: 'Section headings' },
        { size: '20px', text: 'Alert messages' },
        { size: '24px', text: 'Status displays' },
        { size: '32px', text: 'Main headlines' }
      ]
    }
  },
  {
    id: '28',
    title: 'Bizlinker Dashboard Design',
    description: '',
    imageUrl: '/images/Dashboard.png',
    category: 'Development',
    projectType: 'Web Application',
    technologies: ['React', 'Node.js', 'WebSocket', 'MongoDB'],
    problem: '',
    process: '',
    details: '',
    images: ['/images/Dashboard.png', '/images/Dashboard-1.png'],
    role: 'ui-ux-developer'
  },
  {
    id: '27',
    title: 'Bizlinker App',
    description: '',
    imageUrl: '/images/bizlinkerapp.png',
    category: 'Development',
    projectType: 'Web Application',
    technologies: ['React', 'Node.js', 'WebSocket', 'MongoDB'],
    problem: '',
    process: '',
    details: '',
    images: ['/images/bizlinkerapp.png'],
    role: 'ui-ux-developer'
  },

  // Web Development Projects
  {
    id: '18',
    title: 'Phone Accessories E-commerce',
    description: 'Full-stack e-commerce platform for phone accessories',
    imageUrl: '/images/phone1.png',
    category: 'Development',
    projectType: 'E-commerce Web',
    technologies: ['React', 'Node.js', 'MongoDB', 'Payment Gateway'],
    problem: 'Create a complete e-commerce solution for phone accessories',
    process: 'E-commerce UX design → Full-stack development → Payment integration → Inventory management',
    details: 'Built a complete e-commerce platform with product catalog, shopping cart, payment processing, and inventory management.',
    images: ['/images/phone1.png', '/images/phone2.png', '/images/phone3.png', '/images/phone4.png', '/images/phone5.png', '/images/phone6.png'],
    role: 'ui-ux-developer',
    colors: [
      { name: 'Primary Blue', hex: '#2563EB' },
      { name: 'Secondary Purple', hex: '#7C3AED' },
      { name: 'Accent Orange', hex: '#F59E0B' },
      { name: 'Success Green', hex: '#10B981' },
      { name: 'Background Light', hex: '#F8FAFC' },
      { name: 'Text Dark', hex: '#1F2937' }
    ],
    colorDescription: "Vibrant blue-purple palette for modern e-commerce with clear product hierarchy and call-to-actions.",
    typography: {
      primary: 'Inter',
      secondary: 'Poppins',
      sizes: [
        { size: '14px', text: 'Product descriptions and details' },
        { size: '16px', text: 'Prices and buttons' },
        { size: '18px', text: 'Category headings' },
        { size: '20px', text: 'Product names' },
        { size: '24px', text: 'Section titles' },
        { size: '32px', text: 'Main headlines' }
      ]
    }
  },

  // Additional Projects
  {
    id: '12',
    title: 'Banking Web Platform',
    description: 'Modern banking web application with responsive design',
    imageUrl: '/images/bank1.png',
    category: 'Development',
    projectType: 'Web Application',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'REST API'],
    problem: 'Build a responsive banking web platform with modern UX',
    process: 'Responsive design → Frontend development → API integration → Performance optimization',
    details: 'Developed a modern banking web platform with responsive design, real-time updates, and optimized performance.',
    images: ['/images/bank1.png', '/images/bank2.png'],
    role: 'ui-ux-developer',
    colors: [
      { name: 'Primary Green', hex: '#059669' },
      { name: 'Secondary Blue', hex: '#2563EB' },
      { name: 'Accent Gold', hex: '#F59E0B' },
      { name: 'Success Green', hex: '#10B981' },
      { name: 'Background Light', hex: '#F8FAFC' },
      { name: 'Text Dark', hex: '#1F2937' }
    ],
    colorDescription: "Trustworthy green-blue palette with gold accents reflecting financial security and banking reliability.",
    typography: {
      primary: 'Inter',
      secondary: 'SF Pro Display',
      sizes: [
        { size: '14px', text: 'Account details and descriptions' },
        { size: '16px', text: 'Balance amounts and buttons' },
        { size: '18px', text: 'Section headings' },
        { size: '20px', text: 'Account information' },
        { size: '24px', text: 'Balance displays' },
        { size: '32px', text: 'Main headlines' }
      ]
    }
  },
  {
    id: '11',
    title: 'Adventure Travel Website',
    description: 'Travel booking platform with adventure focus',
    imageUrl: '/images/tagency.png',
    category: 'Development',
    projectType: 'Web Application',
    technologies: ['React', 'Booking System', 'Payment Integration', 'Maps API'],
    problem: 'Build a travel booking platform for adventure tours',
    process: 'Travel UX research → Frontend development → Booking system → Payment integration',
    details: 'Developed a travel booking platform with adventure tour focus, including booking system and payment processing.',
    images: ['/images/tagency.png', '/images/tagency1.png', '/images/tagency2.png'],
    role: 'ui-ux-developer',
    colors: [
      { name: 'Primary Orange', hex: '#F97316' },
      { name: 'Secondary Green', hex: '#10B981' },
      { name: 'Accent Blue', hex: '#3B82F6' },
      { name: 'Success Green', hex: '#059669' },
      { name: 'Background Warm', hex: '#FEF7F0' },
      { name: 'Text Dark', hex: '#1F2937' }
    ],
    colorDescription: "Adventure-inspired orange-green palette evoking excitement and nature for travel experiences.",
    typography: {
      primary: 'Poppins',
      secondary: 'Inter',
      sizes: [
        { size: '14px', text: 'Tour descriptions and details' },
        { size: '16px', text: 'Prices and booking buttons' },
        { size: '18px', text: 'Section headings' },
        { size: '20px', text: 'Tour names' },
        { size: '24px', text: 'Page titles' },
        { size: '32px', text: 'Hero headlines' }
      ]
    }
  },
  {
    id: '13',
    title: 'Financial Consulting Website',
    description: 'Professional financial consulting web platform',
    imageUrl: '/images/financial.png',
    category: 'Development',
    projectType: 'Web Application',
    technologies: ['React', 'Content Management', 'Contact Forms', 'Analytics'],
    problem: 'Create a professional website for financial consulting services',
    process: 'Professional design → Frontend development → Content management → SEO optimization',
    colors: [
      { name: 'Primary Navy', hex: '#1E3A8A' },
      { name: 'Secondary Gold', hex: '#F59E0B' },
      { name: 'Accent Blue', hex: '#3B82F6' },
      { name: 'Success Green', hex: '#10B981' },
      { name: 'Background Light', hex: '#F8FAFC' },
      { name: 'Text Dark', hex: '#1F2937' }
    ],
    typography: {
      primary: 'Inter',
      secondary: 'SF Pro Display',
      sizes: [
        { size: '14px', text: 'Service descriptions and details' },
        { size: '16px', text: 'Contact information and buttons' },
        { size: '18px', text: 'Section headings' },
        { size: '20px', text: 'Service names' },
        { size: '24px', text: 'Page titles' },
        { size: '32px', text: 'Main headlines' }
      ]
    },
    details: 'Built a professional financial consulting website with content management, lead generation forms, and analytics tracking.',
    images: ['/images/financial.png'],
    role: 'ui-ux-developer'
  },
  {
    id: '15',
    title: 'Business Consulting Platform',
    description: 'Corporate business consulting web application',
    imageUrl: '/images/business1.png',
    category: 'Development',
    projectType: 'Web Application',
    technologies: ['React', 'Dashboard', 'Reporting Tools', 'Client Portal'],
    problem: 'Develop a comprehensive business consulting platform',
    process: 'Business requirements → Dashboard design → Frontend development → Client features',
    details: 'Developed a comprehensive business consulting platform with client dashboards, reporting tools, and project management features.',
    images: ['/images/business.png'],
    role: 'ui-ux-developer',
    colors: [
      { name: 'Primary Blue', hex: '#1E40AF' },
      { name: 'Secondary Gray', hex: '#6B7280' },
      { name: 'Accent Orange', hex: '#F59E0B' },
      { name: 'Success Green', hex: '#10B981' },
      { name: 'Background Light', hex: '#F8FAFC' },
      { name: 'Text Dark', hex: '#1F2937' }
    ],
    typography: {
      primary: 'Inter',
      secondary: 'SF Pro Display',
      sizes: [
        { size: '14px', text: 'Dashboard data and descriptions' },
        { size: '16px', text: 'Metrics and buttons' },
        { size: '18px', text: 'Section headings' },
        { size: '20px', text: 'Report titles' },
        { size: '24px', text: 'Page titles' },
        { size: '32px', text: 'Main headlines' }
      ]
    }
  },
  {
    id: '16',
    title: 'About Us Page Design',
    description: 'Modern and engaging about us page design',
    imageUrl: '/images/about.png',
    category: 'UI/UX Design',
    projectType: 'Web Design',
    technologies: ['Figma', 'Storytelling', 'Visual Design'],
    problem: 'Design an engaging about us page that builds trust',
    process: 'Brand research → Story mapping → Visual design → Content optimization',
    details: 'Designed a modern about us page that effectively communicates company values and builds customer trust.',
    images: ['/images/about.png'],
    role: 'ui-ux-designer',
    colors: [
      { name: 'Primary Navy', hex: '#1E3A8A' },
      { name: 'Secondary Gold', hex: '#F59E0B' },
      { name: 'Accent Blue', hex: '#3B82F6' },
      { name: 'Success Green', hex: '#10B981' },
      { name: 'Background Light', hex: '#F8FAFC' },
      { name: 'Text Dark', hex: '#1F2937' }
    ],
    typography: {
      primary: 'Inter',
      secondary: 'Poppins',
      sizes: [
        { size: '14px', text: 'Story content and descriptions' },
        { size: '16px', text: 'Team information and buttons' },
        { size: '18px', text: 'Section headings' },
        { size: '20px', text: 'Team member names' },
        { size: '24px', text: 'Page titles' },
        { size: '32px', text: 'Main headlines' }
      ]
    }
  },
  {
    id: '17',
    title: 'Real Estate App Design',
    description: 'Property listing and management app design',
    imageUrl: '/images/realestate1.png',
    category: 'UI/UX Design',
    projectType: 'Mobile App Design',
    technologies: ['Figma', 'Property UX', 'Search Design'],
    problem: 'Design an intuitive real estate app for property search',
    process: 'User research → Property search UX → Visual design → Prototyping',
    details: 'Designed a comprehensive real estate app with intuitive property search, filtering, and listing features.',
    images: ['/images/realestate1.png'],
    role: 'ui-ux-designer',
    demoUrl: 'https://www.figma.com/proto/your-mindi-link', // Buraya gerçek Figma linkini ekleyebilirsin
    colors: [
      { name: 'Primary Blue', hex: '#2563EB' },
      { name: 'Secondary Green', hex: '#10B981' },
      { name: 'Accent Orange', hex: '#F59E0B' },
      { name: 'Success Green', hex: '#059669' },
      { name: 'Background Light', hex: '#F8FAFC' },
      { name: 'Text Dark', hex: '#1F2937' }
    ],
    typography: {
      primary: 'Inter',
      secondary: 'SF Pro Display',
      sizes: [
        { size: '14px', text: 'Property details and descriptions' },
        { size: '16px', text: 'Prices and search buttons' },
        { size: '18px', text: 'Section headings' },
        { size: '20px', text: 'Property names' },
        { size: '24px', text: 'Page titles' },
        { size: '32px', text: 'Main headlines' }
      ]
    }
  },
  {
    id: '19',
    title: 'McCafe Website',
    description: 'Coffee shop website with online ordering',
    imageUrl: '/images/mccafe.png',
    category: 'Development',
    projectType: 'Web Application',
    technologies: ['React', 'Online Ordering', 'Menu Management', 'Payment System'],
    problem: 'Create a coffee shop website with online ordering capabilities',
    process: 'Restaurant UX design → Frontend development → Ordering system → Payment integration',
    details: 'Developed a coffee shop website with online ordering, menu management, and payment processing features.',
    images: ['/images/mccafe.png'],
    role: 'ui-ux-developer',
    colors: [
      { name: 'Primary Brown', hex: '#92400E' },
      { name: 'Secondary Cream', hex: '#FEF3C7' },
      { name: 'Accent Orange', hex: '#F59E0B' },
      { name: 'Success Green', hex: '#10B981' },
      { name: 'Background Warm', hex: '#FEF7F0' },
      { name: 'Text Dark', hex: '#1F2937' }
    ],
    typography: {
      primary: 'Poppins',
      secondary: 'Inter',
      sizes: [
        { size: '14px', text: 'Menu descriptions and details' },
        { size: '16px', text: 'Prices and order buttons' },
        { size: '18px', text: 'Section headings' },
        { size: '20px', text: 'Menu item names' },
        { size: '24px', text: 'Page titles' },
        { size: '32px', text: 'Main headlines' }
      ]
    }
  },
  {
    id: '20',
    title: 'Lyrics Template Design',
    description: 'Music lyrics display template design',
    imageUrl: '/images/lyrics.png',
    category: 'UI/UX Design',
    projectType: 'UI Elements',
    technologies: ['Figma', 'Typography', 'Visual Hierarchy'],
    problem: 'Design an attractive template for displaying song lyrics',
    process: 'Typography research → Visual design → Layout optimization → Accessibility review',
    details: 'Designed an attractive and accessible template for displaying song lyrics with proper typography and visual hierarchy.',
    images: ['/images/lyrics.png'],
    role: 'ui-ux-designer',
    colors: [
      { name: 'Primary Purple', hex: '#8B5CF6' },
      { name: 'Secondary Pink', hex: '#EC4899' },
      { name: 'Accent Blue', hex: '#3B82F6' },
      { name: 'Success Green', hex: '#10B981' },
      { name: 'Background Dark', hex: '#1F2937' },
      { name: 'Text Light', hex: '#F9FAFB' }
    ],
    typography: {
      primary: 'Poppins',
      secondary: 'Inter',
      sizes: [
        { size: '14px', text: 'Lyrics and descriptions' },
        { size: '16px', text: 'Song information and buttons' },
        { size: '18px', text: 'Section headings' },
        { size: '20px', text: 'Song titles' },
        { size: '24px', text: 'Page titles' },
        { size: '32px', text: 'Main headlines' }
      ]
    }
  },
  {
    id: '21',
    title: 'Pet Adoption Platform',
    description: 'Pet adoption and rescue web platform',
    imageUrl: '/images/petcover.png',
    category: 'Development',
    projectType: 'Web Application',
    technologies: ['React', 'Pet Database', 'Adoption System', 'Social Features'],
    problem: 'Build a platform connecting pets with potential adopters',
    process: 'Pet adoption UX research → Frontend development → Database design → Social features',
    details: 'Developed a pet adoption platform with pet profiles, adoption applications, and social sharing features.',
    images: ['/images/pet.png'],
    role: 'ui-ux-developer',
    colors: [
      { name: 'Primary Pink', hex: '#EC4899' },
      { name: 'Secondary Purple', hex: '#8B5CF6' },
      { name: 'Accent Orange', hex: '#F97316' },
      { name: 'Success Green', hex: '#10B981' },
      { name: 'Background Warm', hex: '#FEF7F0' },
      { name: 'Text Dark', hex: '#1F2937' }
    ],
    typography: {
      primary: 'Poppins',
      secondary: 'Inter',
      sizes: [
        { size: '14px', text: 'Pet descriptions and details' },
        { size: '16px', text: 'Adoption info and buttons' },
        { size: '18px', text: 'Section headings' },
        { size: '20px', text: 'Pet names' },
        { size: '24px', text: 'Page titles' },
        { size: '32px', text: 'Main headlines' }
      ]
    }
  },
  {
    id: '23',
    title: 'Travel Agency Website',
    description: 'Comprehensive travel agency web platform',
    imageUrl: '/images/travelcover.png',
    category: 'Development',
    projectType: 'Web Application',
    technologies: ['React', 'Travel Booking', 'Destination Guides', 'Customer Reviews'],
    problem: 'Create a comprehensive travel agency website with booking capabilities',
    process: 'Travel industry research → Frontend development → Booking system → Content management',
    details: 'Developed a comprehensive travel agency website with destination guides, booking system, and customer review features.',
    colors: [
      { name: 'Primary Orange', hex: '#F97316' },
      { name: 'Secondary Green', hex: '#10B981' },
      { name: 'Accent Blue', hex: '#3B82F6' },
      { name: 'Success Green', hex: '#059669' },
      { name: 'Background Warm', hex: '#FEF7F0' },
      { name: 'Text Dark', hex: '#1F2937' }
    ],
    typography: {
      primary: 'Poppins',
      secondary: 'Inter',
      sizes: [
        { size: '14px', text: 'Destination descriptions and details' },
        { size: '16px', text: 'Prices and booking buttons' },
        { size: '18px', text: 'Section headings' },
        { size: '20px', text: 'Destination names' },
        { size: '24px', text: 'Page titles' },
        { size: '32px', text: 'Main headlines' }
      ]
    },
    images: ['/images/travel1.png', '/images/travel2.png'],
    role: 'ui-ux-developer'
  }
];

export default projectsData;
