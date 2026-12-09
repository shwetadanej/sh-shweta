// ─────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE. Edit this file to change text.
//  Lines marked TODO still need your input.
// ─────────────────────────────────────────────────────────────

export const config = {
  // Free key from https://web3forms.com (enter shwetadanej@gmail.com, they email you the key).
  // Until it is set, the contact form opens the visitor's email app instead.
  web3formsKey: 'YOUR-WEB3FORMS-ACCESS-KEY', // TODO
};

export const person = {
  name: 'Shweta Danej',
  firstName: 'Shweta',
  roles: ['WordPress Pro', 'Customer Support Manager', 'Tech Lead', 'Care Lead'],
  company: 'Seahawk Media',
  companyUrl: 'https://seahawkmedia.com',
  location: 'India',
  email: 'shwetadanej@gmail.com',
  // Hero headline and intro on the Home page.
  headline: 'Your website deserves a <em class="scribble">good gardener<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14 C60 4 120 18 180 9 C220 4 260 12 296 7"></path></svg></em>.',
  intro:
    "Hi, I'm Shweta: part developer, part support lead, full-time website gardener. For nine years I've planted new WordPress sites, rescued wilting ones and kept 500+ of them fast, safe and blooming.",
  // Short bio: used in search results and social previews.
  shortBio:
    'WordPress professional with 9 years of experience in development, performance and website care. I lead support and care teams at Seahawk Media, keeping 500+ websites fast, secure and up to date.',
};

// Full bio for the About page.
export const bio = [
  'A WordPress professional based in India with nine years of hands-on experience building, fixing and looking after websites. At Seahawk Media I work as WordPress Pro, Customer Support Manager, Tech Lead and Care Lead.',
  'My career started with core PHP. In 2017 I moved to WordPress and have worked with it every day since: first as a WordPress Engineer writing custom themes, plugins and REST API integrations, and today leading the teams that support and maintain more than 500 client websites.',
  'The part of the job I enjoy most sits between the code and the client: finding the real cause of a problem, fixing it properly and explaining it in words a business owner can act on. That now includes AI. I use AI tools every day to debug faster, review code and write clearer documentation, and I help businesses whose sites were built with AI get them working the way they should.',
  'Outside work I am a plant lover with a small balcony garden at home. I look after websites the same way I look after my plants: regular attention, small fixes before they become big problems, and patience while things grow.',
];

// The garden idea behind the site. Shown on Home and About.
export const garden = {
  title: 'Why a garden?',
  text: 'I have a small balcony garden at home, and caring for plants taught me how I want to care for websites. Water them regularly, prune what slows them down, protect them from pests, and they keep growing. Neglect them, and problems take root.',
  parallels: [
    { plant: 'Watering', site: 'Regular updates and backups' },
    { plant: 'Pruning', site: 'Removing what slows a site down' },
    { plant: 'Pest control', site: 'Security checks and malware clean-up' },
    { plant: 'Sunlight', site: 'Fast hosting, caching and a CDN' },
  ],
};

export const strengths = [
  { title: 'Developer and support lead in one', text: 'I can read the error log and explain it to the client. You talk to the person who understands the problem, not a messenger.' },
  { title: 'Performance backed by numbers', text: 'I measure before and after every change. On recent optimisation work, mobile PageSpeed scores went from around 60 to above 90.' },
  { title: 'Care, not just fixes', text: 'Updates tested on staging, regular backups, uptime and security checks. Sites stay healthy long after launch.' },
  { title: 'AI as part of the workflow', text: 'AI speeds up debugging, code review and documentation. Every change is still checked by a person before it goes live.' },
];

