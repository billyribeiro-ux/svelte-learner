/**
 * Curriculum data — single source of truth for navigation and routing.
 * Extensible: add intermediate/advanced phases by appending to CURRICULUM.
 */

export type Lesson = {
  slug: string;
  title: string;
  shortTitle?: string;
};

export type Module = {
  id: number;
  slug: string;
  title: string;
  lessons: Lesson[];
};

export type Phase = {
  id: string;
  title: string;
  modules: Module[];
};

export const CURRICULUM: Phase[] = [
  {
    id: 'beginner',
    title: 'Beginner',
    modules: [
      {
        id: 0,
        slug: 'before-you-write-code',
        title: 'Before You Write Code',
        lessons: [
          { slug: 'what-is-programming', title: 'What Is Programming?' },
          { slug: 'how-the-web-works', title: 'How the Web Works' },
          { slug: 'setting-up-your-environment', title: 'Setting Up Your Development Environment' },
          { slug: 'how-to-think-like-a-developer', title: 'How to Think Like a Developer' },
          { slug: 'git-fundamentals', title: 'Git Fundamentals' },
          { slug: 'reading-errors', title: 'Reading Errors Like a Developer' }
        ]
      },
      {
        id: 1,
        slug: 'html',
        title: 'HTML — The Structure of the Web',
        lessons: [
          { slug: 'your-first-html-page', title: 'Your First HTML Page' },
          { slug: 'text-and-content-elements', title: 'Text and Content Elements' },
          { slug: 'links-and-images', title: 'Links and Images' },
          { slug: 'semantic-html', title: 'Semantic HTML and Page Structure' },
          { slug: 'forms-and-inputs', title: 'Forms and Inputs' },
          { slug: 'tables-and-media', title: 'Tables and Media' }
        ]
      },
      {
        id: 2,
        slug: 'css',
        title: 'CSS — Making Things Look Good',
        lessons: [
          { slug: 'css-fundamentals', title: 'CSS Fundamentals' },
          { slug: 'box-model', title: 'The Box Model and Spacing' },
          { slug: 'selectors-specificity', title: 'Selectors, Specificity, and the Cascade' },
          { slug: 'flexbox', title: 'Flexbox Layout' },
          { slug: 'css-grid', title: 'CSS Grid Layout' },
          { slug: 'responsive-design', title: 'Responsive Design' },
          { slug: 'transitions-animation', title: 'Transitions and Basic Animation' }
        ]
      },
      {
        id: 3,
        slug: 'javascript',
        title: 'JavaScript — Making Things Interactive',
        lessons: [
          { slug: 'javascript-basics', title: 'JavaScript Basics' },
          { slug: 'control-flow', title: 'Control Flow' },
          { slug: 'functions', title: 'Functions' },
          { slug: 'arrays', title: 'Arrays' },
          { slug: 'objects', title: 'Objects' },
          { slug: 'the-dom', title: 'The DOM' },
          { slug: 'async-javascript', title: 'Asynchronous JavaScript' },
          { slug: 'modern-javascript', title: 'Modern JavaScript Patterns' }
        ]
      },
      {
        id: 4,
        slug: 'typescript',
        title: 'TypeScript — JavaScript with Guardrails',
        lessons: [
          { slug: 'why-typescript', title: 'Why TypeScript?' },
          { slug: 'basic-types', title: 'Basic Types and Type Annotations' },
          { slug: 'interfaces-types', title: 'Interfaces and Type Aliases' },
          { slug: 'generics-utilities', title: 'Generics and Utility Types' }
        ]
      },
      {
        id: 5,
        slug: 'svelte',
        title: 'Svelte 5 — The Framework',
        lessons: [
          { slug: 'what-is-svelte', title: 'What Is Svelte and Why Does It Exist?' },
          { slug: 'your-first-component', title: 'Your First Component' },
          { slug: 'reactivity-state', title: 'Reactivity with $state' },
          { slug: 'derived-state', title: 'Derived State with $derived' },
          { slug: 'side-effects-effect', title: 'Side Effects with $effect' },
          { slug: 'props', title: 'Props with $props' },
          { slug: 'control-flow-templates', title: 'Control Flow in Templates' },
          { slug: 'snippets', title: 'Snippets (Not Slots)' },
          { slug: 'composition-events', title: 'Component Composition and Events' },
          { slug: 'stores', title: 'Stores and Shared State' },
          { slug: 'styling', title: 'Styling in Svelte' }
        ]
      },
      {
        id: 6,
        slug: 'sveltekit',
        title: 'SvelteKit — The Full Framework',
        lessons: [
          { slug: 'project-structure', title: 'SvelteKit Project Structure' },
          { slug: 'layouts-navigation', title: 'Layouts and Navigation' },
          { slug: 'loading-data', title: 'Loading Data' },
          { slug: 'form-actions', title: 'Form Actions' },
          { slug: 'api-routes', title: 'API Routes' },
          { slug: 'error-handling', title: 'Error Handling and Loading States' },
          { slug: 'environment-variables', title: 'Environment Variables and Configuration' }
        ]
      },
      {
        id: 7,
        slug: 'project-1',
        title: 'Project 1 — Trading Indicators Marketing Site',
        lessons: [
          { slug: 'setup-architecture', title: 'Project Setup and Architecture' },
          { slug: 'layout-navigation', title: 'Layout and Navigation' },
          { slug: 'hero-intro', title: 'Home Page — Hero and Introduction' },
          { slug: 'features-showcase', title: 'Home Page — Features and Indicators Showcase' },
          { slug: 'faq-newsletter-cta', title: 'Home Page — FAQ, Newsletter, and CTA' },
          { slug: 'indicators-page', title: 'Indicators Page' },
          { slug: 'indicator-detail', title: 'Individual Indicator Pages' },
          { slug: 'about-page', title: 'About Page' },
          { slug: 'contact-page', title: 'Contact Page' },
          { slug: 'seo-meta', title: 'SEO and Meta Tags' },
          { slug: 'accessibility', title: 'Accessibility Audit and Polish' },
          { slug: 'performance', title: 'Performance and Final Polish' },
          { slug: 'deployment', title: 'Deployment' }
        ]
      }
    ]
  },
  {
    id: 'intermediate',
    title: 'Intermediate',
    modules: [
      {
        id: 8,
        slug: 'database',
        title: 'Database and Data Layer',
        lessons: [
          { slug: 'supabase-setup', title: 'Supabase Setup' },
          { slug: 'schema-design', title: 'Schema Design' },
          { slug: 'migrations', title: 'Migrations' },
          { slug: 'server-side-queries', title: 'Server-Side Queries' },
          { slug: 'migrating-indicator-data', title: 'Migrating Indicator Data' }
        ]
      },
      {
        id: 9,
        slug: 'authentication',
        title: 'Authentication',
        lessons: [
          { slug: 'supabase-auth-overview', title: 'Supabase Auth Overview' },
          { slug: 'auth-ui-signup-signin', title: 'Auth UI — Sign Up and Sign In' },
          { slug: 'session-in-layout', title: 'Session in Layout' },
          { slug: 'auth-ui-in-header', title: 'Auth UI in Header' },
          { slug: 'oauth-optional', title: 'OAuth (Optional)' }
        ]
      },
      {
        id: 10,
        slug: 'protected-routes',
        title: 'Protected Routes and Authorization',
        lessons: [
          { slug: 'redirect-to-login', title: 'Redirect to Login' },
          { slug: 'layout-group-for-auth', title: 'Layout Group for Auth' },
          { slug: 'role-based-access', title: 'Role-Based Access' },
          { slug: 'protecting-api-routes', title: 'Protecting API Routes' }
        ]
      },
      {
        id: 11,
        slug: 'stripe-payments',
        title: 'Stripe Payments',
        lessons: [
          { slug: 'stripe-setup', title: 'Stripe Setup' },
          { slug: 'checkout-session-one-time', title: 'Checkout Session (One-Time)' },
          { slug: 'success-and-cancel-urls', title: 'Success and Cancel URLs' },
          { slug: 'subscriptions', title: 'Subscriptions' },
          { slug: 'webhooks', title: 'Webhooks' }
        ]
      },
      {
        id: 12,
        slug: 'product-delivery',
        title: 'Product Delivery',
        lessons: [
          { slug: 'license-key-generation', title: 'License Key Generation' },
          { slug: 'gated-download-routes', title: 'Gated Download Routes' },
          { slug: 'dashboard-my-purchases', title: 'Dashboard — My Purchases' },
          { slug: 'dashboard-license-keys', title: 'Dashboard — License Keys' }
        ]
      },
      {
        id: 13,
        slug: 'user-dashboard',
        title: 'User Dashboard',
        lessons: [
          { slug: 'dashboard-layout', title: 'Dashboard Layout' },
          { slug: 'purchases-list', title: 'Purchases List' },
          { slug: 'subscription-status', title: 'Subscription Status' },
          { slug: 'profile-editing', title: 'Profile Editing' }
        ]
      },
      {
        id: 14,
        slug: 'admin-dashboard',
        title: 'Admin Dashboard',
        lessons: [
          { slug: 'admin-layout-and-guard', title: 'Admin Layout and Guard' },
          { slug: 'sales-overview', title: 'Sales Overview' },
          { slug: 'subscriber-management', title: 'Subscriber Management' },
          { slug: 'indicator-management-optional', title: 'Indicator Management (Optional)' }
        ]
      },
      {
        id: 15,
        slug: 'email-notifications',
        title: 'Email Notifications',
        lessons: [
          { slug: 'email-provider-setup', title: 'Email Provider Setup' },
          { slug: 'email-templates', title: 'Email Templates' },
          { slug: 'sending-from-server', title: 'Sending from Server' },
          { slug: 'purchase-confirmation-email', title: 'Purchase Confirmation Email' }
        ]
      },
      {
        id: 16,
        slug: 'animations-ux',
        title: 'SvelteKit Animations and UX',
        lessons: [
          { slug: 'view-transitions-api', title: 'View Transitions API' },
          { slug: 'custom-transition-css', title: 'Custom Transition CSS' },
          { slug: 'view-transition-name-shared-elements', title: 'view-transition-name for Shared Elements' },
          { slug: 'prefers-reduced-motion', title: 'prefers-reduced-motion' }
        ]
      },
      {
        id: 17,
        slug: 'remote-functions',
        title: 'Remote Functions (Advanced)',
        lessons: [
          { slug: 'what-are-remote-functions', title: 'What Are Remote Functions?' },
          { slug: 'setting-up-remote-functions', title: 'Setting Up Remote Functions' },
          { slug: 'query-form-command', title: 'Query, Form, Command' },
          { slug: 'validation-with-zod', title: 'Validation with Zod' }
        ]
      }
    ]
  },
  {
    id: 'advanced1',
    title: 'Advanced 1',
    modules: [
      {
        id: 18,
        slug: 'rust-backend',
        title: 'Rust Backend Foundation',
        lessons: [
          { slug: 'rust-project-setup', title: 'Rust Project Setup' },
          { slug: 'sqlx-setup-migrations', title: 'SQLx Setup and Migrations' },
          { slug: 'rest-api-symbols-ohlcv', title: 'REST API: Symbols and OHLCV' },
          { slug: 'rest-api-watchlist', title: 'REST API: Watchlist' },
          { slug: 'cors-error-handling', title: 'CORS and Error Handling' },
          { slug: 'health-check-config', title: 'Health Check and Config' }
        ]
      },
      {
        id: 19,
        slug: 'websocket-realtime',
        title: 'WebSocket Real-Time Layer',
        lessons: [
          { slug: 'axum-websocket-handler', title: 'Axum WebSocket Handler' },
          { slug: 'websocket-message-protocol', title: 'Message Protocol' },
          { slug: 'broadcast-tokio-channels', title: 'Broadcast with Tokio Channels' },
          { slug: 'svelte-websocket-client', title: 'Svelte WebSocket Client with $effect' },
          { slug: 'reconnection-backoff', title: 'Reconnection with Exponential Backoff' }
        ]
      },
      {
        id: 20,
        slug: 'advanced-svelte5-patterns',
        title: 'Advanced Svelte 5 Patterns',
        lessons: [
          { slug: 'effect-gsap-scrolltrigger', title: '$effect for GSAP and ScrollTrigger' },
          { slug: 'animate-flip-sortable-watchlist', title: 'animate:flip for Sortable Watchlist' },
          { slug: 'transitions-fly-fade', title: 'transition:fly and transition:fade' },
          { slug: 'view-transitions-api', title: 'View Transitions API' },
          { slug: 'tick-chart-interpolation', title: 'tick() for Chart Interpolation' }
        ]
      },
      {
        id: 21,
        slug: '3d-charts-threlte',
        title: '3D Charts with Threlte',
        lessons: [
          { slug: 'threlte-scene-setup', title: 'Threlte Scene Setup' },
          { slug: 'candlestick-geometry', title: '3D Candlestick Geometry' },
          { slug: 'volume-surface', title: 'Volume Surface' },
          { slug: 'state-driven-updates', title: '$state-Driven Updates' },
          { slug: 'gsap-camera-flythrough', title: 'GSAP Camera Fly-Through' }
        ]
      },
      {
        id: 22,
        slug: 'gsap-scroll-driven-ui',
        title: 'GSAP and Scroll-Driven UI',
        lessons: [
          { slug: 'scrolltrigger-pinning', title: 'ScrollTrigger Pinning' },
          { slug: 'scrubbed-timeline', title: 'Scrubbed Timeline' },
          { slug: 'prefers-reduced-motion', title: 'prefers-reduced-motion' },
          { slug: 'performance-will-change', title: 'Performance: will-change and contain' }
        ]
      },
      {
        id: 23,
        slug: 'observability-production',
        title: 'Observability and Production',
        lessons: [
          { slug: 'structured-logging', title: 'Structured Logging (tracing)' },
          { slug: 'health-metrics', title: 'Health and Metrics' },
          { slug: 'integration-tests', title: 'Integration Tests' },
          { slug: 'docker-compose', title: 'Docker Compose' },
          { slug: 'deployment', title: 'Deployment' }
        ]
      }
    ]
  },
  {
    id: 'advanced2',
    title: 'Advanced 2',
    modules: [
      {
        id: 24,
        slug: 'configurator-architecture',
        title: 'Product Configurator Architecture',
        lessons: [
          { slug: 'monorepo-setup', title: 'Monorepo and Project Setup' },
          { slug: 'product-schema', title: 'Product Schema' },
          { slug: 'rest-api-products', title: 'REST API: Products and Options' },
          { slug: 'rest-api-quote', title: 'REST API: Quote' },
          { slug: 'sveltekit-data-loading', title: 'SvelteKit Data Loading' }
        ]
      },
      {
        id: 25,
        slug: 'threlte-3d-scene',
        title: 'Threlte 3D Scene',
        lessons: [
          { slug: 'scene-camera-lighting', title: 'Scene, Camera, Lighting' },
          { slug: 'gltf-loading', title: 'GLTF Loading' },
          { slug: 'material-color-swaps', title: 'Material and Color Swaps' },
          { slug: 'lod-texture-streaming', title: 'LOD and Texture Streaming' },
          { slug: 'hdri-environment', title: 'HDRI Environment' },
          { slug: 'state-driven-model-updates', title: '$state-Driven Model Updates' }
        ]
      },
      {
        id: 26,
        slug: 'gsap-camera-animation',
        title: 'GSAP Camera and Object Animation',
        lessons: [
          { slug: 'camera-flythrough', title: 'Camera Fly-Through' },
          { slug: 'object-animation', title: 'Object Animation (Doors, Wheels)' },
          { slug: 'scrolltrigger-scroll-explore', title: 'ScrollTrigger Scroll-to-Explore' },
          { slug: 'timeline-sequencing', title: 'Timeline Sequencing' },
          { slug: 'interactive-hotspots', title: 'Interactive Hotspots' }
        ]
      },
      {
        id: 27,
        slug: 'configuration-ux',
        title: 'Configuration UX',
        lessons: [
          { slug: 'derived-cascading-options', title: '$derived for Cascading Options' },
          { slug: 'animate-flip-option-cards', title: 'animate:flip for Option Cards' },
          { slug: 'url-state-sync', title: 'URL State Sync' },
          { slug: 'shareable-config-links', title: 'Shareable Config Links' },
          { slug: 'form-persistence', title: 'Form Persistence' }
        ]
      },
      {
        id: 28,
        slug: 'performance-accessibility',
        title: 'Performance and Accessibility',
        lessons: [
          { slug: 'model-lod-frustum', title: 'Model LOD and Frustum Culling' },
          { slug: 'reduced-motion-fallbacks', title: 'Reduced-Motion Fallbacks' },
          { slug: 'keyboard-aria', title: 'Keyboard Navigation and ARIA' },
          { slug: 'lighthouse-bundle-splitting', title: 'Lighthouse Audit and Bundle Splitting' }
        ]
      },
      {
        id: 29,
        slug: 'quote-backend-integration',
        title: 'Quote and Backend Integration',
        lessons: [
          { slug: 'quote-validation', title: 'Quote Endpoint Validation' },
          { slug: 'pricing-rules-engine', title: 'Pricing Rules Engine' },
          { slug: 'pdf-summary-generation', title: 'PDF or Summary Generation' },
          { slug: 'e2e-tests', title: 'End-to-End Tests' },
          { slug: 'docker-deployment', title: 'Docker and Deployment' }
        ]
      }
    ]
  }
];

