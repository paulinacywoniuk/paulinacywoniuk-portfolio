/* ============================================================
   projects.js — the ORDER of your project pages, in one place.

   Used by the "Next project" link at the bottom of every
   project page: it finds the page you're on in this list and
   links to the one after it. After the last project it loops
   back to the first.

   To reorder the "next" chain, move the lines.
   To add a project, add a line with its address, title and logo.

   Also used by the small project carousel on the homepage
   (that's what `image` is for).
   ============================================================ */
export const projectOrder = [
  { href: '/portfolio/echoes-design', image: '/portfolio/listing/echoes.jpg', title: 'Echoes of Abandonment', logo: '/portfolio/echoes/echoes-logo.svg' },
  { href: '/portfolio/irdeto', image: '/portfolio/listing/irdeto.jpg',        title: 'Irdeto Visual Design',  logo: '/portfolio/irdeto/irdeto-logo.png' },
  { href: '/portfolio/roots', image: '/portfolio/listing/roots.jpg', title: 'Roots Film Festival', logo: '/portfolio/roots/roots-logo.png', cardFocus: '35% 50%' },
  { href: '/portfolio/craftiplays', image: '/portfolio/listing/lands-of-magic.jpg',   title: 'Lands of Magic',        logo: '/portfolio/craftiplays/craftiplays-logo.png' },
  { href: '/portfolio/nl12-vr', image: '/portfolio/listing/nl12.jpg',       title: 'NL12 VR Production',    logo: '/portfolio/nl12/nl12-logo.jpg', logoCover: true },
];