// Six main services ("seed packets") shown on the Home and Services pages.
export const services = [
  {
    no: '01', color: 'var(--c-blush)', title: 'New websites',
    text: 'Custom WordPress and Astro websites, built to load fast and stay easy to update.',
    grows: 'A site your team can manage without calling a developer.',
    includes: ['Planning pages and structure with you', 'Custom theme or block-based build', 'Mobile-first, fast-loading pages', 'Basic SEO setup and analytics', 'Training on how to edit your content'],
  },
  {
    no: '02', color: 'var(--c-peach)', title: 'Hacked site repair',
    text: 'Malware removal, backdoor clean-up, security hardening and a written report of what happened.',
    grows: 'A clean site, protected against the same attack.',
    includes: ['Full backup before anything is touched', 'Malware and backdoor removal', 'Core, plugin and theme integrity checks', 'Password, user and file permission hardening', 'Report of the cause and what was fixed'],
  },
  {
    no: '03', color: 'var(--c-sky)', title: 'Speed optimisation',
    text: 'Core Web Vitals, caching, CDN, image and CSS/JavaScript optimisation.',
    grows: 'Mobile PageSpeed scores of 90+.',
    includes: ['PageSpeed and Core Web Vitals audit', 'Unused CSS and JavaScript removed or deferred', 'Image compression and modern formats', 'Page caching and CDN setup', 'Before-and-after report'],
  },
  {
    no: '04', color: 'var(--c-lilac)', title: 'Custom plugins & themes',
    text: 'Plugins and themes written for your exact workflow, following WordPress coding standards.',
    grows: 'Features that fit, without plugin bloat.',
    includes: ['Custom post types and fields', 'REST API endpoints and integrations', 'WP-CLI commands and admin tools', 'Block, classic and Elementor themes', 'Clean, documented, secure code'],
  },
  {
    no: '05', color: 'var(--c-sage)', title: 'Updates & Maintenance',
    text: 'Core, plugin and theme updates tested on staging, with backups, uptime and security monitoring.',
    grows: 'A site that stays healthy month after month.',
    includes: ['Core, plugin and theme updates', 'Testing on staging before going live', 'Regular backups', 'Uptime and security monitoring', 'Small fixes and change requests'],
  },
  {
    no: '06', color: 'var(--c-butter)', title: 'Everything AI',
    text: 'Fixing and finishing AI-generated websites, adding AI features and setting up AI-assisted workflows.',
    grows: 'AI that saves you time instead of creating work.',
    includes: ['Fixing and finishing AI-built websites', 'Moving AI-built sites to proper hosting', 'Adding AI features to WordPress sites', 'AI-assisted workflows for support and content', 'Guidance on using AI safely with client data'],
  },
];

// Extra services listed on the Services page.
export const moreServices = [
  { title: 'Changes to existing sites', text: 'New pages, sections, features and design changes on the site you already have, without breaking what works.' },
  { title: 'Debugging & error fixing', text: 'White screens, fatal errors, broken checkouts, plugin conflicts and email issues, found and fixed.' },
  { title: 'Change requests', text: 'A steady pair of hands for the ongoing list of small changes every business site needs.' },
];

// Results ("Proof it grows"). Keep these true; add real numbers as you get them.
export const proof = [
  { value: '60 → 90+', label: 'Mobile PageSpeed', detail: 'after removing unused CSS, deferring scripts, optimising images and tuning caching', color: 'var(--c-butter)' },
  { value: '500+', label: 'WordPress sites', detail: 'supported and maintained by the teams I lead at Seahawk Media', color: 'var(--c-blush)' },
  { value: '9 years', label: 'in WordPress', detail: 'from core PHP developer to Tech Lead and Care Lead', color: 'var(--c-sage)' },
  { value: '5', label: 'open-source plugins', detail: 'published on GitHub, from REST APIs to WP-CLI commands', color: 'var(--c-sky)' },
];

// Case studies on the Work page. Client names are kept private.
export const work = [
  {
    tag: 'Performance',
    title: 'Mobile PageSpeed from about 60 to above 90',
    context: 'A content-heavy WordPress site built with a page builder was slow on phones. Visitors waited for the main content and Google flagged poor Core Web Vitals.',
    did: ['Audited the Lighthouse report page by page', 'Removed unused CSS and deferred non-critical JavaScript', 'Compressed images and served modern formats', 'Set up page caching and a CDN'],
    result: 'Mobile PageSpeed above 90 and a noticeably faster first view.',
    tools: ['WP Rocket', 'Cloudflare', 'PageSpeed Insights'],
    metric: { from: 60, to: 92, label: 'Mobile PageSpeed' }, // TODO: confirm the exact final score
  },
  {
    tag: 'Website care',
    title: 'Keeping 500+ websites healthy',
    context: 'Hundreds of client sites across different hosts, plugins and page builders, each needing updates, backups and fast help when something breaks.',
    did: ['Updates tested on staging before going live', 'Regular backups and uptime monitoring', 'Security checks and hardening', 'Support tickets handled with clear, plain-language replies'],
    result: 'Fewer surprises for clients, and problems caught before visitors notice them.',
    tools: ['Cloudways', 'AWS', 'Cloudflare', 'WP-CLI'],
    metric: null,
  },
  {
    tag: 'Speed',
    title: 'Faster pages and a faster dashboard',
    context: 'A busy site with a slow front end and an admin area that took seconds to load each screen.',
    did: ['Profiled slow database queries with Query Monitor', 'Replaced plugins that did the same job twice', 'Added object caching', 'Cleaned up the database'],
    result: 'Quicker page loads for visitors and a dashboard the team could actually work in.',
    tools: ['Query Monitor', 'Object caching', 'MySQL'],
    metric: null,
  },
];

