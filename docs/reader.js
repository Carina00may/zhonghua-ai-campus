const select = document.querySelector('#chapters')
const previous = document.querySelector('#prev')
const next = document.querySelector('#next')
async function loadChapters() {
  const response = await fetch('chapters.json')
  if (!response.ok) throw Error()
  const chapters = await response.json()
  for (const [i, chapter] of chapters.entries()) select.add(new Option(chapter.number + ' · ' + chapter.title, i))
  function show(index) {
    select.selectedIndex = index
    const chapter = chapters[index]
    document.querySelector('#title').textContent = chapter.title
    document.querySelector('#story').replaceChildren(...chapter.lines.map(line => {
      const paragraph = document.createElement('p')
      paragraph.textContent = line
      return paragraph
    }))
    previous.disabled = index === 0
    next.disabled = index === chapters.length - 1
  }
  select.onchange = () => show(select.selectedIndex)
  previous.onclick = () => show(select.selectedIndex - 1)
  next.onclick = () => show(select.selectedIndex + 1)
  show(0)
}
loadChapters().catch(() => { document.querySelector('#story').textContent = '章节未能载入，请刷新页面重试。' })
