const projectsData = [
  {
    id: 1,
    slug: 'impala-logistics',
    title: 'Impala Logistics',
    tagline: 'A unified web platform for managing shipments, fleet operations, maintenance, finances, and logistics performance.',
    category: 'Web Ecosystems',
    year: '2026',
    type: 'Enterprise Fleet & Shipment Platform',
    description:
      'Impala Logistics is an enterprise logistics management system designed to streamline complete fleet operations through a single web-based platform—covering consignments, shipments, vehicles, drivers, fuel expenses, maintenance, invoices, payments, compliance documents, and business reports.',
    longDescription: `Impala Logistics is a full-scale web application developed to automate and simplify transportation and logistics operations. The platform brings every essential logistics process into one centralized system, reducing manual paperwork and improving visibility across the organization.

The system supports an end-to-end logistics workflow—from creating consignments and assigning vehicles and drivers to shipment dispatch, transit monitoring, delivery confirmation, invoicing, and financial settlement. Users can generate Lorry Receipts, track shipment milestones, upload digital proof of delivery, calculate trip distances, and monitor all vehicle activities.

The fleet management modules provide a complete vehicle and driver registry, odometer and fuel records, diesel expenses, tyre lifecycle history, maintenance schedules, workshop records, regulatory document tracking, and automated expiry alerts. It also includes a financial ledger for driver advances, shipment expenses, payments, bank transactions, invoices, and GST-related reporting.

With a role-based access control system, administrators can assign permissions to different departments such as super administrators, administrators, accounts teams, maintenance staff, dispatchers, drivers, consignors, consignees, and transporters. Each role receives a dedicated dashboard and access to only the features relevant to their responsibilities.

The application also includes more than 25 operational, financial, utilization, compliance, and profit-and-loss reports. Authorized users can export reports to Excel or PDF and run authorized SQL-based reporting queries.`,
    features: [
      'Complete consignment and shipment management',
      'End-to-end shipment milestone tracking',
      'Lorry Receipt and GST invoice generation',
      'Electronic Proof of Delivery workflow',
      'Vehicle, trailer, and driver management',
      'Driver advances and ledger management',
      'Diesel and shipment expense tracking',
      'Tyre inventory and tyre lifecycle management',
      'Preventive and scheduled vehicle maintenance',
      'Automated vehicle document expiry alerts',
      'Payment, invoice, banking, and transaction management',
      'Role-based dashboards and access permissions',
      '25+ operational and financial reports',
      'Excel and PDF report exports',
      'Audit logs and security event monitoring',
      'Master data and organizational configuration',
      'Multi-role approval workflows',
    ],
    tech: [
      'React 19',
      'Vite',
      'Ant Design',
      'MUI',
      'Tailwind CSS',
      'TanStack React Query',
      'Axios',
      'React Router',
      'Django',
      'Django REST Framework',
      'PostgreSQL',
      'JWT',
      'Gunicorn',
      'Nginx',
      'Python 3.12',
      'Excel & PDF Reports',
      'VPS Deployment',
    ],
    mobileStatus:
      'Mobile application — Coming Soon. The current portfolio project focuses on the complete web platform. Mobile application support is planned for a future release.',
    demo: 'https://fleetadmin.in/',
    img: '/projects-assets/impalalogst1.png',
    gallery: [
      '/projects-assets/impalalogst1.png',
      '/projects-assets/impalalogst2.png',
      '/projects-assets/impalalogst3.png',
      '/projects-assets/impalalogst4.png',
      '/projects-assets/impalalogst5.png',
      '/projects-assets/impalalogst6.png',
      '/projects-assets/impalalogst7.png',
    ],
    gradient: 'from-blue-600/30 to-cyan-600/30',
    accentColor: 'blue',
  },
  {
    id: 2,
    slug: 'ipl-frenz-store',
    title: 'IPL Frenz Store',
    tagline: 'Shop Your Favourite IPL Franchise Merchandise.',
    category: 'Web Ecosystems',
    year: '2026',
    type: 'E-Commerce Web Application',
    description:
      'IPL Frenz Store is a modern e-commerce platform designed for cricket fans to explore and purchase their favourite IPL franchise merchandise—with team-based filtering, product details, shopping cart, and role-based access.',
    longDescription: `IPL Frenz Store is a modern e-commerce platform designed for cricket fans to explore and purchase their favourite IPL franchise merchandise. The platform provides a structured online shopping experience where customers can browse team-specific products, view product details, manage shopping carts, and proceed through account authentication and checkout workflows.

The platform focuses on simplifying merchandise management and online shopping while providing dedicated access experiences for shoppers, franchise operators, and administrators.

The application includes key shopping workflows: a Merchandise Catalogue with quick filters, search, and franchise selection (CSK, MI, RCB, KKR, GT, DC, PBKS, and LSG); individual Product Details pages with stock information and quantity selection; Login and Signup with role-based demo accounts; and a structured Shopping Cart displaying line totals, shipping charges, and final order totals.

Built with a focus on modular architecture, reusable UI components, intuitive navigation, and a clean navy-blue and orange visual identity across desktop and mobile screens.`,
    features: [
      'Merchandise catalogue across IPL franchises (CSK, MI, RCB, KKR, GT, DC, PBKS, LSG)',
      'Smart product filtering by category, franchise, product type, and name',
      'Product details with descriptions, pricing, stock availability, and quantity selection',
      'Shopping cart with quantity updates, item removal, and order totals',
      'Account authentication with dedicated login and signup workflows',
      'Guest cart management integrated with account access',
      'Shipping calculation displaying subtotal, shipping charges, and final total',
      'Role-based demo access for shoppers, franchise accounts, and super administrators',
      'Responsive navy-blue and orange interface across desktop and mobile',
    ],
    tech: ['React.js', 'Tailwind CSS', 'Modular Architecture', 'Role-Based Auth', 'E-Commerce', 'Vercel'],
    demo: 'https://iplfrenzstore.vercel.app/',
    img: '/projects-assets/ecommerce.png',
    gallery: [
      '/projects-assets/ecommerce.png',
      '/projects-assets/ecommerce1.png',
      '/projects-assets/ecommerce2.png',
      '/projects-assets/ecommerce3.png',
      '/projects-assets/ecommerce4.png',
    ],
    gradient: 'from-orange-600/30 to-blue-600/30',
    accentColor: 'orange',
  },
  {
    id: 3,
    slug: 'sysodeama-studio-web',
    title: 'SYSODEAMA Studio Platform',
    category: 'Web Ecosystems',
    year: '2025',
    type: 'Agency Platform',
    description:
      'A modern studio web platform built for clarity and conversion. It brings together animated storytelling, structured service pages, transparent pricing, and a secure contact flow for client acquisition.',
    longDescription:
      'SYSODEAMA Studio Platform is a full-featured digital agency platform designed to convert visitors into clients. Built with a performance-first mindset, the platform delivers smooth animations powered by Framer Motion, a structured services overview, transparent pricing tiers, and a robust contact system backed by a Node.js/Express API that routes enquiries directly to Google Sheets.',
    features: [
      'Animated hero section with GPU-accelerated motion layers',
      'Structured services overview with capability filtering',
      'Transparent pricing matrix with plan comparison',
      'Secure contact form with backend Google Sheets routing',
      'Fully responsive across all device breakpoints',
      'SEO-optimised structure with semantic HTML5',
    ],
    tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'Express.js'],
    demo: null,
    img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format',
    gradient: 'from-blue-600/30 to-indigo-600/30',
    accentColor: 'blue',
  },
  {
    id: 4,
    slug: 'elrn-elearning-hub',
    title: 'ELRN E-Learning Hub',
    category: 'Web Ecosystems',
    year: '2025',
    type: 'Learning Platform',
    description:
      'An online learning experience designed for engagement and growth. The platform combines rich course delivery, media handling, admin controls, and payment flows into one smooth experience for learners and educators.',
    longDescription:
      'ELRN is a comprehensive e-learning platform built for both educators and students. The system supports full course creation with video, documents, and quizzes. Cloudinary handles all media uploads and transformations, while Razorpay powers secure course purchases with webhook-based enrolment confirmation. The admin panel gives educators granular control over course content, student progress tracking, and revenue analytics. The student-facing interface is designed to minimise friction and maximise learning continuity through a clean, distraction-free layout.',
    features: [
      'Full course creation with video, document, and quiz support',
      'Cloudinary-powered media management and streaming',
      'Razorpay payment gateway with webhook enrolment',
      'Admin dashboard with analytics and content controls',
      'Student progress tracking and completion certificates',
      'Responsive and accessible interface for all devices',
    ],
    tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Cloudinary', 'Razorpay'],
    demo: 'https://e-learing-web.onrender.com',
    img: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=1200&auto=format',
    gradient: 'from-indigo-600/30 to-purple-600/30',
    accentColor: 'indigo',
  },
  {
    id: 5,
    slug: 'medai-health-assistant',
    title: 'MedAI Health Assistant',
    category: 'Backend Architecture',
    year: '2025',
    type: 'AI Healthcare Tool',
    description:
      'A healthcare-focused AI workflow that supports report analysis, clinical routing, and task automation with a clean interface built for operational clarity and faster decision-making.',
    longDescription:
      'MedAI is an AI-powered clinical assistant designed to reduce administrative burden in healthcare settings. The system uses a multi-agent Python/Flask backend to process medical reports, extract key findings, and route tasks to the appropriate clinical staff. Three specialised AI pipelines handle document analysis, diagnosis summarisation, and follow-up scheduling. The React/Vite frontend provides a clean, information-dense interface for clinicians with real-time status updates and a searchable patient record view.',
    features: [
      'Three specialised AI agent pipelines for clinical workflows',
      'Medical report analysis and structured data extraction',
      'Automated clinical routing and task assignment',
      'Real-time status updates via WebSocket connections',
      'Searchable patient record interface',
      'HIPAA-aware data handling and access controls',
    ],
    tech: ['React.js', 'Vite', 'Python', 'Flask', 'AI Agents', 'Tailwind CSS'],
    demo: 'https://medai-0ssn.onrender.com',
    img: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1200&auto=format',
    gradient: 'from-cyan-600/30 to-emerald-600/30',
    accentColor: 'cyan',
  },
];

const featuredBuilds = [
  {
    title: 'Impala Logistics',
    tag: 'Enterprise Fleet & Shipment Management',
    img: '/projects-assets/impalalogst1.png',
    slug: 'impala-logistics',
    demo: 'https://fleetadmin.in/',
    pos: 'start',
  },
  {
    title: 'ELRN E-Learning Hub',
    tag: 'AI-Enhanced Learning Platform',
    img: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=1200&auto=format',
    slug: 'elrn-elearning-hub',
    demo: 'https://elearningweb.onrender.com',
    pos: 'end',
  },
];

module.exports = { projectsData, featuredBuilds };