// Real repositories from github.com/shwetadanej
export const openSource = [
  { name: 'SD-Contributors', text: 'Select multiple authors for a post or page and show them on the front end.', url: 'https://github.com/shwetadanej/SD-Contributors' },
  { name: 'SD-REST-APIs', text: 'A custom post type with custom fields, readable and writable through the REST API.', url: 'https://github.com/shwetadanej/SD-REST-APIs' },
  { name: 'SD-WP-CLI-List-Posts', text: 'A WP-CLI command that counts published posts by author or post type.', url: 'https://github.com/shwetadanej/SD-WP-CLI-List-Posts' },
  { name: 'sd-wp-list-table', text: 'A WP List Table example with a bulk delete action.', url: 'https://github.com/shwetadanej/sd-wp-list-table' },
  { name: 'SD-Slider', text: 'A shortcode that displays an image slider.', url: 'https://github.com/shwetadanej/SD-Slider' },
];

export const process = [
  { title: 'Listen', text: 'You tell me what is wrong or what you need. I ask the questions that matter.' },
  { title: 'Audit', text: 'I measure first: speed, security, errors and code, so we fix causes, not symptoms.' },
  { title: 'Fix on staging', text: 'Changes are made and tested on a copy of your site, with a backup taken first.' },
  { title: 'Go live & explain', text: 'We publish together and you get a short, plain-language note of what changed.' },
  { title: 'Ongoing care', text: 'Updates, monitoring and someone to call when you need help.' },
];

// Tools, shown in the tabbed "toolshed".
export const tools: Record<string, { intro: string; items: string[] }> = {
  Hosting: {
    intro: 'Hosting platforms I set up, migrate between, troubleshoot and maintain sites on.',
    items: ['Cloudways', 'GoDaddy', 'InMotion Hosting', 'DreamHost', 'AWS', 'Hostinger', 'Bluehost', 'SiteGround', 'Kinsta', 'WP Engine', 'DigitalOcean', 'Cloudflare'],
  },
  AI: {
    intro: 'AI assistants I use for debugging, code review, research and documentation.',
    items: ['Claude', 'Claude Code', 'ChatGPT', 'Gemini', 'Grok', 'Microsoft Copilot', 'Perplexity'],
  },
  WordPress: {
    intro: 'The WordPress stack I build and fix with every day.',
    items: ['WordPress core', 'WooCommerce', 'Gutenberg', 'Elementor', 'ACF', 'WP-CLI', 'REST API'],
  },
  'Speed & code': {
    intro: 'Tools for performance work and development.',
    items: ['WP Rocket', 'PageSpeed Insights', 'Query Monitor', 'PHP', 'JavaScript', 'MySQL', 'Git & GitHub', 'Astro'],
  },
};

// TODO: confirm years and add details from LinkedIn.
export const experience = [
  { when: 'Now', role: 'WordPress Pro · Customer Support Manager · Tech Lead · Care Lead', org: 'Seahawk Media', text: 'Leading support and care for 500+ WordPress websites, and the technical side of client projects.' },
  { when: 'Earlier', role: 'WordPress Engineer', org: 'Differenz System', text: 'Custom themes, plugins and REST API integrations for client projects.' },
  { when: '2017', role: 'Moved from core PHP to WordPress', org: '', text: 'Learned through tutorials, forums and courses, and never looked back.' },
];

// TODO: paste 2–4 recommendations from LinkedIn. The section stays hidden until you do.
export const testimonials: { quote: string; name: string; title: string }[] = [];

export const faq = [
  { q: 'Do you work on sites you did not build?', a: 'Yes. Most of my work is fixing, speeding up and maintaining sites other people built, including sites made with AI tools.' },
  { q: 'My site was hacked. What happens first?', a: 'I take a full backup, then clean the site, close the hole that let the attack in, and send you a short report of what happened.' },
  { q: 'Will changes break my live site?', a: 'Changes are made and tested on a staging copy first, with a backup, and only then moved to your live site.' },
  { q: 'Can you help with sites not built on WordPress?', a: 'Yes, especially Astro sites and AI-generated sites. If something is outside what I do, I will tell you honestly.' },
];

export const links = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/shwetadanej/', icon: 'linkedin' },
  { label: 'GitHub', url: 'https://github.com/shwetadanej', icon: 'github' },
  { label: 'WordPress.org', url: 'https://profiles.wordpress.org/danejshweta/', icon: 'wordpress' },
  { label: 'Stack Overflow', url: 'https://meta.stackoverflow.com/users/shweta-danej', icon: 'stack' },
  { label: 'X', url: 'https://x.com/shweta_danej', icon: 'x' },
];

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services/' },
  { label: 'Work', href: '/work/' },
  { label: 'Contact', href: '/contact/' },
];
