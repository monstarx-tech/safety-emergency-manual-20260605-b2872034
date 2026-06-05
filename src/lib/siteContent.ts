export const siteContent = {
  brand: {
    name: 'Highrise Ready',
    tagline: 'Prepared Buildings. Calm Residents.',
    description:
      'Highrise Ready is a specialty emergency-preparedness studio for mid- and high-rise residential buildings in dense cities. We work with property managers and condo boards to design building-specific evacuation routes, in-unit safety checklists, and multilingual resident guides. Each building gets a tailored digital safety portal that turns dense emergency binders into clear, visual plans residents will actually read and use.',
    location: 'Chicago, IL',
    email: 'safety@highriseready.com',
    phone: '+1 (312) 555-0142'
  },
  navigation: {
    items: [
      { label: 'Approach', href: '#process' },
      { label: 'Building Assets', href: '#artifacts' },
      { label: 'Readiness Levels', href: '#packages' },
      { label: 'Start', href: '#start' }
    ],
    status: 'Today: No Active Alerts'
  },
  situationOverview: {
    eyebrow: 'Situation Overview',
    headline: 'One-size-fits-all emergency plans fail in real buildings.',
    paragraphs: [
      'In dense residential towers, emergency binders and generic notices rarely match how people actually move through corridors, stairwells, and shared spaces.',
      'When residents cannot quickly connect instructions to their own floor and unit location, even well-intended plans become hard to use under stress.'
    ],
    stats: [
      { value: '68%', label: 'of residents we survey cannot name their nearest stairwell' },
      { value: '41%', label: 'say they have never read the full lobby safety binder' },
      { value: '22', label: 'story towers typically need floor-specific instruction layers' }
    ],
    collageImages: [
      {
        src: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80',
        alt: 'Urban residential skyline at dusk with many lit apartment windows'
      },
      {
        src: 'https://images.pexels.com/photos/7534168/pexels-photo-7534168.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Close-up of apartment building mailboxes and intercom panel'
      },
      {
        src: 'https://cdn.pixabay.com/photo/2017/08/06/10/13/corridor-2592455_1280.jpg',
        alt: 'Residential stairwell corridor with emergency exit signage'
      }
    ]
  },
  hero: {
    headline: 'Your building’s emergency plan, finally built for real residents.',
    subheadline:
      'We map your stairwells, design clear floor-by-floor guides, and launch a resident portal so everyone in your highrise knows exactly what to do and where to go.',
    primaryCta: { label: 'Schedule a Building Readiness Call', href: '#start' },
    secondaryCta: { label: 'Preview a Sample Resident Portal', href: '#artifacts' },
    proofPoints: [
      'Designed with fire marshals',
      'Multilingual resident guides',
      'Portal branded to your building name'
    ],
    badges: [
      'Plans reviewed by a licensed fire safety advisor',
      'Member: Urban Emergency Coordinators Network',
      'Built for compliance and resident adoption'
    ],
    image: {
      src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80',
      alt: 'Architectural floor plan blueprint with routes and marked stair icons'
    }
  },
  process: {
    id: 'process',
    eyebrow: 'Plan • Build • Run',
    heading: 'A practical deployment flow for busy property teams.',
    steps: [
      {
        code: 'A',
        title: 'Assess the Building',
        description: 'Site walk-through, stairwell mapping, and equipment check.',
        detail: 'We document egress routes, choke points, and notice locations floor by floor.'
      },
      {
        code: 'B',
        title: 'Design the Plan',
        description: 'Custom floor diagrams, unit door inserts, and lobby boards.',
        detail: 'Every artifact is formatted for resident readability, not just compliance filing.'
      },
      {
        code: 'C',
        title: 'Deploy the Portal',
        description: 'Resident login, text and email notifications, drill scheduling.',
        detail: 'Managers receive update controls and version tracking across plan revisions.'
      }
    ],
    microCta: {
      label: 'Download the full 12-point readiness checklist',
      href: 'mailto:safety@highriseready.com?subject=12-point%20readiness%20checklist%20request'
    }
  },
  artifactGallery: {
    id: 'artifacts',
    eyebrow: 'Building Assets',
    heading: 'From corridors to phone screens, every asset is coordinated.',
    link: { label: 'See how this looked in a 22-story building in Chicago', href: '#start' },
    images: [
      {
        label: 'Lobby Evacuation Board',
        src: 'https://images.pexels.com/photos/3952234/pexels-photo-3952234.jpeg?auto=compress&cs=tinysrgb&w=1400',
        alt: 'Building lobby wall with posted evacuation map and emergency instructions'
      },
      {
        label: 'Stairwell Language-Ready Poster',
        src: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1400&q=80',
        alt: 'Emergency exit corridor with multilingual safety signage'
      },
      {
        label: 'In-Unit Guide for Every Door',
        src: 'https://images.pexels.com/photos/7061412/pexels-photo-7061412.jpeg?auto=compress&cs=tinysrgb&w=1400',
        alt: 'Apartment door with posted safety notice and evacuation instructions'
      },
      {
        label: 'Staff Readiness Binder',
        src: 'https://cdn.pixabay.com/photo/2016/11/29/02/05/adult-1867743_1280.jpg',
        alt: 'Property manager desk with checklist clipboard and building plan binder'
      },
      {
        label: 'Resident Mobile Portal',
        src: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1400&q=80',
        alt: 'Smartphone screen showing emergency alert and evacuation instructions'
      },
      {
        label: 'On-Site Resident Briefings',
        src: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1400',
        alt: 'Condominium residents meeting with property management over safety plans'
      },
      {
        label: 'Building Exterior Reference',
        src: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?auto=format&fit=crop&w=1400&q=80',
        alt: 'High-rise residential building exterior at night with many lit windows'
      },
      {
        label: 'Drill Report Snapshot',
        src: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1400',
        alt: 'Printed emergency drill report and safety audit forms on table'
      }
    ]
  },
  stakeholderPerspective: {
    heading: 'One plan, two perspectives.',
    residents: {
      title: 'For Residents',
      narrative:
        'Instructions are designed for fast understanding at unit level, hallway level, and floor level.',
      bullets: [
        'Step-by-step “What to do if…” cards',
        'Clear visuals instead of dense paragraphs',
        'Floor-specific instructions for your wing',
        'Mobile access in preferred language'
      ],
      quote: '“I know exactly which stairwell my kids should use.”',
      image: {
        src: 'https://images.pexels.com/photos/4246112/pexels-photo-4246112.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Family in apartment hallway near a posted safety notice'
      }
    },
    managers: {
      title: 'For Property Teams',
      narrative:
        'Operations teams get clear controls, drill documentation, and update history without manual binder chaos.',
      bullets: [
        'Documented drills and participation metrics',
        'Change log for every plan update',
        'One portal across multiple buildings',
        'Board-ready evidence for compliance reviews'
      ],
      quote: '“I can prove to the board that we’re drill-ready.”',
      image: {
        src: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80',
        alt: 'Property manager with clipboard reviewing building safety plans'
      }
    }
  },
  evidenceStrip: {
    items: [
      {
        title: 'Compliance',
        text: 'Aligned with local fire and building codes and reviewed by a licensed fire safety advisor.'
      },
      {
        title: 'Partners',
        text: 'Member: Urban Emergency Coordinators Network with local response-planning collaborators.'
      },
      {
        title: 'Impact',
        text: 'Average resident drill participation up 37% after portal launch.'
      },
      {
        title: 'Adoption',
        text: 'Resident portal activation reaches 82% in the first 60 days on average.'
      }
    ]
  },
  packages: {
    id: 'packages',
    heading: 'Readiness levels built for your building scale.',
    note: 'All tiers include a dedicated kickoff and resident launch materials.',
    tiers: [
      {
        name: 'Core',
        useCase: 'For smaller or single mid-rise buildings.',
        priceHint: 'from $3,500 / building',
        cta: 'Talk to us about Core',
        features: [
          'On-site walkthrough and stair mapping',
          'Custom evacuation boards',
          'Printed in-unit safety inserts',
          'Resident PDF safety pack'
        ]
      },
      {
        name: 'Plus',
        useCase: 'For larger highrises needing deeper resident engagement.',
        priceHint: 'from $7,200 / building',
        cta: 'Talk to us about Plus',
        featured: true,
        features: [
          'Everything in Core',
          'Multilingual signage suite',
          'Resident portal setup',
          'Annual drill planning'
        ]
      },
      {
        name: 'Portfolio',
        useCase: 'For owners and managers with multiple buildings.',
        priceHint: 'from $14,000 / portfolio',
        cta: 'Talk to us about Portfolio',
        features: [
          'Everything in Plus',
          'Central multi-building dashboard',
          'Quarterly readiness reviews',
          'Portfolio-wide drill coordination'
        ]
      }
    ]
  },
  conversion: {
    id: 'start',
    heading: 'Start a Building Readiness Check',
    subcopy:
      'No commitment, no sales deck—just a 20-minute walkthrough of your current plan and your next practical steps.',
    fields: [
      { name: 'buildings', label: 'Number of buildings', type: 'text', placeholder: 'e.g., 3' },
      { name: 'floors', label: 'Typical floor count', type: 'text', placeholder: 'e.g., 22 floors' },
      { name: 'city', label: 'City', type: 'text', placeholder: 'e.g., Chicago' },
      { name: 'role', label: 'Role', type: 'text', placeholder: 'Property manager, board member, etc.' },
      {
        name: 'concern',
        label: 'What worries you most in an emergency?',
        type: 'textarea',
        placeholder: 'Share your biggest readiness concern...'
      }
    ],
    submitLabel: 'Request My Readiness Review',
    expectationTitle: 'What you can expect',
    expectationBullets: [
      'We’ll ask about your current plan',
      'We’ll flag any obvious gaps',
      'You’ll get a simple next-step plan'
    ]
  }
} as const

export type SiteContent = typeof siteContent
