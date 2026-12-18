/* مشغّل فيديو بسيط واحترافي: بلا تشغيل تلقائي، تحكم بالصوت وملء الشاشة وشريط التقدم */
window.Player = (() => {
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const fmt = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const ic = {
    play: '<svg viewBox="0 0 16 16" width="16" height="16"><path d="M3 1.5v13l11-6.5z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 16 16" width="16" height="16"><path d="M3 1.5h3.4v13H3zM9.6 1.5H13v13H9.6z" fill="currentColor"/></svg>',
    vol: '<svg viewBox="0 0 18 16" width="18" height="16"><path d="M1 5.5h3L8 2v12L4 10.5H1z" fill="currentColor"/><path d="M11 5a4 4 0 0 1 0 6M13.4 3a7 7 0 0 1 0 10" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
    mute: '<svg viewBox="0 0 18 16" width="18" height="16"><path d="M1 5.5h3L8 2v12L4 10.5H1z" fill="currentColor"/><path d="M11.5 5.5l5 5m0-5l-5 5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
    fs: '<svg viewBox="0 0 16 16" width="15" height="15"><path d="M1 5.5V1h4.5M10.5 1H15v4.5M15 10.5V15h-4.5M5.5 15H1v-4.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    fsx: '<svg viewBox="0 0 16 16" width="15" height="15"><path d="M5.5 1v4.5H1M15 5.5h-4.5V1M10.5 15v-4.5H15M1 10.5h4.5V15" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
  };
  function make(v, T, alt) {
    const box = el('div', 'd-video pl');
    const vd = el('video'); vd.poster = v.poster; vd.preload = 'metadata'; vd.playsInline = true; vd.src = v.src; vd.setAttribute('aria-label', alt || '');
    const big = el('button', 'play'); big.type = 'button';
    const bar = el('div', 'pl-bar');
    const bt = (cls, html, label) => { const b = el('button', cls); b.type = 'button'; b.innerHTML = html; b.setAttribute('aria-label', label); return b; };
    const pp = bt('pl-pp', ic.play, T.play);
    const time = el('span', 'pl-time', '0:00 / 0:00'); time.dir = 'ltr';
    const seek = el('input', 'pl-seek'); seek.type = 'range'; seek.min = 0; seek.max = 1000; seek.value = 0; seek.setAttribute('aria-label', T.seek); seek.dir = 'ltr';
    const mu = bt('pl-mu', ic.vol, T.mute);
    const vol = el('input', 'pl-vol'); vol.type = 'range'; vol.min = 0; vol.max = 100; vol.value = 80; vol.setAttribute('aria-label', T.volume); vol.dir = 'ltr';
    const fs = bt('pl-fs', ic.fs, T.fullscreen);
    bar.append(pp, seek, time, mu, vol, fs);
    box.append(vd, big, bar);
    vd.volume = .8;
    const toggle = () => { vd.paused ? vd.play().catch(() => {}) : vd.pause(); };
    const paint = () => {
      const playing = !vd.paused && !vd.ended;
      box.classList.toggle('playing', playing); box.classList.toggle('started', vd.currentTime > 0);
      pp.innerHTML = playing ? ic.pause : ic.play; pp.setAttribute('aria-label', playing ? T.pause : T.play); big.setAttribute('aria-label', T.play);
      mu.innerHTML = (vd.muted || vd.volume === 0) ? ic.mute : ic.vol; mu.setAttribute('aria-label', vd.muted ? T.unmute : T.mute);
    };
    const tick = () => { if (!seeking) seek.value = vd.duration ? vd.currentTime / vd.duration * 1000 : 0; time.textContent = fmt(vd.currentTime) + ' / ' + fmt(vd.duration); seek.style.setProperty('--p', seek.value / 10 + '%'); };
    let seeking = false;
    big.onclick = toggle; pp.onclick = toggle; vd.onclick = toggle;
    ['play', 'pause', 'ended', 'volumechange'].forEach(e => vd.addEventListener(e, paint));
    ['timeupdate', 'loadedmetadata', 'durationchange'].forEach(e => vd.addEventListener(e, tick));
    seek.oninput = () => { seeking = true; if (vd.duration) vd.currentTime = seek.value / 1000 * vd.duration; tick(); };
    seek.onchange = () => { seeking = false; };
    mu.onclick = () => { vd.muted = !vd.muted; if (!vd.muted && vd.volume === 0) vd.volume = .6; vol.value = vd.muted ? 0 : vd.volume * 100; };
    vol.oninput = () => { vd.volume = vol.value / 100; vd.muted = vol.value == 0; };
    const inFs = () => document.fullscreenElement === box || document.webkitFullscreenElement === box;
    fs.onclick = () => {
      if (inFs()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else if (box.requestFullscreen) box.requestFullscreen().catch(() => {});
      else if (box.webkitRequestFullscreen) box.webkitRequestFullscreen();
      else if (vd.webkitEnterFullscreen) vd.webkitEnterFullscreen();      // iPhone
    };
    const fsPaint = () => { fs.innerHTML = inFs() ? ic.fsx : ic.fs; fs.setAttribute('aria-label', inFs() ? T.exitFs : T.fullscreen); box.classList.toggle('fs', inFs()); };
    document.addEventListener('fullscreenchange', fsPaint); document.addEventListener('webkitfullscreenchange', fsPaint);
    box.addEventListener('keydown', e => {
      if (e.target === seek || e.target === vol) return;
      if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle(); }
      else if (e.key === 'ArrowRight') vd.currentTime = Math.min(vd.duration || 0, vd.currentTime + 5);
      else if (e.key === 'ArrowLeft') vd.currentTime = Math.max(0, vd.currentTime - 5);
      else if (e.key === 'm') mu.click();
      else if (e.key === 'f') fs.click();
    });
    let idle = 0; const wake = () => { box.classList.add('awake'); clearTimeout(idle); idle = setTimeout(() => box.classList.remove('awake'), 2400); };
    box.addEventListener('pointermove', wake); box.addEventListener('focusin', wake);
    paint(); tick();
    return box;
  }
  return { make };
})();
