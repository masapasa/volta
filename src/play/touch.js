// The phone spike's controls (docs/MEMORY.md#phones): a left thumb stick for
// steering, with pedal and brake on its vertical drag, and a ring of buttons on
// the right. It writes the same K / analog / act plumbing the keyboard and the
// gamepad use, so nothing downstream knows a finger drove it. Built only under
// ?lite; a spike, not a promise.
const CSS = `.tp { position: fixed; inset: 0; z-index: 40; pointer-events: none; touch-action: none; user-select: none; -webkit-user-select: none; font: 700 13px/1 var(--font-sans, system-ui, sans-serif) }
.tp .stick { position: absolute; left: max(18px, env(safe-area-inset-left)); bottom: max(18px, env(safe-area-inset-bottom)); width: 132px; height: 132px; border-radius: 50%; border: 2px solid rgba(255,255,255,.55); background: rgba(20,27,46,.55); box-shadow: 0 2px 10px rgba(0,0,0,.35); pointer-events: auto }
.tp .knob { position: absolute; left: 50%; top: 50%; width: 56px; height: 56px; margin: -28px 0 0 -28px; border-radius: 50%; background: rgba(255,255,255,.85); box-shadow: 0 1px 6px rgba(0,0,0,.35) }
.tp .btns { position: absolute; right: max(14px, env(safe-area-inset-right)); bottom: max(18px, env(safe-area-inset-bottom)); display: flex; flex-wrap: wrap; gap: 12px; justify-content: flex-end; width: 232px; pointer-events: none }
.tp .btn { pointer-events: auto; width: 64px; height: 64px; border-radius: 50%; border: 2px solid rgba(255,255,255,.4); background: rgba(20,27,46,.42); color: #fff; display: grid; place-items: center; text-align: center }
.tp .btn.on { background: rgba(255,255,255,.55); color: #141b2e }
.tp .btn:active { background: rgba(255,255,255,.55); color: #141b2e }`;
export function touchPad(K, analog, act) {
  const s = document.createElement('style'); s.textContent = CSS; document.head.append(s);
  const el = document.createElement('div'); el.className = 'tp'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<div class="stick"><div class="knob"></div></div><div class="btns">
    <button class="btn" data-hold="go">GO</button><button class="btn" data-hold="brake">BRAKE</button>
    <button class="btn" data-act="hop">HOP</button><button class="btn" data-act="bell">BELL</button>
    <button class="btn" data-act="use">USE</button></div>`;
  document.body.append(el);
  const stick = el.querySelector('.stick'), knob = el.querySelector('.knob'); const R = 48;
  let id = null, cx = 0, cy = 0;
  const clear = () => { analog.steer = 0; K.go = false; K.brake = false; knob.style.transform = ''; stick.querySelectorAll('.btn.on').forEach(b => b.classList.remove('on')); };
  stick.addEventListener('pointerdown', e => { id = e.pointerId; stick.setPointerCapture(id); const r = stick.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2; });
  stick.addEventListener('pointermove', e => { if (e.pointerId !== id) return; const dx = e.clientX - cx, dy = e.clientY - cy, d = Math.hypot(dx, dy), k = d > R ? R / d : 1; knob.style.transform = `translate(${dx * k}px, ${dy * k}px)`; analog.steer = Math.max(-1, Math.min(1, dx * k / R)); K.go = dy * k < -20; K.brake = dy * k > 20; });
  const end = e => { if (e.pointerId === id) { id = null; clear(); } };
  stick.addEventListener('pointerup', end); stick.addEventListener('pointercancel', end);
  for (const b of el.querySelectorAll('.btn')) {
    const hold = b.dataset.hold, tap = b.dataset.act;
    b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); if (hold) { K[hold] = true; b.classList.add('on'); } else if (tap) act(tap); });
    const off = () => { if (hold) { K[hold] = false; b.classList.remove('on'); } };
    b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('lostpointercapture', off);
  }
  addEventListener('blur', clear);
}