/** Get lesson by phase, module id, and lesson index */
export function getLesson(phaseId: string, moduleId: number, lessonIndex: number): { phase: Phase; module: Module; lesson: Lesson } | null {
  const phase = CURRICULUM.find((p) => p.id === phaseId);
  if (!phase) return null;
  const module = phase.modules.find((m) => m.id === moduleId);
  if (!module) return null;
  const lesson = module.lessons[lessonIndex];
  if (!lesson) return null;
  return { phase, module, lesson };
}

/** Get next lesson in sequence */
export function getNextLesson(phaseId: string, moduleId: number, lessonIndex: number): { phaseId: string; moduleId: number; lessonIndex: number } | null {
  const phase = CURRICULUM.find((p) => p.id === phaseId);
  if (!phase) return null;
  const module = phase.modules.find((m) => m.id === moduleId);
  if (!module) return null;
  if (lessonIndex < module.lessons.length - 1) {
    return { phaseId, moduleId, lessonIndex: lessonIndex + 1 };
  }
  const moduleIdx = phase.modules.findIndex((m) => m.id === moduleId);
  if (moduleIdx < phase.modules.length - 1) {
    const nextModule = phase.modules[moduleIdx + 1];
    return { phaseId, moduleId: nextModule.id, lessonIndex: 0 };
  }
  return null;
}

/** Get previous lesson */
export function getPrevLesson(phaseId: string, moduleId: number, lessonIndex: number): { phaseId: string; moduleId: number; lessonIndex: number } | null {
  if (lessonIndex > 0) {
    return { phaseId, moduleId, lessonIndex: lessonIndex - 1 };
  }
  const phase = CURRICULUM.find((p) => p.id === phaseId);
  if (!phase) return null;
  const moduleIdx = phase.modules.findIndex((m) => m.id === moduleId);
  if (moduleIdx <= 0) return null;
  const prevModule = phase.modules[moduleIdx - 1];
  return { phaseId, moduleId: prevModule.id, lessonIndex: prevModule.lessons.length - 1 };
}

/** Build lesson URL path */
export function lessonPath(phaseId: string, moduleId: number, lessonIndex: number): string {
  const phase = CURRICULUM.find((p) => p.id === phaseId);
  const module = phase?.modules.find((m) => m.id === moduleId);
  const lesson = module?.lessons[lessonIndex];
  if (!phase || !module || !lesson) return `/${phaseId}`;
  return `/${phaseId}/module/${moduleId}/lesson/${lesson.slug}`;
}
