/* =====================================================================
   Veenus Veena — Structured Portfolio Data (Grounded in Resume)
   ===================================================================== */
window.VEENA_DATA = (function () {
  const profile = {
    name: 'Veenus Veena',
    shortName: 'VV.',
    role: 'Frontend / React Developer',
    roles: [
      'Frontend / React Developer',
      'Vue.js & State Architecture Engineer',
      'AEM Sites Certified Developer (ADO-E123)',
      'Enterprise CRM & Performance Specialist'
    ],
    location: 'Kottayam, Kerala, India',
    email: 'veenusveena1995@gmail.com',
    phone: '+91-7994331966',
    phoneHref: '+917994331966',
    experienceYears: '8+',
    summary:
      'Frontend/React Developer with 8+ years of experience designing, developing, and maintaining scalable web applications and enterprise CRM platforms. Skilled in ReactJS, Redux, Redux Saga, React Query, Vue.js, Vuex, and modern JavaScript (ES6+), with hands-on experience integrating RESTful and SOAP web services and working within Adobe Experience Manager (AEM).'
  };

  const stats = [
    { value: 8, suffix: '+ yrs', label: 'Frontend & Enterprise Engineering', accent: 'cyan' },
    { value: 3, suffix: '', label: 'Global Clients: Rentokil · Novo Nordisk · Humana', accent: 'indigo' },
    { value: 6, suffix: '', label: 'Production Platforms Delivered', accent: 'emerald' },
    { value: 123, prefix: 'ADO-E', suffix: '', label: 'AEM Sites Developer Certified', accent: 'rose', staticText: 'ADO-E123' }
  ];

  const caseStudies = [
    {
      id: 'rentokil',
      index: '01',
      title: 'Rentokil Pest Management CRM',
      client: 'Rentokil Initial PLC',
      company: 'Cognizant Technology Solutions',
      period: 'Feb 2022 – Present',
      domain: 'Field Service / Enterprise CRM',
      accent: 'emerald',
      filters: ['crm', 'integration'],
      featured: true,
      tagline: 'End-to-end field service, onboarding, scheduling & multi-region CRM platform.',
      summary:
        'Developed and maintained a mission-critical CRM application supporting daily field service technicians and customer support operations across multiple regions.',
      stack: ['Enterprise CRM', 'RESTful APIs', 'SOAP Web Services', 'Workflows', 'Dashboards', 'Git'],
      highlights: [
        'Customer onboarding, service requests, complaint handling, and work order management used daily by field and support teams.',
        'Automated service scheduling and technician assignment to cut manual coordination effort across regions.',
        'Integrated external applications via RESTful and SOAP web services for reliable cross-system data exchange.',
        'Customized business entities, forms, workflows, validation rules, inspections, contracts, and billing integrations.'
      ],
      architecture: [
        { layer: 'UI & Workflows', desc: 'Custom forms, entities, validation rules, operational reports & dashboards' },
        { layer: 'Automation', desc: 'Service scheduling & technician assignment rules' },
        { layer: 'Integration Bus', desc: 'RESTful & SOAP web service orchestration across billing & external apps' },
        { layer: 'Operations', desc: 'Multi-region bug fixing, performance optimization & UAT support' }
      ],
      deliverables: [
        'Customer onboarding & case management workflows',
        'Inspection, contract management & billing integration',
        'Custom operational tracking reports & dashboards',
        'Peer code reviews, QA/BA collaboration & Agile/Scrum delivery'
      ]
    },
    {
      id: 'novo-nordisk',
      index: '02',
      title: 'Novo Nordisk Web Experience',
      client: 'Novo Nordisk',
      company: 'Cognizant Technology Solutions',
      period: 'Cognizant Engagement',
      domain: 'Global Pharmaceutical · AEM + React',
      accent: 'indigo',
      filters: ['react', 'aem'],
      featured: true,
      tagline: 'Accessible ReactJS components authored seamlessly inside Adobe Experience Manager.',
      summary:
        'Built and optimized ReactJS frontend components aligned with AEM’s content-authoring model, keeping pages fast for visitors and effortless for marketing editors.',
      stack: ['ReactJS', 'Adobe Experience Manager (AEM)', 'JavaScript (ES6+)', 'Accessibility', 'Performance'],
      highlights: [
        'Developed ReactJS components directly aligned with AEM’s content-authoring model.',
        'Optimized page load performance and rendering efficiency across customer-facing pages.',
        'Maintained editor-friendly AEM components and templates empowering the marketing team.',
        'Partnered with UX/UI designers and backend engineers in Agile sprints to ship accurate, accessible interfaces.'
      ],
      architecture: [
        { layer: 'Authoring Layer', desc: 'Editor-friendly AEM dialogs, templates & structured content models' },
        { layer: 'Component Layer', desc: 'Modular ReactJS SPA/hybrid components hydrated cleanly on page' },
        { layer: 'Performance', desc: 'Rendering efficiency & asset/page-load optimizations' },
        { layer: 'Quality & A11y', desc: 'Accessible interfaces built directly from UX/UI design specs' }
      ],
      deliverables: [
        'Reusable ReactJS + AEM component catalog',
        'Author-friendly templates for global marketing teams',
        'Page load and rendering performance improvements',
        'Accessible, responsive pharmaceutical web experiences'
      ]
    },
    {
      id: 'humana',
      index: '03',
      title: 'Humana Digital Properties',
      client: 'Humana',
      company: 'Cognizant Technology Solutions',
      period: 'Cognizant Engagement',
      domain: 'Healthcare Insurance',
      accent: 'cyan',
      filters: ['react', 'vue', 'integration'],
      featured: true,
      tagline: 'Dual-framework React & Vue applications powered by predictable Redux and Vuex state.',
      summary:
        'Delivered dynamic, data-driven enterprise web applications for a leading healthcare insurance client using both ReactJS/Redux and Vue.js/Vuex.',
      stack: ['ReactJS', 'Vue.js', 'Redux', 'Vuex', 'RESTful APIs', 'Agile/Scrum'],
      highlights: [
        'Structured predictable, maintainable application state across complex healthcare flows with Redux and Vuex.',
        'Implemented reusable UI components and layout patterns to scale across web properties.',
        'Integrated RESTful APIs powering dynamic content and real-time user interactions.',
        'Collaborated tightly with UX/UI designers and backend teams in Agile sprints.'
      ],
      architecture: [
        { layer: 'UI Systems', desc: 'Reusable component & layout patterns shared across web properties' },
        { layer: 'State Layer', desc: 'Redux stores (React) & Vuex modules (Vue) for predictable UI behavior' },
        { layer: 'Data Layer', desc: 'RESTful API integration powering dynamic member-facing content' },
        { layer: 'Delivery', desc: 'Enterprise-grade Agile sprint execution with UX/UI & backend teams' }
      ],
      deliverables: [
        'Dynamic ReactJS & Vue.js healthcare web modules',
        'Predictable Redux & Vuex state architecture',
        'Shared component & layout pattern library',
        'RESTful API integration across multiple views'
      ]
    },
    {
      id: 'techversant',
      index: '04',
      title: 'Enterprise Web Application',
      client: 'Techversant Infotech',
      company: 'Techversant Infotech Private Limited',
      period: '2021 – 2022',
      domain: 'Enterprise Full-Stack Web App',
      accent: 'rose',
      filters: ['vue', 'integration'],
      featured: false,
      tagline: 'High-performance Vue.js + Laravel platform with code splitting and lazy loading.',
      summary:
        'Served as Senior Software Engineer building dynamic Vue.js interfaces alongside Laravel backend operations and RESTful APIs.',
      stack: ['Vue.js', 'Laravel', 'RESTful APIs', 'Code Splitting', 'Lazy Loading', 'Unit Testing'],
      highlights: [
        'Engineered dynamic, component-based UIs in Vue.js backed by Laravel APIs and business logic.',
        'Improved responsiveness using code splitting, lazy loading, and efficient API call patterns.',
        'Implemented client-side form validation, state management, and cross-browser responsive layouts.',
        'Authored unit tests and led code review feedback loops to keep delivery velocity high.'
      ],
      architecture: [
        { layer: 'Frontend', desc: 'Code-split Vue.js components with lazy loading & client validation' },
        { layer: 'State', desc: 'Structured state management for data integrity across user flows' },
        { layer: 'Backend API', desc: 'Laravel business logic & RESTful endpoints consumed by Vue' },
        { layer: 'QA', desc: 'Unit testing, cross-browser QA & peer code reviews' }
      ],
      deliverables: [
        'Reusable Vue.js enterprise component modules',
        'Laravel API endpoints & server-side logic',
        'Bundle & API optimization strategy',
        'Unit test coverage & responsive layouts'
      ]
    },
    {
      id: 'skyislimit',
      index: '05',
      title: 'Customer-Facing Web Platform',
      client: 'Skyislimit Technologies',
      company: 'Skyislimit Technologies Pvt Ltd',
      period: '2019 – 2021',
      domain: 'Consumer Web Platform',
      accent: 'cyan',
      filters: ['react', 'integration'],
      featured: false,
      tagline: 'Shared ReactJS component library with auth, pagination & resilient API states.',
      summary:
        'Designed interactive ReactJS & Redux interfaces, shared UI libraries, and complete REST API flows including authentication, pagination, and error handling.',
      stack: ['ReactJS', 'Redux', 'RESTful APIs', 'Responsive UI', 'Shared Library', 'Git'],
      highlights: [
        'Built reusable UI components and shared libraries to speed development and ensure visual consistency.',
        'Integrated RESTful APIs covering authentication, pagination, loading, and graceful error states.',
        'Optimized performance and responsiveness across desktop, tablet, and mobile viewports.',
        'Debugged and resolved live production issues cross-functionally to minimize downtime.'
      ],
      architecture: [
        { layer: 'Shared UI', desc: 'Consistent, reusable ReactJS component library' },
        { layer: 'State', desc: 'Centralized Redux state spanning interactive features' },
        { layer: 'REST Flows', desc: 'Authentication, pagination & explicit error/empty state handling' },
        { layer: 'Stability', desc: 'Production debugging, testing & peer code reviews' }
      ],
      deliverables: [
        'Shared ReactJS UI component library',
        'Auth + paginated RESTful API workflows',
        'Multi-viewport responsive product pages',
        'Production support & defect triage'
      ]
    },
    {
      id: 'hodo',
      index: '06',
      title: 'Healthcare Informatics Platform',
      client: 'Hodo Medical Informatics',
      company: 'Hodo Medical Informatics Solutions Pvt Ltd',
      period: '2018 – 2019',
      domain: 'Clinical & Office Healthcare UI',
      accent: 'emerald',
      filters: ['vue'],
      featured: false,
      tagline: 'Form-driven workflows and data visualizations engineered for clinical teams.',
      summary:
        'Developed Vue.js & Vuex healthcare informatics interfaces featuring form-driven entry screens and data-visualization components for clinical and office devices.',
      stack: ['Vue.js', 'Vuex', 'Data Visualization', 'Forms', 'Unit Testing', 'Responsive UI'],
      highlights: [
        'Built interactive Vue.js interfaces backed by Vuex for healthcare informatics workflows.',
        'Created form-driven and data-visualization components supporting day-to-day entry and review.',
        'Ensured responsive usability and snappy performance across clinical and office devices.',
        'Wrote unit tests and collaborated in Agile ceremonies including sprint planning and stand-ups.'
      ],
      architecture: [
        { layer: 'Clinical UI', desc: 'Form-driven data entry & review visualization components' },
        { layer: 'State', desc: 'Vuex store keeping clinical workflow state synchronized' },
        { layer: 'Devices', desc: 'Optimized layouts across desktop, tablet & clinical displays' },
        { layer: 'Process', desc: 'Unit testing & predictable Agile sprint delivery' }
      ],
      deliverables: [
        'Healthcare informatics UI modules',
        'Data-visualization & entry components',
        'Cross-device responsive clinical styling',
        'Unit test suites & API integration'
      ]
    }
  ];

  const skillGroups = [
    {
      id: 'frontend',
      index: '01',
      title: 'Frontend & State Architecture',
      accent: 'cyan',
      desc: 'Component-driven UI engineering and predictable async state across React and Vue ecosystems.',
      skills: ['ReactJS', 'Redux', 'Redux Saga', 'React Query', 'Vue.js', 'Vuex', 'JavaScript (ES6+)']
    },
    {
      id: 'platform',
      index: '02',
      title: 'Markup, Styling & Web Platform',
      accent: 'indigo',
      desc: 'Semantic, responsive, installable web interfaces built for cross-browser fidelity and speed.',
      skills: ['HTML5', 'CSS3', 'SCSS', 'PWA', 'Responsive Design', 'Cross-Browser Testing']
    },
    {
      id: 'integration',
      index: '03',
      title: 'CMS, APIs & Backend Exposure',
      accent: 'emerald',
      desc: 'Enterprise content authoring, REST/SOAP service layers, and full-stack collaboration.',
      skills: ['Adobe Experience Manager (AEM)', 'RESTful APIs', 'SOAP Web Services', 'AJAX', 'Laravel']
    },
    {
      id: 'practices',
      index: '04',
      title: 'Engineering Practices & Delivery',
      accent: 'rose',
      desc: 'End-to-end delivery habits from sprint planning and code reviews to production resilience.',
      skills: ['Performance Optimization', 'Unit Testing', 'Code Reviews', 'Agile/Scrum', 'Git', 'Production Support']
    }
  ];

  const archLayers = [
    {
      id: 'presentation',
      label: '01 · UI & Component Layer',
      accent: 'cyan',
      tools: ['ReactJS', 'Vue.js', 'HTML5', 'CSS3', 'SCSS', 'PWA'],
      summary: 'Modular, accessible, reusable component libraries built for marketing teams, consumers, and clinical/field operators.',
      proof: 'Novo Nordisk (AEM-aligned React), Humana (shared UI patterns), Skyislimit (component library), Hodo (form & data-viz UIs).'
    },
    {
      id: 'state',
      label: '02 · Client & Server State',
      accent: 'indigo',
      tools: ['Redux', 'Redux Saga', 'React Query', 'Vuex', 'JavaScript (ES6+)'],
      summary: 'Separating predictable client state transitions from async side effects, caching, pagination, and server synchronization.',
      proof: 'Humana (Redux + Vuex), Skyislimit (Redux auth/pagination/errors), Hodo (Vuex workflows), modern React Query patterns.'
    },
    {
      id: 'integration',
      label: '03 · API & Data Exchange',
      accent: 'emerald',
      tools: ['RESTful APIs', 'SOAP Web Services', 'AJAX', 'JSON / XML'],
      summary: 'Resilient service integration handling authentication, retries, error boundaries, and cross-system enterprise syncing.',
      proof: 'Rentokil CRM (REST & SOAP integrations with billing/external apps), Humana & Skyislimit (RESTful data layers).'
    },
    {
      id: 'platform',
      label: '04 · Platform, Perf & Ops',
      accent: 'rose',
      tools: ['AEM (ADO-E123)', 'Laravel', 'Code Splitting', 'Lazy Loading', 'Unit Testing', 'Git'],
      summary: 'Editor-friendly CMS architectures, bundle/render optimizations, unit testing, peer reviews, and multi-region support.',
      proof: 'Cognizant (Novo Nordisk AEM & Rentokil live support), Techversant (Vue + Laravel with code splitting & lazy loading).'
    }
  ];

  const timeline = [
    {
      period: 'Feb 2022 – Present',
      role: 'Associate - Projects',
      org: 'Cognizant Technology Solutions',
      accent: 'emerald',
      current: true,
      points: [
        'Rentokil Pest Management CRM — field service, scheduling automation, custom dashboards, REST & SOAP integrations.',
        'Novo Nordisk — ReactJS components inside AEM, rendering optimization & editor-friendly marketing templates.',
        'Humana — enterprise ReactJS/Vue.js applications with Redux & Vuex state architecture.'
      ]
    },
    {
      period: '2021 – 2022',
      role: 'Senior Software Engineer',
      org: 'Techversant Infotech Private Limited',
      accent: 'indigo',
      points: [
        'Enterprise web applications on the Vue.js + Laravel stack.',
        'Performance tuning via code splitting, lazy loading & efficient API call patterns; unit testing & code reviews.'
      ]
    },
    {
      period: '2019 – 2021',
      role: 'Software Engineer',
      org: 'Skyislimit Technologies Pvt Ltd',
      accent: 'cyan',
      points: [
        'Customer-facing ReactJS & Redux platform with shared UI component libraries.',
        'RESTful API flows for authentication, pagination, error handling & production troubleshooting.'
      ]
    },
    {
      period: '2018 – 2019',
      role: 'Associate Software Engineer',
      org: 'Hodo Medical Informatics Solutions Pvt Ltd',
      accent: 'rose',
      points: [
        'Healthcare informatics workflows with Vue.js, Vuex, form-driven UIs & data-visualization components.',
        'Cross-device responsiveness, unit testing & Agile delivery.'
      ]
    },
    {
      period: '2013 – 2017',
      role: 'B.Tech in Information Technology',
      org: 'Kerala University',
      accent: 'cyan',
      points: [
        'Bachelor of Technology in Information Technology.'
      ]
    }
  ];

  const initialOrders = [
    { id: 'WO-4821', client: 'Kochi Harbour Logistics', service: 'Rodent Control Inspection', tech: 'Arjun M.', slot: '09:30 AM', status: 'In Progress', priority: 'High' },
    { id: 'WO-4822', client: 'Silverline Bakery', service: 'Routine Pest Audit', tech: 'Unassigned', slot: '11:00 AM', status: 'Scheduled', priority: 'Medium' },
    { id: 'WO-4823', client: 'Metro Care Clinic', service: 'Sanitization Follow-up', tech: 'Meera K.', slot: '01:15 PM', status: 'Completed', priority: 'High' },
    { id: 'WO-4824', client: 'Grand Meridian Hotel', service: 'Quarterly Contract Check', tech: 'Rahul S.', slot: '03:45 PM', status: 'Scheduled', priority: 'Low' }
  ];

  return {
    profile,
    stats,
    caseStudies,
    skillGroups,
    archLayers,
    timeline,
    initialOrders
  };
})();
