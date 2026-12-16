// Preserve incoming links to sections that moved to another page.
const fragment = window.location.hash;
const sectionPages = {
  '#aboutme': 'about.html',
  '#industryhistory': 'experience.html',
  '#proj': 'projects.html',
  '#pub': 'publications.html',
};

if (window.location.pathname.endsWith('/how-i-work.html')) {
  window.location.replace('about.html' + window.location.search + (fragment || '#how-i-work'));
} else if (Object.hasOwn(sectionPages, fragment)) {
  window.location.replace(sectionPages[fragment] + window.location.search);
} else if (fragment.startsWith('#project-')) {
  window.location.replace('projects.html' + window.location.search + fragment);
} else if (/^#(?:pub|draft|talk)-/.test(fragment)) {
  window.location.replace('publications.html' + window.location.search + fragment);
}
