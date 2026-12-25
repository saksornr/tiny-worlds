// Host diagnostic for the unchanged model-authored scene modules.
window.addEventListener('error', event => {
  const message = event.message || (event.target?.tagName === 'SCRIPT' ? 'The entry module could not be loaded.' : '');
  if (!message || document.getElementById('original-diagnostic')) return;
  const panel = document.createElement('section');
  panel.id = 'original-diagnostic';
  panel.setAttribute('role', 'alert');
  panel.style.cssText = 'position:fixed;inset:0;z-index:9999;display:grid;align-content:center;justify-items:start;padding:clamp(25px,7vw,70px);background:#eeeae0;color:#26352f;font:16px/1.5 system-ui,sans-serif;';
  const heading = document.createElement('h2');
  heading.style.cssText = 'font:400 clamp(23px,4vw,34px)/1.15 Georgia,serif;margin:0 0 .55em';
  heading.textContent = 'The original run stopped before rendering.';
  const error = document.createElement('code');
  error.style.cssText = 'overflow-wrap:anywhere;font:13px/1.5 monospace';
  error.textContent = message;
  panel.append(heading, error);
  document.body.appendChild(panel);
}, true);
