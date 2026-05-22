import ceoImg from '@/src/assets/ceo.png';
import ctoImg from '@/src/assets/cto.png';

export const siteConfig = {
  name: "H&B Tech",
  logoPrimary: "H&B",
  logoSecondary: "TECH",
  description: "Crafting hybrid apps, modern websites, and SEO strategies that drive growth.",
  contact: {
    email: "hello@hbtech.io",
    phone: "6283879395",
    address: "Coco County Greater Noida W Rd, Vaidpura, Greater Noida, Uttar Pradesh 203207",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  stats: [
    { value: "3+", label: "Projects" },
    { value: "3+", label: "Clients" },
    { value: "4+", label: "Years Experience" },
    { value: "Delivery", label: "India + UAE + Europe + USA" },
  ],
  servicesHero: {
    title: "Our",
    titleGradient: "Services",
    subtitle: "Comprehensive digital solutions for hybrid apps, websites, and search engine visibility.",
  },
  services: [
    {
      title: "Hybrid Mobile Apps",
      description: "Cross-platform applications that work seamlessly on iOS, Android, and web.",
      icon: "mobile",
      features: [
        "React Native & Flutter development",
        "Single codebase for all platforms",
        "Native performance & features",
        "App Store & Play Store deployment"
      ]
    },
    {
      title: "Custom Website Development",
      description: "Modern, responsive websites built with the latest technologies.",
      icon: "code",
      features: [
        "React, Next.js & Vue.js solutions",
        "Headless CMS integration",
        "Progressive Web Apps (PWA)",
        "E-commerce platforms"
      ]
    },
    {
      title: "SEO Optimization",
      description: "Comprehensive SEO strategies to increase organic traffic and rankings.",
      icon: "search",
      features: [
        "Technical SEO audits",
        "On-page & off-page optimization",
        "Keyword research & strategy",
        "Local SEO & Google My Business"
      ]
    },
    {
      title: "WordPress & CMS Solutions",
      description: "Custom WordPress themes and plugins for easy content management.",
      icon: "brain",
      features: [
        "Custom theme development",
        "Plugin customization",
        "WooCommerce integration",
        "Performance optimization"
      ]
    },
    {
      title: "E-commerce Development",
      description: "Full-featured online stores that drive sales and conversions.",
      icon: "cart",
      features: [
        "Shopify & WooCommerce setup",
        "Custom checkout experiences",
        "Payment gateway integration",
        "Inventory management systems"
      ]
    },
    {
      title: "Web Security & Maintenance",
      description: "Keep your website secure, fast, and always up-to-date.",
      icon: "shield",
      features: [
        "SSL certificate installation",
        "Regular security updates",
        "Malware scanning & removal",
        "Automated backups"
      ]
    },
    {
      title: "Content Marketing & Strategy",
      description: "Create compelling content that attracts and converts your target audience.",
      icon: "puzzle",
      features: [
        "Content strategy planning",
        "Blog writing & optimization",
        "Social media integration",
        "Email marketing campaigns"
      ]
    },
    {
      title: "Analytics & Conversion Optimization",
      description: "Data-driven insights to maximize your digital ROI.",
      icon: "cloud",
      features: [
        "Google Analytics setup",
        "Conversion rate optimization",
        "A/B testing & heatmaps",
        "Performance tracking dashboards"
      ]
    }
  ],
  process: {
    title: "Our Process",
    subtitle: "A proven methodology for delivering exceptional results",
    steps: [
      {
        number: "01",
        title: "Discovery",
        description: "We analyze your requirements and business objectives to create a comprehensive strategy."
      },
      {
        number: "02",
        title: "Design",
        description: "Our team crafts detailed technical specifications and system architecture."
      },
      {
        number: "03",
        title: "Development",
        description: "Agile development with continuous integration and regular stakeholder updates."
      },
      {
        number: "04",
        title: "Deployment",
        description: "Seamless launch with comprehensive testing, monitoring, and support."
      }
    ]
  },
  capabilities: [
    {
      title: "Hybrid Applications",
      description: "Cross-platform mobile apps built with React Native and Flutter for iOS, Android, and web.",
      icon: "smartphone"
    },
    {
      title: "Website Development",
      description: "Modern, responsive websites using cutting-edge frameworks like React, Next.js, and Vue.js.",
      icon: "code"
    },
    {
      title: "SEO Optimization",
      description: "Data-driven SEO strategies to boost rankings, organic traffic, and conversions.",
      icon: "search"
    },
    {
      title: "Performance Optimization",
      description: "Lightning-fast load times and Core Web Vitals optimization for better user experience.",
      icon: "zap"
    }
  ],
  techStackData: {
    title: "Technologies We",
    titleGradient: "Excel In",
    categories: [
      { id: "web-mobile", name: "Web/ Mobile" }
    ],
    content: {
      "web-mobile": [
        {
          category: "Web",
          techs: [
            { name: "React Js", icon: "react" },
            { name: "Node.js", icon: "nodejs" },
            { name: "MongoDB", icon: "mongodb" },
            { name: "Express js", icon: "express" },
            { name: "JavaScript", icon: "js" },
            { name: "TypeScript", icon: "ts" },
            { name: "GraphQL", icon: "graphql" },
            { name: "Next.js", icon: "nextjs" },
            { name: "Ruby on rails", icon: "rails" },
            { name: "Redux", icon: "redux" },
            { name: "Solidity", icon: "solidity" },
            { name: "Rust", icon: "rust" },
            { name: "C++", icon: "cpp" },
            { name: "Python", icon: "python" },
            { name: "Go", icon: "go" },
            { name: "C#", icon: "csharp" },
            { name: "SQL", icon: "sql" },
            { name: "NoSQL", icon: "nosql" },
            { name: "Redis", icon: "redis" },
            { name: "Docker", icon: "docker" }
          ]
        },
        {
          category: "Mobile",
          techs: [
            { name: "React Native", icon: "react" },
            { name: "Flutter", icon: "flutter" },
            { name: "Java", icon: "java" },
            { name: "Kotlin", icon: "kotlin" },
            { name: "Objective-C", icon: "objc" },
            { name: "Swift", icon: "swift" }
          ]
        }
      ]
    }
  },
  pocData: {
    title: "POC",
    description: "During this phase, we create a preliminary version of your product to demonstrate that the core concept can be implemented practically.",
    helpList: [
      "We evaluate the technical aspects of your idea, identifying potential challenges and solutions.",
      "Our team develops a basic model to showcase the viability of your concept.",
      "We conduct thorough testing to ensure your idea can be successfully developed and scaled."
    ],
    deliveryTime: "2-6 weeks"
  },
  engagementModels: {
    subtitle: "Custom-fit Engagements - Hire Our Expert Teams",
    title: "Your Project, Your Rules!",
    description: "H&B Tech provides adaptable engagement models for digital projects, tailored to your needs. Choose from hourly consulting, fixed-price projects, or dedicated teams to ensure your project is a success.",
    models: [
      {
        title: "Hourly Engagement",
        description: "For projects requiring specialized skills on a short-term basis, our hourly engagement model is the perfect fit. Hire our experts by the hour and gain access to top-tier talent without long-term commitments.",
        points: ["Hourly engagement", "Specialized tasks", "Consulting and advisory services"]
      },
      {
        title: "Fixed-Cost Engagement",
        description: "When you have a clearly defined project scope and budget, our fixed-cost engagement model offers predictability and peace of mind. We deliver high-quality solutions within the agreed timeline and budget.",
        points: ["Well-defined projects", "Budget-conscious clients", "Projects with fixed timelines"]
      },
      {
        title: "Dedicated Team Engagement",
        description: "For ongoing projects or larger initiatives, our dedicated team model provides a full project squad at your disposal. This team works exclusively on your project, ensuring seamless collaboration.",
        points: ["Long-term projects", "Complex and large-scale initiatives", "Dedicated and cohesive team"]
      }
    ]
  },
  industries: {
    title: "Industries We",
    titleGradient: "Transform",
    list: [
      { name: "Oil & Energy", icon: "energy" },
      { name: "Sustainability", icon: "sustainability" },
      { name: "Environment", icon: "environment" },
      { name: "Real Estate", icon: "real-estate" },
      { name: "Supply Chain", icon: "supply-chain" },
      { name: "Governance", icon: "governance" },
      { name: "Gaming", icon: "gaming" },
      { name: "Ecommerce", icon: "ecommerce" },
      { name: "Fintech", icon: "fintech" },
      { name: "Healthcare", icon: "healthcare" },
      { name: "Logistic", icon: "logistic" }
    ]
  },
  hero: {
    badge: "Innovating Since 2022",
    titlePrimary: "Building",
    titleGradient: "Digital Experiences",
    titleSecondary: "That Convert",
    description: "We specialize in hybrid applications, modern websites, and SEO optimization to grow your business online.",
  },
  cta: {
    title: "Ready to Transform Your Business?",
    subtitle: "Let's discuss how our technology solutions can accelerate your growth.",
    buttonText: "Get Started",
  },
  servicesCTA: {
    title: "Let's Build Something Amazing",
    subtitle: "Ready to discuss your project? Our team is here to help.",
    buttonText: "Schedule a Consultation",
  },
  about: {
    hero: {
      title: "About",
      titleGradient: "H&B Tech",
      subtitle: "We're a team of developers, designers, and SEO specialists passionate about creating digital experiences that grow businesses.",
    },
    story: {
      title: "Our Story",
      paragraphs: [
        "Founded in 2021 by two mobile developers with a passion for creating seamless user experiences, H&B Tech has evolved from a boutique app agency to a full-service digital studio specializing in hybrid applications, modern websites, and SEO optimization.",
        "Our journey began with a simple goal: build once, deploy everywhere. We pioneered hybrid app development in our region, delivering cross-platform solutions that save time and budget without compromising quality. Today, we're a 5-year-old company that has successfully delivered over 15+ projects and expanded to include cutting-edge web development and proven SEO strategies.",
        "What sets us apart is our holistic approach. We don't just build beautiful apps and websites—we ensure they're discoverable, fast, and conversion-optimized. Our team combines technical expertise with marketing savvy to deliver digital solutions that actually move the needle for your business."
      ]
    },
    values: {
      title: "Our Values",
      subtitle: "The principles that guide our work",
      items: [
        { title: "Innovation First", description: "We stay ahead of the curve, constantly exploring emerging technologies to deliver cutting-edge solutions.", icon: "zap" },
        { title: "Client Success", description: "Your success is our success. We're committed to delivering measurable business outcomes.", icon: "users" },
        { title: "Excellence", description: "We maintain the highest standards in code quality, security, and performance.", icon: "target" },
        { title: "Integrity", description: "Transparency, honesty, and ethical practices guide everything we do.", icon: "award" }
      ]
    },
    journey: {
      title: "Our Journey",
      subtitle: "Key milestones in our growth",
      milestones: [
        { year: "2021", description: "Founded - First hybrid app launched" },
        { year: "2024", description: "Expanded services to full-stack web development & SEO" },
        { year: "2026", description: "15+ projects delivered" }
      ]
    },
    leadership: {
      title: "Leadership Team",
      subtitle: "Meet the experts driving our vision forward",
      members: [
        { 
          name: "Harshita Joshi", 
          role: "CEO, Founder & Operational Head", 
          description: "Visionary leader driving the strategic direction and daily operations of H&B Tech.", 
          image: ceoImg,
          socials: {
            linkedin: "https://www.linkedin.com/in/harshita-joshi-881124216/?skipRedirect=true"
          }
        },
        { 
          name: "Bharat Joshi", 
          role: "CTO, Co-founder & Tech Head", 
          description: "Technical powerhouse spearheading architecture and development of all core products.", 
          image: ctoImg,
          socials: {
            linkedin: "https://www.linkedin.com/in/bharat-joshi-8358391b0",
            twitter: "https://x.com/joshibharat469",
            github: "https://github.com/bharat469"
          }
        }
      ]
    }
  },
  footer: {
    copyright: `© ${new Date().getFullYear()} H&B Tech. All rights reserved.`,
  }
};
