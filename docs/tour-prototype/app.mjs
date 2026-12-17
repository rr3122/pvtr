import { lessons } from './lessons.mjs';

const byId = (id) => document.getElementById(id);
const navigation = byId('lesson-nav');
let current = 0;

function render() {
  const requested = decodeURIComponent(location.hash.slice(1));
  const found = lessons.findIndex((lesson) => lesson.id === requested);
  current = found < 0 ? 0 : found;
  const lesson = lessons[current];
  byId('step-label').textContent = `STEP ${current + 1} OF ${lessons.length}`;
  byId('progress-label').textContent = `${Math.round(((current + 1) / lessons.length) * 100)}%`;
  byId('progress-fill').style.width = `${((current + 1) / lessons.length) * 100}%`;
  for (const field of ['chapter', 'title', 'goal', 'explanation', 'command', 'expect']) {
    byId(field).textContent = lesson[field];
  }
  const link = byId('source-link');
  link.textContent = lesson.linkText;
  link.href = lesson.link;
  byId('previous').disabled = current === 0;
  byId('next').disabled = current === lessons.length - 1;
  byId('next').innerHTML = current === lessons.length - 1 ? 'Tour complete' : 'Next lesson <span aria-hidden="true">→</span>';
  byId('copy-command').textContent = 'Copy command';
  navigation.replaceChildren(...lessons.map((item, index) => {
    const anchor = document.createElement('a');
    anchor.href = `#${item.id}`;
    anchor.textContent = `${String(index + 1).padStart(2, '0')}  ${item.title}`;
    if (index === current) anchor.setAttribute('aria-current', 'step');
    return anchor;
  }));
  document.title = `${lesson.title} - Tour of Privateer`;
}

byId('previous').addEventListener('click', () => { location.hash = lessons[current - 1].id; });
byId('next').addEventListener('click', () => {
  if (current < lessons.length - 1) location.hash = lessons[current + 1].id;
});
byId('copy-command').addEventListener('click', async (event) => {
  const button = event.currentTarget;
  try {
    await navigator.clipboard.writeText(lessons[current].command);
    button.textContent = 'Copied';
    setTimeout(() => { button.textContent = 'Copy command'; }, 1800);
  } catch {
    button.textContent = 'Select the text to copy';
  }
});
window.addEventListener('hashchange', () => {
  render();
  byId('content').focus();
});
render();
