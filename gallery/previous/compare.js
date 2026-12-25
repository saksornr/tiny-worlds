const worlds = document.querySelector('#worlds');
const viewButtons = document.querySelectorAll('[data-view][aria-pressed]');
for (const button of viewButtons) {
  button.addEventListener('click', () => {
    const view = button.dataset.view;
    worlds.dataset.view = view;
    for (const section of worlds.children) section.hidden = view !== 'both' && section.id !== view;
    for (const item of viewButtons) item.setAttribute('aria-pressed', String(item === button));
  });
}
const dialog = document.querySelector('#prompt');
document.querySelector('#brief').addEventListener('click', async () => {
  dialog.showModal();
  const text = dialog.querySelector('pre');
  if (text.dataset.loaded) return;
  try {
    const response = await fetch('prompt.txt');
    if (!response.ok) throw new Error();
    text.textContent = await response.text();
    text.dataset.loaded = 'true';
  } catch {
    text.textContent = 'Open the plain-text file below to read the prompt.';
  }
});
document.querySelector('#close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const {left, right, top, bottom} = dialog.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
});

const nanVersion = document.querySelector('#nan-version');
const nanFrame = document.querySelector('#nanbeige iframe');
const nanLink = document.querySelector('#nanbeige .caption > a');
nanVersion.addEventListener('change', () => {
  const src = nanVersion.value === 'original' ? 'runs/original/index.html' : 'nanbeige/index.html';
  nanFrame.src = src;
  nanLink.href = src;
});
