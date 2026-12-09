import { localized } from './language.js';

function assetDatabase() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('playbanana-assets', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('images', { autoIncrement: true });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export function initStudio(capture, useAsScene) {
  const $ = id => document.getElementById(id);
  const api = window.zenmux, refs = [], db = assetDatabase();
  let current, scale = 1, x = 0, y = 0, drag;
  function button(root, url, label, click, removable = false) {
    const b = document.createElement('button'), img = new Image();
    img.src = url; img.alt = label; img.loading = 'lazy'; b.append(img);
    if (removable) {
      const cross = document.createElement('span'); cross.textContent = '×'; b.append(cross);
    }
    b.onclick = click; root.append(b);
    return b;
  }
  function addRef(url) {
    const b = button($('refs'), url, localized('Remove reference','移除参考图'), () => {
      refs.splice([...$('refs').children].indexOf(b), 1); b.remove();
    }, true);
    refs.push(url);
  }
  async function importFiles(files) {
    for (const file of files.filter(f => f?.type.startsWith('image/'))) {
      const bitmap = await createImageBitmap(file);
      const canvas = document.createElement('canvas');
      canvas.width = bitmap.width; canvas.height = bitmap.height;
      canvas.getContext('2d').drawImage(bitmap,0,0); bitmap.close();
      addRef(canvas.toDataURL('image/png'));
    }
  }
  const report = error => { $($('studio').open ? 'artStatus' : 'renderStatus').textContent = error.message; };
  $('refPick').onclick = () => $('refFiles').click();
  $('refFiles').onchange = e => { importFiles([...e.target.files]).catch(report); e.target.value = ''; };
  document.addEventListener('paste', e => {
    if (!$('studio').open && !e.target.closest?.('#renderPanel')) return;
    if ($('viewer').open) return;
    const files = [...e.clipboardData.files].filter(f => f.type.startsWith('image/'));
    if (files.length) { e.preventDefault(); importFiles(files).catch(report); }
  });
  function draw() { $('artImage').style.transform = `translate(${x}px,${y}px) scale(${scale})`; }
  function fit() { x = y = 0; scale = 1; draw(); }
  function zoom(factor, dx=0, dy=0) {
    const next = Math.max(0.1, Math.min(16, scale*factor));
    x = dx + (x-dx)*next/scale; y = dy + (y-dy)*next/scale; scale = next; draw();
  }
  function preview(url) {
    current = url; $('artImage').src = url; $('previewStatus').textContent = '';
    fit(); $('viewer').showModal();
  }
  function addAsset(url) {
    for (const root of [$('sideAssets'), $('assets')]) {
      const b = button(root, url, localized('Open image','查看图像'), () => preview(url));
      root.prepend(b);
    }
  }
  async function loadAssets() {
    const req = (await db).transaction('images').objectStore('images').openCursor();
    req.onsuccess = () => { const c = req.result; if (c) { addAsset(c.value); c.continue(); } };
    req.onerror = () => report(req.error);
  }
  loadAssets().catch(report);
  $('studioOpen').hidden = false;
  function openStudio() {
    $('studioInputs').append($('artInputs'));
    $('studio').showModal();
  }
  $('studioOpen').onclick = openStudio;
  $('studio').onclose = () => $('sideInputs').append($('artInputs'));
  $('aiMode').onchange = () => { $('targets').hidden = $('aiMode').value !== 'objects'; };
  $('renderPanel').hidden = false;
  $('renderView').onclick = () => generate(true);
  $('makeArt').onclick = () => generate(false);
  async function generate(quick) {
    const status = quick ? $('renderStatus') : $('artStatus');
    const mode = $('aiMode').value;
    const prompt = $('promptText').value.trim();
    if (mode === 'blank' && !prompt) { status.textContent = 'Enter a prompt.'; return; }
    $('renderView').disabled = $('makeArt').disabled = true;
    try {
      if (!await api.configured()) { $('settings').click(); return; }
      const images = [...refs];
      let instruction = prompt, snapshot;
      if (mode !== 'blank') {
        snapshot = capture(mode === 'objects');
        images.unshift(snapshot.source);
        if (snapshot.mask) {
          images.splice(1, 0, snapshot.mask);
          instruction = 'Edit only the white regions of the second image (selection mask) in the first image. Return the full edited first image, exactly aligned, with unchanged framing. Later images are visual references. ' + prompt;
        } else instruction = 'Render the first image as a finished scene. Preserve its camera, object placement and lighting. Additional images are references. ' + prompt;
      }
      status.textContent = 'Generating…';
      let url = await api.createImage(instruction, images);
      if (snapshot?.mask) url = await compositeEdit(snapshot, url);
      const connection = await db;
      await new Promise((resolve,reject) => {
        const tx = connection.transaction('images','readwrite');
        tx.objectStore('images').add(url);
        tx.oncomplete = resolve; tx.onabort = () => reject(tx.error);
      });
      addAsset(url); status.textContent = 'Added to local assets.';
      if (!quick && $('studio').open && !$('viewer').open) preview(url);
    } catch (e) { status.textContent = e.message; }
    finally { $('renderView').disabled = $('makeArt').disabled = false; }
  }
  const area = $('imageArea');
  area.onwheel = e => {
    e.preventDefault(); const r = area.getBoundingClientRect();
    zoom(Math.exp(-e.deltaY*0.002),e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2);
  };
  area.onpointerdown = e => { area.setPointerCapture(e.pointerId); drag = [e.clientX-x,e.clientY-y]; };
  area.onpointermove = e => { if (drag) { x=e.clientX-drag[0]; y=e.clientY-drag[1]; draw(); } };
  area.onlostpointercapture = () => { drag = null; };
  $('fit').onclick = fit; $('zoomIn').onclick = () => zoom(1.25); $('zoomOut').onclick = () => zoom(0.8);
  $('saveArt').onclick = () => api.saveImage(current).catch(e => $('previewStatus').textContent = e.message);
  $('copyArt').onclick = async () => {
    try { await api.copyImage(current); $('previewStatus').textContent = 'Copied.'; }
    catch (e) { $('previewStatus').textContent = e.message; }
  };
  $('useRef').onclick = () => { addRef(current); $('viewer').close(); if (!$('studio').open) openStudio(); };
  $('useScene').onclick = async () => {
    await useAsScene(current); $('viewer').close(); $('studio').close();
  };
}

async function compositeEdit({ source, mask }, output) {
  const [original, selection, edit] = await Promise.all([source, mask, output].map(async url => {
    const img = new Image(); img.src = url; await img.decode(); return img;
  }));
  const canvas = document.createElement('canvas');
  canvas.width = original.width; canvas.height = original.height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(selection, 0, 0);
  const alpha = ctx.getImageData(0, 0, canvas.width, canvas.height);
  ctx.drawImage(edit, 0, 0, canvas.width, canvas.height);
  const edited = ctx.getImageData(0, 0, canvas.width, canvas.height);
  for (let i=3; i<edited.data.length; i+=4) edited.data[i] = alpha.data[i-3];
  ctx.putImageData(edited, 0, 0);
  ctx.globalCompositeOperation = 'destination-over';
  ctx.drawImage(original, 0, 0);
  return canvas.toDataURL('image/png');
}
