const find = selector => document.querySelector(selector)
const filters = find('#filters')
const papers = find('#papers')

function element(tag, ...children) {
  const node = document.createElement(tag)
  node.append(...children)
  return node
}

function publication([year, type, title, authors, journal, doi]) {
  const titleLink = element('a', title)
  const doiLink = element('a', 'DOI')
  doiLink.className = 'doi'
  doiLink.setAttribute('aria-label', 'DOI for ' + title)
  titleLink.href = doiLink.href = 'https://doi.org/' + doi
  const body = element('div', element('h3', titleLink))
  const name = 'Kai L. Metzner'
  const index = authors.indexOf(name)
  if (index < 0) body.append(authors)
  else body.append(authors.slice(0, index), element('strong', name), authors.slice(index + name.length))
  body.append(element('em', journal))
  return element('article', element('time', String(year)), body, doiLink)
}

function show(category) {
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.textContent === category))
  }
  const selected = outputs.filter(row => category === 'All' || row[1] === category)
  papers.replaceChildren(...selected.map(publication))
}

for (const name of new Set(['All', ...outputs.map(row => row[1])])) {
  const button = element('button', name)
  button.addEventListener('click', () => show(name))
  filters.append(button)
}
show('All')

const experience = find('#history')
for (const [name, items] of Object.entries(career)) {
  const section = element('details', element('summary', name))
  for (const [year, text] of items) section.append(element('p', element('time', year), text))
  if (name === 'Appointments and education') {
    section.open = true
    experience.prepend(section)
  } else experience.append(section)
}
for (const [year, name, host] of awards) {
  find('#prizes').append(element('div', element('time', year), element('p', element('strong', name), host)))
}

const toggle=open=>{find('#nav').classList.toggle('open',open);find('#menu').setAttribute('aria-expanded',open)}
find('#menu').onclick=()=>toggle(!find('#nav').classList.contains('open'))
find('nav').onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
function highlight(){
 const links=[...document.querySelectorAll('nav a')]
 const current=innerHeight+scrollY>=document.body.scrollHeight-3?links.at(-1):links.filter(a=>find(a.hash).getBoundingClientRect().top<130).pop()
 links.forEach(a=>a===current?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
}
window.addEventListener('scroll',highlight)
highlight()

function revealAwards(){find('#awards').open=true}
find('a[href="#awards"]').addEventListener('click',revealAwards)
if(location.hash==='#awards')revealAwards()
