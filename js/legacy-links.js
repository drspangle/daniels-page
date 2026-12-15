// Preserve incoming links to sections of the former single-page site.
const fragment = window.location.hash;
const sectionPages = {
  '#aboutme': 'about.html',
  '#industryhistory': 'experience.html',
  '#proj': 'projects.html',
  '#pub': 'publications.html',
};

if (Object.hasOwn(sectionPages, fragment)) {
  window.location.replace(sectionPages[fragment] + window.location.search);
} else if (fragment.startsWith('#project-')) {
  window.location.replace('projects.html' + window.location.search + fragment);
} else if (/^#(?:pub|draft|talk)-/.test(fragment)) {
  window.location.replace('publications.html' + window.location.search + fragment);
}
