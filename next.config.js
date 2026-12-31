const { deserialize } = require('mongodb');

const isProd = process.env.NODE_ENV == 'production';
const nextConfig = {
  assetPrefix: isProd ? 'https://d32and0ii3b8oy.cloudfront.net/' : undefined,
  eslint: {
    ignoreDuringBuilds: true,
  },
  experimental: {
    optimizePackageImports: [
      'react-phone-input-2',
      'react-icons',
      'swiper',
      'mongodb',
      'typed.js',
    ],

    // nextScriptWorkers: true,
  },

  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'd32and0ii3b8oy.cloudfront.net',
        pathname: '**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return [
      // the rest of the client's redirect plan (approved 1 Jan 2027): retired Full Stack, master's and Cloud pages, dead ad links
      {
        source: '/datascience/usa/masters-degree-in-data-science-in-usa',
        destination: '/datascience/usa/data-science-course-training-in-usa',
        permanent: true,
      },
      {
        source: '/fullstack/bangalore/full-stack-software-developer-course-in-bangalore',
        destination: '/artificial-intelligence/forward-deployed-engineer-course-in-bangalore',
        permanent: true,
      },
      {
        source: '/fullstack/chennai/full-stack-software-developer-course-in-chennai',
        destination: '/artificial-intelligence/forward-deployed-engineer-course-in-chennai',
        permanent: true,
      },
      {
        source: '/fullstack/delhi/full-stack-software-developer-course-in-delhi',
        destination: '/artificial-intelligence/forward-deployed-engineer-course-in-delhi',
        permanent: true,
      },
      {
        source: '/fullstack/hyderabad/full-stack-software-developer-course-in-hyderabad',
        destination: '/artificial-intelligence/forward-deployed-engineer-course-in-hyderabad',
        permanent: true,
      },
      {
        source: '/fullstack/pune/full-stack-software-developer-course-in-pune',
        destination: '/artificial-intelligence/forward-deployed-engineer-course-in-pune',
        permanent: true,
      },
      {
        source: '/fullstack/mumbai/full-stack-software-developer-course-in-mumbai',
        destination: '/datascience/mumbai/artificial-intelligence-ai-course-training-mumbai',
        permanent: true,
      },
      {
        source: '/fullstack/dubai/full-stack-software-developer-course-in-dubai',
        destination: '/datascience/dubai/artificial-intelligence-ai-course-training-dubai',
        permanent: true,
      },
      {
        source: '/fullstack/canada/full-stack-software-developer-course-in-canada',
        destination: '/datascience/canada/artificial-intelligence-ai-course-training-canada',
        permanent: true,
      },
      {
        source: '/cloud-and-devops/cloud-and-devops-engineering-masters',
        destination: '/cloud-and-devops/ai-powered-cloud-devops-masters-certification',
        permanent: true,
      },
      {
        source: '/fullstack/fssd-s2',
        destination: '/artificial-intelligence/forward-deployed-engineer-course',
        permanent: true,
      },
      {
        source: '/cloud-and-devops/s2-cloud-computing-and-devOps-certification-program',
        destination: '/cloud-and-devops/ai-powered-cloud-devops-masters-certification',
        permanent: true,
      },
      {
        source: '/cloud-and-devops/cloud-computing-and-devops-for-system-administratorshttps\\:/www.learnbay.co/cloud-and-devops/cloud-computing-and-devops-for-system-administrators',
        destination: '/cloud-and-devops/cloud-computing-and-devops-for-system-administrators',
        permanent: true,
      },
      {
        source: '/cloud-and-devops',
        destination: '/cloud-and-devops/ai-powered-cloud-devops-masters-certification',
        permanent: true,
      },
      {
        source: '/artificial-intelligence/s2-generative-ai-course-for-fullstack-professionals',
        destination: '/artificial-intelligence/genai-software-developers',
        permanent: true,
      },
      {
        source: '/cloud&devops/s2-cloud-computing-and-devOps-certification-program',
        destination: '/cloud-and-devops/ai-powered-cloud-devops-masters-certification',
        permanent: true,
      },
      // the 2027 program pages (client's redirect plan, branch A2P2-31-Dec, 31 Dec 2026): review addresses and retired
      // course pages, each straight to its final page
      {
        source: '/ai-engineering-master-program-2027',
        destination: '/ai-engineering-master-program',
        permanent: true,
      },
      {
        source: '/datascience/advance-data-science-certification-courses-2027',
        destination: '/datascience/advance-data-science-certification-courses',
        permanent: true,
      },
      {
        source: '/datascience/data-science-and-ai-master-certification-program-2027',
        destination: '/datascience/data-science-and-ai-master-certification-program',
        permanent: true,
      },
      {
        source: '/artificial-intelligence/generative-ai-analytics-course-2027',
        destination: '/artificial-intelligence/generative-ai-analytics-course',
        permanent: true,
      },
      {
        source: '/genai-and-agentic-ai-master-program-2027',
        destination: '/genai-and-agentic-ai-master-program',
        permanent: true,
      },
      {
        source: '/genai-agentic-ai-managers-leaders-2027',
        destination: '/genai-agentic-ai-managers-leaders',
        permanent: true,
      },
      {
        source: '/artificial-intelligence/applied-ai-practitioner-program-v3',
        destination: '/artificial-intelligence/applied-ai-practitioner-program',
        permanent: true,
      },
      {
        source: '/datascience/hr-analytics-2027',
        destination: '/ai-course-for-hr-professionals',
        permanent: true,
      },
      {
        source: '/datascience/marketing-analytics-2027',
        destination: '/ai-course-for-marketing-professionals',
        permanent: true,
      },
      {
        source: '/datascience/data-science-for-bfsi-professional-2027',
        destination: '/ai-course-for-bfsi-professionals',
        permanent: true,
      },
      {
        source: '/artificial-intelligence/ai-for-healthcare-professionals-2027',
        destination: '/ai-course-for-healthcare-professionals',
        permanent: true,
      },
      {
        source: '/artificial-intelligence/applied-ai-practitioner-program-2027',
        destination: '/ai-course-for-manufacturing-and-supply-chain',
        permanent: true,
      },
      {
        source: '/advanced-cyber-security-course-training-2027',
        destination: '/ai-security-and-governance-course',
        permanent: true,
      },
      {
        source: '/artificial-intelligence/applied-ai-practitioner-program-v2',
        destination: '/artificial-intelligence/applied-ai-practitioner-program',
        permanent: true,
      },
      {
        source: '/artificial-intelligence/sde-master-program-genai-agentic-ai',
        destination: '/ai-engineering-master-program',
        permanent: true,
      },
      {
        source: '/datascience/hr-analytics',
        destination: '/ai-course-for-hr-professionals',
        permanent: true,
      },
      {
        source: '/datascience/marketing-analytics',
        destination: '/ai-course-for-marketing-professionals',
        permanent: true,
      },
      {
        source: '/datascience/data-science-for-bfsi-professional',
        destination: '/ai-course-for-bfsi-professionals',
        permanent: true,
      },
      {
        source: '/advanced-cyber-security-course-training',
        destination: '/ai-security-and-governance-course',
        permanent: true,
      },
      {
        source: '/datascience/data-science-and-ai-masters-in-cs',
        destination: '/datascience/data-science-and-ai-master-certification-program',
        permanent: true,
      },
      {
        source: '/datascience/germany/master-degree-in-data-science-in-germany',
        destination: '/datascience/data-science-and-ai-master-certification-program',
        permanent: true,
      },
      {
        source: '/datascience/australia/masters-degree-in-data-science-in-australia',
        destination: '/datascience/data-science-and-ai-master-certification-program',
        permanent: true,
      },
      {
        source: '/fullstack/dsa-system-design',
        destination: '/ai-engineering-master-program',
        permanent: true,
      },
      {
        source: '/datascience/executive-program-in-data-science-and-ai-by-iit-guwahati-generic',
        destination: '/datascience/data-science-and-ai-master-certification-program',
        permanent: true,
      },
      {
        source: '/data-science-genai-program',
        destination: '/datascience/data-science-and-ai-master-certification-program',
        permanent: true,
      },
      {
        source: '/datascience/data-science-certification-courses',
        destination: '/datascience/data-science-and-ai-master-certification-program',
        permanent: true,
      },
      {
        source: '/datascience/data-science-ai-for-managers',
        destination: '/genai-agentic-ai-managers-leaders',
        permanent: true,
      },
      {
        source: '/datascience/vietnam/data-science-course-training-in-vietnam/vi',
        destination: '/datascience/data-science-and-ai-master-certification-program',
        permanent: true,
      },
      {
        source: '/datascience/s2-data-science-generic',
        destination: '/datascience/data-science-and-ai-master-certification-program',
        permanent: true,
      },
      {
        source: '/s2-data-science-program-generic',
        destination: '/datascience/data-science-and-ai-master-certification-program',
        permanent: true,
      },
      {
        source: '/datascience/s2-data-analytics-generic',
        destination: '/artificial-intelligence/generative-ai-analytics-course',
        permanent: true,
      },
      {
        source: '/s2-data-analytics',
        destination: '/artificial-intelligence/generative-ai-analytics-course',
        permanent: true,
      },
      {
        source: '/datascience/s2-business-analytics-generic',
        destination: '/artificial-intelligence/generative-ai-analytics-course',
        permanent: true,
      },
      {
        source: '/datascience/s2-artificial-intelligence-generic',
        destination: '/ai-engineering-master-program',
        permanent: true,
      },
      {
        source: '/artificial-intelligence/s2-generative-ai-course-for-data-science-professionals',
        destination: '/datascience/advance-data-science-certification-courses',
        permanent: true,
      },
      {
        source: '/fullstack/s2-dsa-and-system-design',
        destination: '/ai-engineering-master-program',
        permanent: true,
      },
      {
        source: '/datascience/s2-hr-analytics',
        destination: '/ai-course-for-hr-professionals',
        permanent: true,
      },
      {
        source: '/datascience/s2-marketing-analytics',
        destination: '/ai-course-for-marketing-professionals',
        permanent: true,
      },
      {
        source: '/genai-and-agentic-ai-master-program-v2',
        destination: '/genai-and-agentic-ai-master-program',
        permanent: true,
      },
      {
        source: '/genai-and-agentic-ai-master-program-v3',
        destination: '/genai-and-agentic-ai-master-program',
        permanent: true,
      },
      {
        source: '/genai-and-agentic-ai-master-program-v4',
        destination: '/genai-and-agentic-ai-master-program',
        permanent: true,
      },
      {
        source: '/datascience/bangalore/forward-deployed-engineer-course-in-bangalore',
        destination: '/artificial-intelligence/forward-deployed-engineer-course-in-bangalore',
        permanent: true,
      },
      // release 2026-12-11 (base): duplicate India AI blog, one URL owns "best AI courses in India" (client approved the
      // course-city plan, 9 Dec 2026)
      {
        source: '/blogs/best-ai-courses-in-india',
        destination: '/blogs/best-ai-courses-in-india-compared',
        permanent: true,
      },
      // the two GenAI skills blogs covered one topic: the practitioners blog's content now lives in the to-get-hired
      // blog (course-city plan 3.1 #12, client approval 9 Dec 2026)
      {
        source: '/blogs/top-generative-ai-skills-for-genai-practitioners',
        destination: '/blogs/top-generative-ai-skills-to-get-hired',
        permanent: true,
      },
      {
        source: '/reviews-old',
        destination: '/reviews',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/data-science-training-in-bangalore',
        destination:
          '/datascience/bangalore/data-science-course-training-in-bangalore',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source:
          '/data-science-course/data-science-online-training-in-bangalore',
        destination:
          '/datascience/bangalore/data-science-course-training-in-bangalore',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/data-science-course-online-in-bangalore',
        destination:
          '/datascience/bangalore/data-science-course-training-in-bangalore',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/data-science-course-in-bangalore',
        destination:
          '/datascience/bangalore/data-science-course-training-in-bangalore',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/machine-learning-course-in-bangalore',
        destination:
          '/datascience/bangalore/machine-learning-course-training-in-bangalore',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source:
          '/data-science-course/machine-learning-course-online-in-bangalore',
        destination:
          '/datascience/bangalore/machine-learning-course-training-in-bangalore',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source:
          '/data-science-course/machine-learning-online-training-in-bangalore',
        destination:
          '/datascience/bangalore/machine-learning-course-training-in-bangalore',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source:
          '/data-science-course/machine-learning-course-training-in-bangalore',
        destination:
          '/datascience/bangalore/machine-learning-course-training-in-bangalore',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/data-analytics-course-in-bangalore',
        destination:
          '/datascience/bangalore/data-analytics-course-training-in-bangalore',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/data-analytics-training-in-bangalore',
        destination:
          '/datascience/bangalore/data-analytics-course-training-in-bangalore',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source:
          '/data-science-course/data-analytics-course-online-in-bangalore',
        destination:
          '/datascience/bangalore/data-analytics-course-training-in-bangalore',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/business-analytics-course-in-bangalore',
        destination:
          '/datascience/bangalore/business-analytics-course-training-in-bangalore',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/business-analytics-training-in-bangalore',
        destination:
          '/datascience/bangalore/business-analytics-course-training-in-bangalore',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source:
          '/data-science-course/artificial-intelligence-course-in-bangalore',
        destination:
          '/datascience/bangalore/artificial-intelligence-ai-course-training-bangalore',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source:
          '/data-science-course/artificial-intelligence-course-online-in-bangalore',
        destination:
          '/datascience/bangalore/artificial-intelligence-ai-course-training-bangalore',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source:
          '/data-science-course/artificial-intelligence-online-training-in-bangalore',
        destination:
          '/datascience/bangalore/artificial-intelligence-ai-course-training-bangalore',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source:
          '/data-science-course/artificial-intelligence-training-in-bangalore',
        destination:
          '/datascience/bangalore/artificial-intelligence-ai-course-training-bangalore',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/data-science-course-in-pune',
        destination: '/datascience/pune/data-science-course-training-in-pune',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/machine-learning-course-in-pune',
        destination:
          '/datascience/pune/machine-learning-course-training-in-pune',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/data-analytics-course-in-pune',
        destination: '/datascience/pune/data-analytics-course-training-in-pune',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/business-analytics-course-in-pune',
        destination:
          '/datascience/pune/business-analytics-course-training-in-pune',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/data-science-course-in-delhi',
        destination: '/datascience/delhi/data-science-course-training-in-delhi',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/machine-learning-course-in-delhi',
        destination:
          '/datascience/delhi/machine-learning-course-training-in-delhi',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/data-analytics-course-in-delhi',
        destination:
          '/datascience/delhi/data-analytics-course-training-in-delhi',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/business-analytics-course-in-delhi',
        destination:
          '/datascience/delhi/business-analytics-course-training-in-delhi',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/artificial-intelligence-course-in-delhi',
        destination:
          '/datascience/delhi/artificial-intelligence-ai-course-training-delhi',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source:
          '/data-science-course/artificial-intelligence-course-in-chennai',
        destination:
          '/datascience/chennai/artificial-intelligence-ai-course-training-chennai',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/data-science-certification-in-mumbai',
        destination:
          '/datascience/mumbai/data-science-course-training-in-mumbai',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/artificial-intelligence-course-in-mumbai',
        destination:
          '/datascience/mumbai/artificial-intelligence-ai-course-training-mumbai',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/data-analytics-course-in-mumbai',
        destination:
          '/datascience/mumbai/data-analytics-course-training-in-mumbai',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/data-science-courses-in-hyderabad',
        destination:
          '/datascience/hyderabad/data-science-course-training-in-hyderabad',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/data-science-training-in-hyderabad',
        destination:
          '/datascience/hyderabad/data-science-course-training-in-hyderabad',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/machine-learning-course-in-hyderabad',
        destination:
          '/datascience/hyderabad/machine-learning-course-training-in-hyderabad',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/data-analytics-course-in-hyderabad',
        destination:
          '/datascience/hyderabad/data-analytics-course-training-in-hyderabad',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/data-analytics-course-in-hyderabad-2',
        destination:
          '/datascience/hyderabad/data-analytics-course-training-in-hyderabad',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source:
          '/data-science-course/business-analytics-online-course-in-hyderabad',
        destination:
          '/datascience/hyderabad/business-analytics-course-training-in-hyderabad',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source:
          '/data-science-course/artificial-intelligence-course-in-hyderabad',
        destination:
          '/datascience/hyderabad/artificial-intelligence-ai-course-training-hyderabad',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/data-science-course-in-canada',
        destination:
          '/datascience/canada/data-science-course-training-in-canada',
        permanent: true,
      },
      {
        // this will match `/english(default)/something` being requested
        source: '/data-science-course/data-analytics-course-in-canada',
        destination:
          '/datascience/canada/data-analytics-course-training-in-canada',
        permanent: true,
      },
      {
        source: '/data-science-course',
        destination: '/data-science-courses',
        permanent: true,
      },
      {
        source: '/data-science-course/machine-learning-course-in-dubai',
        destination:
          '/datascience/dubai/machine-learning-course-training-in-dubai',
        permanent: true,
      },
      {
        source: '/data-science-course/data-analytics-course-in-dubai-uae',
        destination:
          '/datascience/dubai/data-analytics-course-training-in-dubai',
        permanent: true,
      },

      {
        source: '/data-science-course/business-analytics-course-in-dubai',
        destination:
          '/datascience/dubai/business-analytics-course-training-in-dubai',
        permanent: true,
      },
      {
        source: '/data-science-course/artificial-intelligence-course-in-dubai',
        destination:
          '/datascience/dubai/artificial-intelligence-ai-course-training-dubai',
        permanent: true,
      },
      {
        source: '/data-science-course/data-science-courses-in-chennai',
        destination:
          '/datascience/chennai/data-science-course-training-in-chennai',
        permanent: true,
      },
      {
        source: '/data-science-course/data-science-certification-courses',
        destination: '/data-science-courses',
        permanent: true,
      },
      {
        source:
          '/data-science-course/advance-data-science-certification-courses',
        destination: '/datascience/advance-data-science-certification-courses',
        permanent: true,
      },
      {
        source:
          '/data-science-course/artificial-intelligence-certification-course',
        destination:
          '/datascience/artificial-intelligence-certification-course',
        permanent: true,
      },
      {
        source: '/data-science-course/data-science-ai-for-managers',
        destination: '/genai-agentic-ai-managers-leaders',
        permanent: true,
      },

      {
        source: '/data-science-course/data-science-certification-courses',
        destination: '/data-science-courses',
        permanent: true,
      },
      {
        source:
          '/data-science-course/data-analytics-business-analytics-programs-for-professionals',
        destination: '/datascience/data-analytics-certification-course',
        permanent: true,
      },
      {
        source:
          '/data-science-course/top-data-science-certifications-in-2022-exclusive-to-banking-professionals',
        destination:
          'https://blog.learnbay.co/top-data-science-certifications-in-2022-exclusive-to-banking-professionals',
        permanent: true,
      },
      {
        source:
          '/data-science-course/how-does-data-science-promote-project-Managers-to-a-new-perspective-of-success',
        destination:
          'https://blog.learnbay.co/how-does-data-science-promote-project-managers-to-a-new-perspective-of-success',
        permanent: true,
      },
      {
        source: '/data-science-course/know-the-top-10-data-science-trends-2022',
        destination:
          'https://blog.learnbay.co/know-the-top-10-data-science-trends-2022',
        permanent: true,
      },
      {
        source:
          '/data-science-course/how-to-build-a-rewarding-career-as-a-healthcare-data-scientist',
        destination:
          'https://blog.learnbay.co/how-to-build-a-rewarding-career-as-a-healthcare-data-scientist',
        permanent: true,
      },
      {
        source:
          '/data-science-course/how-data-analytics-can-fast-track-your-e-commerce-retail-and-supply-chain-career',
        destination:
          'https://blog.learnbay.co/how-data-analytics-can-fast-track-your-e-commerce-retail-and-supply-chain-career',
        permanent: true,
      },
      {
        source:
          '/data-science-course/banking-finance-services-insurance-sector-know-how-to-achieve-the-most-lucrative-salary-package',
        destination:
          'https://blog.learnbay.co/banking-finance-services-insurance-sector-know-how-to-achieve-the-most-lucrative-salary-package',
        permanent: true,
      },
      {
        source:
          '/data-science-course/marketing-sales-and-hr-is-being-a-data-scientist-the-only-hope',
        destination:
          'https://blog.learnbay.co/marketing-sales-and-hr-is-being-a-data-scientist-the-only-hope',
        permanent: true,
      },
      {
        source:
          '/data-science-course/media-hospitality-and-transportation-know-how-data-science-will-help-you-to-survive',
        destination:
          'https://blog.learnbay.co/media-hospitality-and-transportation-know-how-data-science-will-help-you-to-survive',
        permanent: true,
      },
      {
        source:
          '/data-science-course/data-science-jobs-the-busting-ways-to-secure-attractive-packages-in-health-care',
        destination:
          'https://blog.learnbay.co/data-science-jobs-the-busting-ways-to-secure-attractive-packages-in-health-care',
        permanent: true,
      },
      {
        source:
          '/data-science-course/how-to-make-a-rewarding-career-in-the-energy-oil-and-gas-domain-as-a-data-scientist',
        destination:
          'https://blog.learnbay.co/how-to-make-a-rewarding-career-in-the-energy-oil-and-gas-domain-as-a-data-scientist',
        permanent: true,
      },
      {
        source:
          '/data-science-course/nlp-and-deep-learning-for-data-scientists',
        destination:
          'https://blog.learnbay.co/nlp-and-deep-learning-for-data-scientists',
        permanent: true,
      },
      {
        source:
          '/data-science-course/method-overriding-in-python-of-data-science-everything-you-need-to-know',
        destination:
          'https://blog.learnbay.co/method-overriding-in-python-of-data-science-everything-you-need-to-know',
        permanent: true,
      },
      {
        source:
          '/data-science-course/different-job-roles-after-a-data-science-course',
        destination:
          'https://blog.learnbay.co/different-job-roles-after-a-data-science-course',
        permanent: true,
      },
      {
        source:
          '/data-science-course/clustering-data-science-unsupervised-learning',
        destination:
          'https://blog.learnbay.co/clustering-data-science-unsupervised-learning',
        permanent: true,
      },
      {
        source:
          '/data-science-course/Introduction to Simple Linear Regression in Machine Learning',
        destination:
          'https://blog.learnbay.co/Introduction to Simple Linear Regression in Machine Learning',
        permanent: true,
      },
      {
        source:
          '/data-science-course/know-the-best-strategy-to-find-the-right-data-science-job-in-delhi',
        destination:
          'https://blog.learnbay.co/know-the-best-strategy-to-find-the-right-data-science-job-in-delhi',
        permanent: true,
      },
      {
        source:
          '/data-science-course/investing-3-lakhs-on-data-science-certification-course-does-it-really-worth',
        destination:
          'https://blog.learnbay.co/investing-3-lakhs-on-data-science-certification-course-does-it-really-worth',
        permanent: true,
      },
      {
        source: '/data-science-course/data-science-for-working-professionals',
        destination:
          'https://blog.learnbay.co/data-science-for-working-professionals',
        permanent: true,
      },
      {
        source:
          '/data-science-course/regression-techniques-in-machine-learning',
        destination:
          'https://blog.learnbay.co/regression-techniques-in-machine-learning',
        permanent: true,
      },
      {
        source:
          '/data-science-course/top-50-interview-questions-of-machine-learning',
        destination:
          'https://blog.learnbay.co/top-50-interview-questions-of-machine-learning',
        permanent: true,
      },
      {
        source: '/data-science-course/top-50-interview-question-on-statistics',
        destination:
          'https://blog.learnbay.co/top-50-interview-question-on-statistics',
        permanent: true,
      },
      {
        source: '/data-science-course/Model vs Algorithm in ML',
        destination: 'https://blog.learnbay.co/Model vs Algorithm in ML',
        permanent: true,
      },
      {
        source: '/data-science-course/introduction-to-python-programming',
        destination:
          'https://blog.learnbay.co/introduction-to-python-programming',
        permanent: true,
      },
      {
        source:
          '/data-science-course/win-this-covid-19-with-data-science-course',
        destination:
          'https://blog.learnbay.co/win-this-covid-19-with-data-science-course',
        permanent: true,
      },
      {
        source: '/data-science-course/text-stemming-in-nlp',
        destination: 'https://blog.learnbay.co/text-stemming-in-nlp',
        permanent: true,
      },
      {
        source: '/data-science-course/gaussian-and-normal-distribution',
        destination:
          'https://blog.learnbay.co/gaussian-and-normal-distribution',
        permanent: true,
      },
      {
        source:
          '/data-science-course/what-is-supervised-and-unsupervised-learning-in-machine-learning',
        destination:
          'https://blog.learnbay.co/what-is-supervised-and-unsupervised-learning-in-machine-learning',
        permanent: true,
      },
      {
        source: '/data-science-course/gradient-descent-for-machine-learning',
        destination:
          'https://blog.learnbay.co/gradient-descent-for-machine-learning',
        permanent: true,
      },
      {
        source: '/data-science-course/xgboost-classifier',
        destination: 'https://blog.learnbay.co/xgboost-classifier',
        permanent: true,
      },
      {
        source: '/data-science-course/data-science-at-intern-level',
        destination: 'https://blog.learnbay.co/data-science-at-intern-level',
        permanent: true,
      },
      {
        source:
          '/data-science-course/exploratory-data-analysis-on-iris-dataset',
        destination:
          'https://blog.learnbay.co/exploratory-data-analysis-on-iris-dataset',
        permanent: true,
      },
      {
        source: '/data-science-course/linear-regression-in-machine-learning',
        destination:
          'https://blog.learnbay.co/linear-regression-in-machine-learning',
        permanent: true,
      },
      {
        source: '/data-science-course/random-forest-model-rfm',
        destination: 'https://blog.learnbay.co/random-forest-model-rfm',
        permanent: true,
      },
      {
        source: '/data-science-course/why-you-need-data-science',
        destination: 'https://blog.learnbay.co/why-you-need-data-science',
        permanent: true,
      },
      {
        source:
          '/data-science-course/human-activity-recognition-with-smart-phone',
        destination:
          'https://blog.learnbay.co/human-activity-recognition-with-smart-phone',
        permanent: true,
      },
      {
        source: '/data-science-course/young-data-scientists',
        destination: 'https://blog.learnbay.co/young-data-scientists',
        permanent: true,
      },
      {
        source: '/data-science-course/decision-tree',
        destination: 'https://blog.learnbay.co/decision-tree',
        permanent: true,
      },
      {
        source: '/data-science-course/support-vector-machines',
        destination: 'https://blog.learnbay.co/support-vector-machines',
        permanent: true,
      },
      {
        source: '/data-science-course/data-preprocessing',
        destination: 'https://blog.learnbay.co/data-preprocessing',
        permanent: true,
      },
      {
        source:
          '/data-science-course/different-jobs-opportunities-of-data-science',
        destination:
          'https://blog.learnbay.co/different-jobs-opportunities-of-data-science',
        permanent: true,
      },
      {
        source:
          '/data-science-course/you-could-be-a-pro-in-data-science-by-self-assisting-data-scientist',
        destination:
          'https://blog.learnbay.co/you-could-be-a-pro-in-data-science-by-self-assisting-data-scientist',
        permanent: true,
      },
      {
        source:
          '/data-science-course/differentiating-data-scientist-and-data-analyst',
        destination:
          'https://blog.learnbay.co/differentiating-data-scientist-and-data-analyst',
        permanent: true,
      },
      {
        source: '/data-science-course/customer-experience-enhancement-in-banks',
        destination:
          'https://blog.learnbay.co/customer-experience-enhancement-in-banks',
        permanent: true,
      },
      {
        source:
          '/data-science-course/future-of-education-in-hands-of-machine-learning',
        destination:
          'https://blog.learnbay.co/future-of-education-in-hands-of-machine-learning',
        permanent: true,
      },
      {
        source:
          '/data-science-course/practice-of-intelligence-with-help-of-artificial-intelligence-in-academics',
        destination:
          'https://blog.learnbay.co/practice-of-intelligence-with-help-of-artificial-intelligence-in-academics',
        permanent: true,
      },
      {
        source: '/data-science-course/necessity-of-machine-learning-in-retail',
        destination:
          'https://blog.learnbay.co/necessity-of-machine-learning-in-retail',
        permanent: true,
      },
      {
        source: '/data-science-course/artificial-intelligence-in-e-commerce',
        destination:
          'https://blog.learnbay.co/artificial-intelligence-in-e-commerce',
        permanent: true,
      },
      {
        source:
          '/data-science-course/reliable-sources-to-understand-about-data-science',
        destination:
          'https://blog.learnbay.co/reliable-sources-to-understand-about-data-science',
        permanent: true,
      },
      {
        source: '/data-science-course/evolution-of-data-science-in-india',
        destination:
          'https://blog.learnbay.co/evolution-of-data-science-in-india',
        permanent: true,
      },
      {
        source: '/data-science-course/data-science-certification-courses',
        destination: '/data-science-courses',
        permanent: true,
      },
      {
        source: '/data-science-course/business-analytics-course-in-bangalore',
        destination:
          '/datascience/bangalore/business-analytics-course-training-in-bangalore',
        permanent: true,
      },
      {
        source:
          '/data-science-course/data-analytics-online-training-in-bangalore',
        destination:
          '/datascience/bangalore/data-analytics-course-training-in-bangalore',
        permanent: true,
      },
      {
        source: '/data-science-course/webinar',
        destination: 'https://www.learnbay.co',
        permanent: true,
      },
      {
        source: '/data-science-course/shop',
        destination: 'https://www.learnbay.co',
        permanent: true,
      },
      {
        source: '/data-science-course/contact',
        destination: '/contact-us',
        permanent: true,
      },
      {
        source: '/data-science-course/reviews',
        destination: '/reviews',
        permanent: true,
      },
      {
        source: '/data-science-course/team',
        destination: 'https://www.learnbay.co',
        permanent: true,
      },
      {
        source: '/data-science-course/thank-you',
        destination: '/Thank-you',
        permanent: true,
      },
      {
        source: '/data-science-course/data-science-course-in-dubai-uae',
        destination: '/datascience/dubai/data-science-course-training-in-dubai',
        permanent: true,
      },
      {
        source:
          '/data-science-course/product/data-science-and-ai-certification-freshers',
        destination: '/datascience/advance-data-science-certification-courses',
        permanent: true,
      },

      {
        source: '/data-science-course/data-science-course-online',
        destination: '/genai-agentic-ai-managers-leaders',
        permanent: true,
      },
      {
        source: '/data-science-course/tag/learnbay',
        destination:
          '/datascience/artificial-intelligence-certification-course',
        permanent: true,
      },

      {
        source: '/data-science-course/tag/leanbaybangaluru',
        destination: 'https://www.learnbay.co/',
        permanent: true,
      },
      {
        source: '/data-science-course/tag/statistics',
        destination: 'https://www.learnbay.co/',
        permanent: true,
      },
      {
        source: '/data-science-course/tag/nlp',
        destination: 'https://www.learnbay.co/',
        permanent: true,
      },
      {
        source: '/data-science-course/tag/ai',
        destination: 'https://www.learnbay.co/',
        permanent: true,
      },
      {
        source: '/data-science-course/tag/lemmatization',
        destination: 'https://www.learnbay.co/',
        permanent: true,
      },
      {
        source: '/data-science-course/tag/css',
        destination: 'https://www.learnbay.co/',
        permanent: true,
      },
      {
        source: '/data-science-course/tag/ibm',
        destination: 'https://www.learnbay.co/',
        permanent: true,
      },
      {
        source: '/data-science-course/category/technology',
        destination: 'https://www.learnbay.co/',
        permanent: true,
      },
      {
        source: '/data-science-course/tag/Learnbay',
        destination: 'https://www.learnbay.co/',
        permanent: true,
      },
      {
        source: '/data-science-course/tag/bangalore',
        destination: 'https://www.learnbay.co/',
        permanent: true,
      },
      {
        source: '/data-science-course/model-vs-algorithm-in-ml',
        destination: 'https://blog.learnbay.co/model-vs-algorithm-in-ml',
        permanent: true,
      },

      {
        source: '/data-analytics-certification-course-generic',
        destination: '/datascience/data-analytics-certification-course',
        permanent: true,
      },

      {
        source: '/data-science-ai-for-managers-generic',
        destination: '/genai-agentic-ai-managers-leaders',
        permanent: true,
      },

      {
        source: '/data-science-ai-masters-program-generic',
        destination:
          '/datascience/data-science-and-ai-master-certification-program',
        permanent: true,
      },

      {
        source: '/data-science-certification-courses-generic',
        destination: '/datascience/advance-data-science-certification-courses',
        permanent: true,
      },

      {
        source: '/advance-data-science-certification-courses-generic',
        destination: '/datascience/advance-data-science-certification-courses',
        permanent: true,
      },
      {
        source: '/advance-data-science-certification-courses',
        destination: '/datascience/advance-data-science-certification-courses',
        permanent: true,
      },
      {
        source: '/artificial-intelligence-certification-course',
        destination:
          '/datascience/artificial-intelligence-certification-course',
        permanent: true,
      },
      {
        source: '/best-data-science-courses-in-india',
        destination: '/datascience/data-science-course-training-in-india',
        permanent: true,
      },
      {
        source: '/business-analytics-certification-course',
        destination: '/datascience/business-analytics-certification-course',
        permanent: true,
      },
      {
        source: '/data-analytics-certification-course',
        destination: '/datascience/data-analytics-certification-course',
        permanent: true,
      },
      {
        source: '/data-science-ai-for-managers',
        destination: '/genai-agentic-ai-managers-leaders',
        permanent: true,
      },
      {
        source: '/data-science-ai-masters-program',
        destination:
          '/datascience/data-science-and-ai-master-certification-program',
        permanent: true,
      },
      {
        source: '/data-science-certification-course',
        destination: '/datascience/data-science-and-ai-master-certification-program',
        permanent: true,
      },
      // {
      //   source: "/data-science-certification-courses",
      //   destination: "/datascience/advance-data-science-certification-courses",
      //   permanent: true,
      // },
      {
        source: '/data-science-course',
        destination: '/data-science-courses',
        permanent: true,
      },
      {
        source: '/data-science-for-bfsi-professional',
        destination: '/ai-course-for-bfsi-professionals',
        permanent: true,
      },
      {
        source: '/hr-analytics',
        destination: '/ai-course-for-hr-professionals',
        permanent: true,
      },
      {
        source: '/marketing-analytics',
        destination: '/ai-course-for-marketing-professionals',
        permanent: true,
      },
      {
        source: '/dsa-system-design',
        destination: '/ai-engineering-master-program',
        permanent: true,
      },
      {
        source: '/full-stack-software-development-program',
        destination: '/artificial-intelligence/forward-deployed-engineer-course',
        permanent: true,
      },

      {
        source:
          '/software-development-program-with-specialization-in-cloud-computing-&-devops',
        destination: 'https://www.learnbay.co',
        permanent: true,
      },
      {
        // As per Ravi Pradhan suggestion
        source: '/full-stack-web-development-program',
        destination:
          '/artificial-intelligence/forward-deployed-engineer-course',
        permanent: true,
      },
      {
        source: '/artificial-intelligence-ai-course-training-bangalore',
        destination:
          '/datascience/bangalore/artificial-intelligence-ai-course-training-bangalore',
        permanent: true,
      },
      {
        source: '/artificial-intelligence-ai-course-training-canada',
        destination:
          '/datascience/canada/artificial-intelligence-ai-course-training-canada',
        permanent: true,
      },
      {
        source: '/artificial-intelligence-ai-course-training-chennai',
        destination:
          '/datascience/chennai/artificial-intelligence-ai-course-training-chennai',
        permanent: true,
      },
      {
        source: '/artificial-intelligence-ai-course-training-delhi',
        destination:
          '/datascience/delhi/artificial-intelligence-ai-course-training-delhi',
        permanent: true,
      },
      {
        source: '/artificial-intelligence-ai-course-training-dubai',
        destination:
          '/datascience/dubai/artificial-intelligence-ai-course-training-dubai',
        permanent: true,
      },
      {
        source: '/artificial-intelligence-ai-course-training-hyderabad',
        destination:
          '/datascience/hyderabad/artificial-intelligence-ai-course-training-hyderabad',
        permanent: true,
      },
      {
        source: '/artificial-intelligence-ai-course-training-mumbai',
        destination:
          '/datascience/mumbai/artificial-intelligence-ai-course-training-mumbai',
        permanent: true,
      },
      {
        source: '/artificial-intelligence-ai-course-training-pune',
        destination:
          '/datascience/pune/artificial-intelligence-ai-course-training-pune',
        permanent: true,
      },
      {
        source: '/business-analytics-course-training-in-bangalore',
        destination:
          '/datascience/bangalore/business-analytics-course-training-in-bangalore',
        permanent: true,
      },
      {
        source: '/business-analytics-course-training-in-canada',
        destination:
          '/datascience/canada/business-analytics-course-training-in-canada',
        permanent: true,
      },
      {
        source: '/business-analytics-course-training-in-chennai',
        destination:
          '/datascience/chennai/business-analytics-course-training-in-chennai',
        permanent: true,
      },
      {
        source: '/business-analytics-course-training-in-delhi',
        destination:
          '/datascience/delhi/business-analytics-course-training-in-delhi',
        permanent: true,
      },
      {
        source: '/business-analytics-course-training-in-dubai',
        destination:
          '/datascience/dubai/business-analytics-course-training-in-dubai',
        permanent: true,
      },
      {
        source: '/business-analytics-course-training-in-hyderabad',
        destination:
          '/datascience/hyderabad/business-analytics-course-training-in-hyderabad',
        permanent: true,
      },
      {
        source: '/business-analytics-course-training-in-mumbai',
        destination:
          '/datascience/mumbai/business-analytics-course-training-in-mumbai',
        permanent: true,
      },
      {
        source: '/business-analytics-course-training-in-pune',
        destination:
          '/datascience/pune/business-analytics-course-training-in-pune',
        permanent: true,
      },
      {
        source: '/data-analytics-course-training-in-bangalore',
        destination:
          '/datascience/bangalore/data-analytics-course-training-in-bangalore',
        permanent: true,
      },
      {
        source: '/data-analytics-course-training-in-canada',
        destination:
          '/datascience/canada/data-analytics-course-training-in-canada',
        permanent: true,
      },
      {
        source: '/data-analytics-course-training-in-chennai',
        destination:
          '/datascience/chennai/data-analytics-course-training-in-chennai',
        permanent: true,
      },
      {
        source: '/data-analytics-course-training-in-delhi',
        destination:
          '/datascience/delhi/data-analytics-course-training-in-delhi',
        permanent: true,
      },
      {
        source: '/data-analytics-course-training-in-dubai',
        destination:
          '/datascience/dubai/data-analytics-course-training-in-dubai',
        permanent: true,
      },
      {
        source: '/data-analytics-course-training-in-hyderabad',
        destination:
          '/datascience/hyderabad/data-analytics-course-training-in-hyderabad',
        permanent: true,
      },
      {
        source: '/data-analytics-course-training-in-mumbai',
        destination:
          '/datascience/mumbai/data-analytics-course-training-in-mumbai',
        permanent: true,
      },
      {
        source: '/data-analytics-course-training-in-pune',
        destination: '/datascience/pune/data-analytics-course-training-in-pune',
        permanent: true,
      },
      {
        source: '/data-science-course-training-in-bangalore',
        destination:
          '/datascience/bangalore/data-science-course-training-in-bangalore',
        permanent: true,
      },
      {
        source: '/data-science-course-training-in-canada',
        destination:
          '/datascience/canada/data-science-course-training-in-canada',
        permanent: true,
      },
      {
        source: '/data-science-course-training-in-chennai',
        destination:
          '/datascience/chennai/data-science-course-training-in-chennai',
        permanent: true,
      },
      {
        source: '/data-science-course-training-in-delhi',
        destination: '/datascience/delhi/data-science-course-training-in-delhi',
        permanent: true,
      },
      {
        source: '/data-science-course-training-in-dubai',
        destination: '/datascience/dubai/data-science-course-training-in-dubai',
        permanent: true,
      },
      {
        source: '/data-science-course-training-in-hyderabad',
        destination:
          '/datascience/hyderabad/data-science-course-training-in-hyderabad',
        permanent: true,
      },
      {
        source: '/data-science-course-training-in-mumbai',
        destination:
          '/datascience/mumbai/data-science-course-training-in-mumbai',
        permanent: true,
      },
      {
        source: '/data-science-course-training-in-pune',
        destination: '/datascience/pune/data-science-course-training-in-pune',
        permanent: true,
      },
      {
        source: '/machine-learning-course-training-in-bangalore',
        destination:
          '/datascience/bangalore/machine-learning-course-training-in-bangalore',
        permanent: true,
      },
      {
        source: '/machine-learning-course-training-in-canada',
        destination:
          '/datascience/canada/machine-learning-course-training-in-canada',
        permanent: true,
      },
      {
        source: '/machine-learning-course-training-in-chennai',
        destination:
          '/datascience/chennai/machine-learning-course-training-in-chennai',
        permanent: true,
      },
      {
        source: '/machine-learning-course-training-in-delhi',
        destination:
          '/datascience/delhi/machine-learning-course-training-in-delhi',
        permanent: true,
      },
      {
        source: '/machine-learning-course-training-in-dubai',
        destination:
          '/datascience/dubai/machine-learning-course-training-in-dubai',
        permanent: true,
      },
      {
        source: '/machine-learning-course-training-in-hyderabad',
        destination:
          '/datascience/hyderabad/machine-learning-course-training-in-hyderabad',
        permanent: true,
      },
      {
        source: '/machine-learning-course-training-in-mumbai',
        destination:
          '/datascience/mumbai/machine-learning-course-training-in-mumbai',
        permanent: true,
      },
      {
        source: '/machine-learning-course-training-in-pune',
        destination:
          '/datascience/pune/machine-learning-course-training-in-pune',
        permanent: true,
      },
      {
        source: '/full-stack-software-developer-course-in-bangalore',
        destination:
          '/artificial-intelligence/forward-deployed-engineer-course-in-bangalore',
        permanent: true,
      },
      {
        source: '/full-stack-software-developer-course-in-canada',
        destination:
          '/datascience/canada/artificial-intelligence-ai-course-training-canada',
        permanent: true,
      },
      {
        source: '/full-stack-software-developer-course-in-chennai',
        destination:
          '/artificial-intelligence/forward-deployed-engineer-course-in-chennai',
        permanent: true,
      },
      {
        source: '/full-stack-software-developer-course-in-delhi',
        destination:
          '/artificial-intelligence/forward-deployed-engineer-course-in-delhi',
        permanent: true,
      },
      {
        source: '/full-stack-software-developer-course-in-dubai',
        destination:
          '/datascience/dubai/artificial-intelligence-ai-course-training-dubai',
        permanent: true,
      },
      {
        source: '/full-stack-software-developer-course-in-hyderabad',
        destination:
          '/artificial-intelligence/forward-deployed-engineer-course-in-hyderabad',
        permanent: true,
      },
      {
        source: '/full-stack-software-developer-course-in-mumbai',
        destination:
          '/datascience/mumbai/artificial-intelligence-ai-course-training-mumbai',
        permanent: true,
      },
      {
        source: '/full-stack-software-developer-course-in-pune',
        destination:
          '/artificial-intelligence/forward-deployed-engineer-course-in-pune',
        permanent: true,
      },

      {
        source: '/datascience/best-data-science-courses-in-india',
        destination: '/datascience/advance-data-science-certification-courses',
        permanent: true,
      },
      // {
      //   source: "/datascience/data-science-ai-for-managers",
      //   destination: "/datascience/advance-data-science-certification-courses",
      //   permanent: true,
      // },
      {
        source: '/datascience/data-science-ai-masters-program',
        destination:
          '/datascience/data-science-and-ai-master-certification-program',
        permanent: true,
      },

      {
        source: '/fullstack/software-development-program-for-freshers',
        destination: 'https://www.learnbay.co',
        permanent: true,
      },
      {
        source:
          '/fullstack/software-development-program-with-specialization-in-blockchain',
        destination: 'https://www.learnbay.co',
        permanent: true,
      },
      {
        source:
          '/fullstack/software-development-program-with-specialization-in-cloud-computing-and-devops',
        destination: 'https://www.learnbay.co',
        permanent: true,
      },
      {
        source: '/master-program-in-software-development',
        destination:
          '/ai-engineering-master-program',
        permanent: true,
      },
      {
        source: '/master-program-in-software-development',
        destination:
          '/ai-engineering-master-program',
        permanent: true,
      },

      {
        source: '/datascience/advance-data-analytics-program',
        destination: 'https://www.learnbay.co',
        permanent: true,
      },

      {
        source: '/datascience/executive-program-in-data-science-and-ai',
        destination: 'https://www.learnbay.co',
        permanent: true,
      },

      {
        source: '/success-story',
        destination: '/reviews',
        permanent: true,
      },
      {
        source: '/terms-conditions-job',
        destination: '/terms-conditions',
        permanent: true,
      },
      {
        source: '/data-science-certification-courses',
        destination: '/datascience/data-science-and-ai-master-certification-program',
        permanent: true,
      },
      {
        source: '/data-science-course/datascience-certification-in-mumbai',
        destination:
          '/datascience/mumbai/data-science-course-training-in-mumbai',
        permanent: true,
      },
      {
        source: '/cloud&devops/advance-cloud-computing-certification-program',
        destination:
          '/cloud-and-devops/ai-powered-cloud-devops-masters-certification',
        permanent: true,
      },
      {
        source: '/hr-analytics-course',
        destination: '/ai-course-for-hr-professionals',
        permanent: true,
      },
      {
        source: '/datascience/dhaka/data-science-course-training-in-dhaka',
        destination:
          '/datascience/bangladesh/data-science-course-training-in-dhaka',
        permanent: true,
      },
      {
        source: '/data-science-course/demo-session-and-sample-class-recordings',
        destination: '/demo',
        permanent: true,
      },
      {
        source: '/data-science-course/privacy-policy-2',
        destination: '/privacy-policy',
        permanent: true,
      },
      {
        source: '/success-story',
        destination: '/reviews',
        permanent: true,
      },
      {
        source: '/data-science-course/artificial-intelligence-certification',
        destination:
          '/datascience/artificial-intelligence-certification-course',
        permanent: true,
      },
      {
        source: '/data-science-course/data-science-and-ai',
        destination: '/datascience/advance-data-science-certification-courses',
        permanent: true,
      },
      {
        source: '/data-science-course/datascience-courses-in-chennai',
        destination:
          '/datascience/chennai/data-science-course-training-in-chennai',
        permanent: true,
      },
      {
        source: '/data-science-course/enrol-ai-ml',
        destination:
          '/datascience/artificial-intelligence-certification-course',
        permanent: true,
      },
      {
        source:
          '/data-science-course/blog-post/win-this-covid-19-with-data-science-course',
        destination:
          'https://blog.learnbay.co/win-this-covid-19-with-data-science-course',
        permanent: true,
      },
      {
        source:
          '/data-science-course/blog-post/you-could-be-a-pro-in-data-science-by-self-assisting',
        destination:
          'https://blog.learnbay.co/you-could-be-a-pro-in-data-science-by-self-assisting',
        permanent: true,
      },
      {
        source: '/data-science-course/blog-post/data-scientist-vs-data-analyst',
        destination: 'https://blog.learnbay.co/data-analyst-vs-data-scientist',
        permanent: true,
      },
      {
        source:
          '/data-science-course/blog-post/to-learn-data-science-as-a-working-professional',
        destination:
          'https://blog.learnbay.co/data-science-for-working-professionals',
        permanent: true,
      },
      {
        source: '/data-science-course/blog-post/decision-tree',
        destination:
          'https://blog.learnbay.co/everything-about-decision-tree-from-scratch',
        permanent: true,
      },
      {
        source: '/data-science-course/category/data-science',
        destination: 'https://blog.learnbay.co/category/data-science',
        permanent: true,
      },
      {
        source: '/data-science-course/blog-post/different-jobs-in-data-science',
        destination:
          'https://blog.learnbay.co/different-jobs-opportunities-of-data-science',
        permanent: true,
      },
      {
        source:
          '/data-science-course/blog-post/gaussian-and-normal-distribution',
        destination:
          'https://blog.learnbay.co/gaussian-and-normal-distribution',
        permanent: true,
      },
      {
        source: '/data-science-course/blog-post/xgboost-classifier',
        destination:
          'https://blog.learnbay.co/everything-about-the-xgboost-classifier',
        permanent: true,
      },
      {
        source:
          '/data-science-course/blog-post/regression-techniques-in-machine-learning',
        destination:
          'https://blog.learnbay.co/regression-techniques-in-machine-learning',
        permanent: true,
      },
      {
        source: '/course/advanced-data-science-and-ai-program',
        destination: '/datascience/advance-data-science-certification-courses',
        permanent: true,
      },

      {
        source:
          '/data-science-course/you-could-be-a-pro-in-data-science-by-self-assisting',
        destination:
          'https://blog.learnbay.co/you-could-be-a-pro-in-data-science-by-self-assisting',
        permanent: true,
      },
      {
        source: '/data-analytics-course-training-in-delh',
        destination:
          '/datascience/delhi/data-analytics-course-training-in-delhi',
        permanent: true,
      },
      {
        source:
          '/data-science-course/blog-post/investing-3-lakhs-on-data-science-certification-course-does-it-really-worth',
        destination:
          'https://blog.learnbay.co/investing-3-lakhs-on-data-science-certification-course-does-it-really-worth',
        permanent: true,
      },

      {
        source: '/datascience/advance-data-science-ce',
        destination: '/datascience/advance-data-science-certification-courses',
        permanent: true,
      },
      {
        source: '/datascience/fullstack/dsa-system-design',
        destination: '/ai-engineering-master-program',
        permanent: true,
      },
      {
        source:
          '/datascience/hyderabad/data-science-course-training-in-hyderabadBest',
        destination:
          '/datascience/hyderabad/data-science-course-training-in-hyderabad',
        permanent: true,
      },
      {
        source: '/data-science-course-training-in-banglore',
        destination:
          '/datascience/bangalore/data-science-course-training-in-bangalore',
        permanent: true,
      },
      {
        source: '/data-science-course/data-science-courses-in-chennai/l',
        destination:
          '/datascience/chennai/data-science-course-training-in-chennai',
        permanent: true,
      },
      {
        source: '/data-science-course/data-science-courses-in-chennai/l',
        destination:
          '/datascience/chennai/data-science-course-training-in-chennai',
        permanent: true,
      },
      {
        // As per Ravi Pradhan suggestion
        source: '/datascience/bangalore/fullstack/dsa-system-design',
        destination:
          '/artificial-intelligence/forward-deployed-engineer-course',
        permanent: true,
      },
      {
        // As per Ravi Pradhan suggestion
        source: '/fullstack/pune/fullstack/dsa-system-design',
        destination:
          '/artificial-intelligence/forward-deployed-engineer-course',
        permanent: true,
      },
      {
        source: '/fullstack/fullstack/dsa-system-design',
        destination: '/ai-engineering-master-program',
        permanent: true,
      },
      {
        source: '/cloud&devops/fullstack/dsa-system-design',
        destination: '/ai-engineering-master-program',
        permanent: true,
      },
      {
        source: '/datascience/india/fullstack/dsa-system-design',
        destination: '/ai-engineering-master-program',
        permanent: true,
      },
      {
        // As per Ravi Pradhan suggestion
        source: '/datascience/pune/fullstack/dsa-system-design',
        destination:
          '/artificial-intelligence/forward-deployed-engineer-course',
        permanent: true,
      },
      {
        source: '/datasscience-course/datasscience-course-in-bangalore',
        destination:
          '/datascience/bangalore/data-science-course-training-in-bangalore',
        permanent: true,
      },

      {
        source: '/datascience/chennai',
        destination:
          '/datascience/chennai/data-science-course-training-in-chennai',
        permanent: true,
      },
      {
        source: '/datascience/privacy-policy',
        destination: '/privacy-policy',
        permanent: true,
      },
      {
        source: '/data-science-course-training-in-bang',
        destination:
          '/datascience/bangalore/data-science-course-training-in-bangalore',
        permanent: true,
      },
      {
        source: '/data-science-course/data-science-course-in-bangalor',
        destination:
          '/datascience/bangalore/data-science-course-training-in-bangalore',
        permanent: true,
      },
      {
        source: '/datascience/data-science-ai-for-managersData',
        destination: '/genai-agentic-ai-managers-leaders',
        permanent: true,
      },
      {
        source:
          '/data-science-course/introduction-to-simple-linear-regression-in-machine-learning',
        destination:
          'https://blog.learnbay.co/introduction-to-simple-linear-regression-in-machine-learning',
        permanent: true,
      },
      {
        source: '/datascience/che',
        destination:
          '/datascience/chennai/data-science-course-training-in-chennai',
        permanent: true,
      },
      {
        source:
          '/data-science-course/data-science-certification-in-mumbai/data-science-course/data-science-certification-in-mumbai',
        destination:
          '/datascience/mumbai/data-science-course-training-in-mumbai',
        permanent: true,
      },

      {
        source:
          '/data-science-course/data-data-science-course/data-science-courses-in-chennai',
        destination:
          '/datascience/chennai/data-science-course-training-in-chennai',
        permanent: true,
      },
      {
        source: '/data-science-course/data-science-courses-in-chennai/This',
        destination:
          '/datascience/chennai/data-science-course-training-in-chennai',
        permanent: true,
      },
      {
        source: '/data-analytics-course-training-in-pu',
        destination: '/datascience/pune/data-science-course-training-in-pune',
        permanent: true,
      },
      {
        source: '/cloud&devops/bangalore/o',
        destination:
          '/cloud-and-devops/bangalore/online-cloud-computing-course-bangalore',
        permanent: true,
      },
      {
        source: '/data-science-course/blogs-learnbay',
        destination: 'https://blog.learnbay.co/category/data-science',
        permanent: true,
      },
      {
        source: '/clouddevops/c',
        destination:
          '/cloud-and-devops/cloud-computing-and-devops-certification-program',
        permanent: true,
      },
      {
        // As per Ravi Pradhan suggestion
        source: '/datascience/bangalore/dsa-course-training-bangalore',
        destination:
          '/artificial-intelligence/forward-deployed-engineer-course',
        permanent: true,
      },
      {
        // As per Ravi Pradhan suggestion
        source: '/datascience/pune/dsa-course-training-pune',
        destination:
          '/artificial-intelligence/forward-deployed-engineer-course',
        permanent: true,
      },
      {
        source: '/data-science-course/data-sciencecertification-in-mumbai',
        destination:
          '/datascience/mumbai/data-science-course-training-in-mumbai',
        permanent: true,
      },
      {
        source: '/data-science-course/data-science-course-in-banga',
        destination:
          '/datascience/bangalore/data-science-course-training-in-bangalore',
        permanent: true,
      },

      {
        source:
          '/cloud&amp;devops/cloud-computing-online-course-training-institute',
        destination:
          '/cloud-and-devops/ai-powered-cloud-devops-masters-certification',
        permanent: true,
      },
      {
        source: '/cloud&amp;devops/devops-online-course-training-institute',
        destination: 'https://www.learnbay.co/',
        permanent: true,
      },
      {
        source:
          '/cloud&amp;devops/cloud-computing-and-devOps-certification-program',
        destination:
          '/cloud-and-devops/cloud-computing-and-devops-certification-program',
        permanent: true,
      },
      {
        source: '/cloud&amp;devops/online-cloud-computing-course-bangalore',
        destination:
          '/cloud-and-devops/bangalore/online-cloud-computing-course-bangalore',
        permanent: true,
      },
      {
        source: '/cloud&amp;devops/online-cloud-computing-course-pune',
        destination:
          '/cloud-and-devops/pune/online-cloud-computing-course-pune',
        permanent: true,
      },
      {
        source: '/cloud&amp;devops/aws-cloud-computing-and-devOps',
        destination: '/cloud-and-devops/aws-cloud-computing-and-devops',
        permanent: true,
      },

      {
        // As per Ravi Pradhan suggestion
        source: '/data-science-course/data-science-courses-in-hyderabad/>Data',
        destination:
          '/datascience/hyderabad/data-science-course-training-in-hyderabad',
        permanent: true,
      },

      {
        source: '/data-science-course-training-in-pune',
        destination: '/datascience/pune/data-science-course-training-in-pune',
        permanent: true,
      },
      {
        source: '/datascience/generative-ai-course-for-managers',
        destination: 'https://www.learnbay.co/',
        permanent: true,
      },

      {
        source:
          '/artificial-intelligence/generative-ai-course-for-data-science-professionals',
        destination: '/datascience/advance-data-science-certification-courses',
        permanent: true,
      },

      {
        source:
          '/artificial-intelligence/generative-ai-course-for-fullstack-professionals',
        destination: '/artificial-intelligence/genai-software-developers',
        permanent: true,
      },

      {
        source: '/data-science-course/terms-and-conditions',
        destination: '/terms-conditions',
        permanent: true,
      },

      {
        source: '/data-science-course/data-science-course/contact',
        destination: '/contact-us',
        permanent: true,
      },
      {
        source: '/data-science-course-training-in-mumb',
        destination:
          '/datascience/mumbai/data-science-course-training-in-mumbai',
        permanent: true,
      },
      {
        source: '/data-science-course/author/learnbay',
        destination: 'https://www.learnbay.co',
        permanent: true,
      },
      {
        source:
          '/cloud&amp;devops/bangalore/online-cloud-computing-course-bangalore',
        destination:
          '/cloud-and-devops/bangalore/online-cloud-computing-course-bangalore',
        permanent: true,
      },
      {
        source: '/cloud&amp;devops/pune/online-cloud-computing-course-pune',
        destination:
          '/cloud-and-devops/pune/online-cloud-computing-course-pune',
        permanent: true,
      },

      {
        source: '/data-science-course/data-science-course-in-delh',
        destination: '/datascience/delhi/data-science-course-training-in-delhi',
        permanent: true,
      },
      {
        source: '/data-science-course/data-science-courses-',
        destination: '/data-science-courses',
        permanent: true,
      },
      {
        source: '/data-science-course/data-scie',
        destination: '/datascience/delhi/data-science-course-training-in-delhi',
        permanent: true,
      },
      {
        source: '/data-science-course/artificial-inte',
        destination:
          '/datascience/artificial-intelligence-certification-course',
        permanent: true,
      },
      {
        source: '/data-science-course/big-data-hadoop-spark-training',
        destination:
          '/datascience/data-science-and-ai-master-certification-program',
        permanent: true,
      },
      {
        source:
          '/data-science-course/artificial-intelligence-courses-training-bangalore',
        destination:
          '/datascience/bangalore/artificial-intelligence-ai-course-training-bangalore',
        permanent: true,
      },
      {
        source: '/data-science-course/terms-of-use',
        destination: '/terms-conditions',
        permanent: true,
      },
      {
        source: '/data-science-course/artificial',
        destination:
          '/datascience/bangalore/artificial-intelligence-ai-course-training-bangalore',
        permanent: true,
      },
      {
        source: '/data-science-course/project-sessions',
        destination: '/ai-co-lab',
        permanent: true,
      },
      {
        source: '/data-science-course/big-data-hadoop',
        destination:
          '/datascience/data-science-and-ai-master-certification-program',
        permanent: true,
      },
      {
        source: '/data-science-course/apply-for-counselling-interview',
        destination: 'https://www.learnbay.co/',
        permanent: true,
      },
      {
        source: '/data-science-course/enrol-now',
        destination: 'https://www.learnbay.co/',
        permanent: true,
      },
      {
        source: '/gen-ai-agentic-ai-program-for-managers-leaders',
        destination: '/genai-agentic-ai-managers-leaders',
        permanent: true,
      },
      {
        source: '/data-science-gen-ai-program',
        destination: '/datascience/data-science-and-ai-master-certification-program',
        permanent: true,
      },
      {
        source: '/gen-ai-and-agentic-ai-master-program',
        destination: '/genai-and-agentic-ai-master-program',
        permanent: true,
      },
      {
        source: '/datascience/dubai/data-science-course-training-in-delhi',
        destination: '/datascience/delhi/data-science-course-training-in-delhi',
        permanent: true,
      },
      {
        source: '/clouddevops/cloud-computing-and-devOps-certification-program',
        destination:
          '/cloud-and-devops/advanced-cloud-computing-and-devops-program',
        permanent: true,
      },
      {
        source:
          '/software-development-program-with-specialization-data-science-and-ai',
        destination: '/artificial-intelligence/genai-software-developers',
        permanent: true,
      },
      {
        source: '/fullstack/generative-ai-course-for-professionals',
        destination: '/genai-and-agentic-ai-master-program',
        permanent: true,
      },

      {
        source: '/blog/tech-non-tech-careers-bangalore-guide',
        destination: '/blogs/tech-non-tech-careers-bangalore-guide',
        permanent: true,
      },

      {
        source: '/blog/master-tech-layoffs-survival-skills',
        destination: '/blogs/master-tech-layoffs-survival-skills',
        permanent: true,
      },

      {
        source: '/data-science-course-training-bangalore',
        destination:
          '/datascience/bangalore/data-science-course-training-in-bangalore',
        permanent: true,
      },

      {
        source: '/data-science-course-in-delhi',
        destination: '/datascience/delhi/data-science-course-training-in-delhi',
        permanent: true,
      },

      {
        source: '/datascience/chennai/data-science-course',
        destination:
          '/datascience/chennai/data-science-course-training-in-chennai',
        permanent: true,
      },

      {
        source:
          '/blog/random-forest-algorithm-in-machine-learning-with-example',
        destination: 'https://blog.learnbay.co/category/machine-learning',
        permanent: true,
      },

      {
        source:
          '/data-science-course/blog-post/top-10-machine-learning-algorithms-...2021',
        destination: 'https://blog.learnbay.co/category/machine-learning',
        permanent: true,
      },

      {
        source:
          '/data-science-course/blog-post/differentiating-data-scientist-and-data-analyst',
        destination:
          'https://blog.learnbay.co/differentiating-data-scientist-and-data-analyst',
        permanent: true,
      },
      {
        source:
          '/data-science-course/blog-post/top-15-freshers-level-power-bi-interview-questions-for-2021',
        destination: 'https://blog.learnbay.co/category/data-science',
        permanent: true,
      },

      {
        source: '/datascience/chennai/data-science-course',
        destination:
          '/datascience/chennai/data-science-course-training-in-chennai',
        permanent: true,
      },

      {
        source: '/verify-certicate',
        destination: '/verify-certificate',
        permanent: true,
      },
      {
        source: '/verify-certi',
        destination: '/verify-certificate',
        permanent: true,
      },

      {
        source: '/datascience/vietnam/data-science-course-training-in-vietnam',
        destination: '/datascience/data-science-and-ai-master-certification-program',
        permanent: true,
      },

      {
        source: '/datascience/Vietnam/data-science-course-training-in-Vietnam',
        destination: 'https://www.learnbay.co/',
        permanent: true,
      },
      {
        source:
          '/cloud&devops/executive-program-in-cloud-and-devops-by-iit-guwahati',
        destination:
          'https://www.learnbay.co/cloud-and-devops/ai-powered-cloud-devops-masters-certification',
        permanent: true,
      },
      {
        source:
          '/executive-program-in-cyber-security-and-ethical-hacking-by-iit-roorkee',
        destination: '/ai-security-and-governance-course',
        permanent: true,
      },

      {
        source: '/datascience/advance-data-analytics-program-iit-guwahati',
        destination: '/artificial-intelligence/generative-ai-analytics-course',
        permanent: true,
      },
      {
        source: '/datascience/data-science-ai-for-freshers',
        destination: '/artificial-intelligence/generative-ai-analytics-course',
        permanent: true,
      },
      {
        source:
          '/datascience/executive-program-in-data-science-and-ai-by-iit-guwahati',
        destination: '/datascience/data-science-and-ai-master-certification-program',
        permanent: true,
      },

      {
        source: '/artificial-intelligence/generative-ai-for-managers',
        destination: '/genai-agentic-ai-managers-leaders',
        permanent: true,
      },

      {
        source: '/data-science-course/blog-post/data-science-projects',
        destination:
          'https://blog.learnbay.co/the-7-best-data-science-project-ideas-to-get-hired-by-top-mncs',
        permanent: true,
      },

      {
        source: '/data-science-course/blog-post/data-preprocessing',
        destination: 'https://blog.learnbay.co/category/data-science',
        permanent: true,
      },

      {
        source: '/data-science-course/category/python',
        destination: 'https://blog.learnbay.co/category/python',
        permanent: true,
      },

      {
        source: '/datascience/dubai/data-science-course-tr',
        destination:
          'https://www.learnbay.co/datascience/dubai/data-science-course-training-in-dubai',
        permanent: true,
      },

      {
        source:
          '/data-science-course/blog-post/top-10-machine-learning-algorithms-the-key-to-successful-ml-career-in-2021',
        destination:
          'https://blog.learnbay.co/10-must-know-machine-learning-algorithms-for-beginners-in-2023',
        permanent: true,
      },

      {
        source:
          '/datascience/bangalore/data-data-science-course-training-in-marathahalli',
        destination:
          '/datascience/bangalore/data-science-course-training-in-marathahalli',
        permanent: true,
      },

      {
        source: '/cloud&devops/aws-cloud-computing-and-devOps',
        destination: '/cloud-and-devops/aws-cloud-computing-and-devops',
        permanent: true,
      },

      {
        source:
          '/cloud&devops/cloud-and-devops-for-system-administrators-master-certification',
        destination:
          '/cloud-and-devops/cloud-computing-and-devops-for-system-administrators',
        permanent: true,
      },

      // Redirect to SEO-recommended page
      {
        source:
          '/cloud&devops/cloud-computing-and-devOps-certification-program',
        destination:
          '/cloud-and-devops/cloud-computing-and-devops-certification-program',
        permanent: true,
      },

      {
        source: '/cloud&devops/online-cloud-computing-course-bangalore',
        destination:
          '/cloud-and-devops/bangalore/online-cloud-computing-course-bangalore',
        permanent: true,
      },

      {
        source: '/cloud&devops/online-cloud-computing-course-pune',
        destination:
          '/cloud-and-devops/pune/online-cloud-computing-course-pune',
        permanent: true,
      },

      {
        source: '/cloud&devops/cloud-and-devops-engineering-masters',
        destination:
          '/cloud-and-devops/ai-powered-cloud-devops-masters-certification',
        permanent: true,
      },

      {
        source: '/cloud-and-devops-for-system-administrators',
        destination:
          '/cloud-and-devops/cloud-computing-and-devops-for-system-administrators',
        permanent: true,
      },

      {
        source: '/datascience/data-analytics-and-business-analytics-master',
        destination: '/artificial-intelligence/generative-ai-analytics-course',
        permanent: true,
      },

      {
        source: '/datascience/data-science-and-ai-for-healthcare-professionals',
        destination:
          '/ai-course-for-healthcare-professionals',
        permanent: true,
      },

      {
        source: '/fullstack/data-structure-algorithm-online-course-training',
        destination:
          '/ai-engineering-master-program',
        permanent: true,
      },
      {
        // As per Ravi Pradhan suggestion
        source: '/fullstack/dsa-course-training-bangalore',
        destination:
          '/artificial-intelligence/forward-deployed-engineer-course-in-bangalore',
        permanent: true,
      },
      {
        source: '/fullstack/full-stack-software-development',
        destination:
          '/artificial-intelligence/forward-deployed-engineer-course',
        permanent: true,
      },
      {
        source: '/fullstack/full-stack-software-development-program',
        destination:
          '/artificial-intelligence/forward-deployed-engineer-course',
        permanent: true,
      },

      {
        source: '/fullstack/dsa-course-training-pune',
        destination:
          '/artificial-intelligence/forward-deployed-engineer-course-in-pune',
        permanent: true,
      },

      {
        source: '/fullstack/full-stack-web-development-program',
        destination:
          '/artificial-intelligence/forward-deployed-engineer-course',
        permanent: true,
      },

      {
        source:
          '/cloud-and-devops/cloud-computing-online-course-training-institute',
        destination:
          '/cloud-and-devops/ai-powered-cloud-devops-masters-certification',
        permanent: true,
      },
      {
        source: '/cloud-and-devops/devops-online-course-training-institute',
        destination:
          '/cloud-and-devops/ai-powered-cloud-devops-masters-certification',
        permanent: true,
      },
      {
        source: '/cloud-and-devops/online-devops-training-in-bangalore',
        destination:
          '/cloud-and-devops/bangalore/online-cloud-computing-course-bangalore',
        permanent: true,
      },
      {
        source:
          '/cloud-and-devops/bangalore/online-devops-training-in-bangalore',
        destination:
          '/cloud-and-devops/bangalore/online-cloud-computing-course-bangalore',
        permanent: true,
      },

      {
        source: '/advanced-cloud-and-devops-program',
        destination:
          '/cloud-and-devops/ai-powered-cloud-devops-masters-certification',
        permanent: true,
      },
      {
        source: '/cloud-and-devops-for-network-professionals',
        destination:
          '/cloud-and-devops/cloud-computing-and-devops-for-network-professionals',
        permanent: true,
      },
      {
        source: '/cloud-and-devops-for-database-administrators',
        destination:
          '/cloud-and-devops/cloud-computing-and-devops-for-database-administrators',
        permanent: true,
      },
      {
        source: '/cloud-and-devops-for-it-support-and-it-operations',
        destination:
          '/cloud-and-devops/cloud-computing-and-devops-for-it-support-and-it-operations',
        permanent: true,
      },
      {
        source:
          '/cloud&devops/s3-cloud-computing-and-devOps-certification-program',
        destination:
          '/cloud-and-devops/s3-cloud-computing-and-devops-certification-program',
        permanent: true,
      },
      {
        source:
          '/cloud&amp;devops/s3-cloud-computing-and-devOps-certification-program',
        destination:
          '/cloud-and-devops/s3-cloud-computing-and-devops-certification-program',
        permanent: true,
      },
      {
        source: '/cloud-and-devops/online-cloud-computing-course-bangalore',
        destination:
          '/cloud-and-devops/bangalore/online-cloud-computing-course-bangalore',
        permanent: true,
      },

      {
        source: '/cloud-and-devops/online-cloud-computing-course-pune',
        destination:
          '/cloud-and-devops/pune/online-cloud-computing-course-pune',
        permanent: true,
      },

      {
        source: '/blogs/ai-jobs-in-india-2026',
        destination: '/blogs/ai-jobs-in-india',
        permanent: true,
      },

      // IMPORTANT: Keep these 3 Cloud & DevOps redirect rules at the VERY BOTTOM of the redirects array.
      // Next.js evaluates redirect rules sequentially from top to bottom.
      // Placing these at the bottom ensures specific route overrides above execute first,
      // while catching all remaining encoded (%26), HTML entity (&amp;), and raw (&) wildcard requests.
      {
        source: '/cloud%26devops/:path*',
        destination: '/cloud-and-devops/:path*',
        permanent: true,
      },
      {
        source: '/cloud&amp;devops/:path*',
        destination: '/cloud-and-devops/:path*',
        permanent: true,
      },
      // Main catch-all wildcard rule
      {
        source: '/cloud&devops/:path*',
        destination: '/cloud-and-devops/:path*',
        permanent: true,
      },
    ];
  },
};

// const withBundleAnalyzer = require("@next/bundle-analyzer")({
//   enabled: process.env.ANALYZE === "true",
// });
// module.exports = withBundleAnalyzer(nextConfig);
module.exports = nextConfig;
