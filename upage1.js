// Tworzenie i konfiguracja Canvas w locie
const cvs = document.createElement('canvas');
cvs.width = 800; cvs.height = 500;
cvs.style.display = 'block'; cvs.style.margin = '20px auto';
document.body.appendChild(cvs);
const ctx = cvs.getContext('2d');

// --- STAN GRY I POZIOMY ---
let stanGry = "MENU"; 
let aktualnyPoziom = 1;
const maksPoziomów = 4; // Zmienione z 3 na 4

// --- USTAWIENIA I STAN GRACZA ---
let gracz = { 
  x: 100, y: 300, vx: 0, vy: 0, r: 15, 
  g: 0.4, tr: 0.2, f: 0.85, maxV: 6, 
  zycia: 5, punkty: 0
};

let naZiemi = false;
let skoki = 0; // Licznik skoków do mechaniki Double Jump
let klawisze = { a: false, d: false };
let kameraX = 0; let licznikAnimacji = 0;

const szerokoscSwiata = 2400; 
const meta = { x: 2300, y: 380, w: 40, h: 80 };

let platformy = []; let monety = []; let wrogowie = [];

function zaladujPoziom(nr) {
  let p = danePoziomów[nr];
  platformy = JSON.parse(JSON.stringify(p.platformy));
  monety = JSON.parse(JSON.stringify(p.monety));
  wrogowie = JSON.parse(JSON.stringify(p.wrogowie));
  gracz.g = p.grawitacja; // Przypisanie unikalnej grawitacji dla poziomu
  
  // Zmiana siły skoku w zależności od grawitacji kosmicznej
  if (nr === 4) cvs.style.background = '#0a0d1a'; // Kosmiczne ciemne tło
  else cvs.style.background = '#111'; // Klasyczne czarne tło

  resetPozycji();
}

zaladujPoziom(1);

// --- STEROWANIE ---
window.addEventListener('keydown', (e) => {
  if (stanGry === "MENU" || stanGry === "KONIEC_GRY") {
    if (e.code === 'Space') {
      if (stanGry === "KONIEC_GRY") {
        aktualnyPoziom = 1; gracz.punkty = 0; gracz.zycia = 5;
      }
      zaladujPoziom(aktualnyPoziom); stanGry = "GRA";
    }
    return;
  }
  
  // MECHANIKA PODWÓJNEGO SKOKU (Double Jump)
  if (e.code === 'Space') {
    if (naZiemi) {
      gracz.vy = aktualnyPoziom === 4 ? -6.5 : -9.5; // Dopasowanie siły skoku do grawitacji
      naZiemi = false; skoki = 1;
    } else if (skoki < 2) { // Jeśli gracz jest w powietrzu i ma dostępny drugi skok
      gracz.vy = aktualnyPoziom === 4 ? -5.5 : -8.5; // Drugi skok (lekko lżejszy)
      skoki = 2; // Zablokowanie kolejnych skoków w powietrzu
    }
  }
  if (e.code === 'KeyA') klawisze.a = true;
  if (e.code === 'KeyD') klawisze.d = true;
});

window.addEventListener('keyup', (e) => {
  if (e.code === 'KeyA') klawisze.a = false;
  if (e.code === 'KeyD') klawisze.d = false;
});

window.addEventListener('blur', () => { klawisze.a = false; klawisze.d = false; });

function resetPozycji() {
  gracz.x = 100; gracz.y = 300; gracz.vx = 0; gracz.vy = 0;
  klawisze.a = false; klawisze.d = false; skoki = 0;
}

// --- LOGIKA AKTUALIZACJI ---
function aktualizuj() {
  if (stanGry !== "GRA") return;
  licznikAnimacji += 0.2;

  if (klawisze.a) gracz.vx -= 0.8; 
  if (klawisze.d) gracz.vx += 0.8;
  gracz.vx *= gracz.f;

  if (Math.abs(gracz.vx) < 0.1) gracz.vx = 0;
  if (gracz.vx > gracz.maxV) gracz.vx = gracz.maxV;
  if (gracz.vx < -gracz.maxV) gracz.vx = -gracz.maxV;

  gracz.vy += gracz.g;
  gracz.x += gracz.vx; gracz.y += gracz.vy;

  if (gracz.x - gracz.r < 0) { gracz.x = gracz.r; gracz.vx = 0; }
  if (gracz.x + gracz.r > szerokoscSwiata) { gracz.x = szerokoscSwiata - gracz.r; gracz.vx = 0; }

  if (gracz.y > cvs.height + 100) { gracz.zycia--; resetPozycji(); }

  // Kolizje z platformami
  let dotykaCzegos = false;
  for (let p of platformy) {
    if (gracz.x + gracz.r > p.x && gracz.x - gracz.r < p.x + p.w) {
      if (gracz.y + gracz.r >= p.y && gracz.y - gracz.vy + gracz.r <= p.y + 8) {
        gracz.y = p.y - gracz.r; gracz.vy = 0; dotykaCzegos = true;
      }
    }
  }
  
  if (dotykaCzegos) {
    naZiemi = true; skoki = 0; // Reset licznika skoków po wylądowaniu
  }

  for (let m of monety) {
    if (m.aktywna) {
      let dx = gracz.x - m.x; let dy = gracz.y - m.y;
      if (Math.sqrt(dx * dx + dy * dy) < gracz.r + m.r + 15) {
        m.aktywna = false; gracz.punkty += m.plonaca ? 50 : 10;
      }
    }
  }

  for (let w of wrogowie) {
    w.x += w.vx;
    if (w.x > w.koniecX || w.x < w.startX) w.vx *= -1;
    let dx = gracz.x - w.x; let dy = gracz.y - w.y;
    if (Math.sqrt(dx * dx + dy * dy) < gracz.r + w.r) {
      gracz.zycia--; resetPozycji();
    }
  }

  if (gracz.x + gracz.r > meta.x && gracz.x - gracz.r < meta.x + meta.w &&
      gracz.y + gracz.r > meta.y && gracz.y - gracz.r < meta.y + meta.h) {
    gracz.punkty += 100; 
    if (aktualnyPoziom < maksPoziomów) {
      alert(`🎉 Poziom ${aktualnyPoziom} ukończony! Ładowanie Poziomu ${aktualnyPoziom + 1}!`);
      aktualnyPoziom++; zaladujPoziom(aktualnyPoziom);
    } else {
      stanGry = "KONIEC_GRY";
    }
  }

  kameraX = gracz.x - cvs.width / 2;
  if (kameraX < 0) kameraX = 0;
  if (kameraX > szerokoscSwiata - cvs.width) kameraX = szerokoscSwiata - cvs.width;

  if (gracz.zycia <= 0) { alert("Koniec Gry! Wszystkie życia stracone."); stanGry = "KONIEC_GRY"; }
}

// --- LOGIKA RYSOWANIA ---
function rysuj() {
  ctx.clearRect(0, 0, cvs.width, cvs.height);

  if (stanGry === "MENU") {
    ctx.fillStyle = '#111'; ctx.fillRect(0, 0, cvs.width, cvs.height);
    ctx.shadowBlur = 20; ctx.shadowColor = '#0ff'; ctx.fillStyle = '#0ff'; ctx.font = 'bold 50px Arial'; ctx.textAlign = 'center';
    ctx.fillText("SYMULATOR FIZYKI", cvs.width / 2, cvs.height / 2 - 30);
    ctx.shadowBlur = 0; ctx.fillStyle = '#fff'; ctx.font = '20px Arial';
    ctx.fillText("Naciśnij SPACJĘ, aby rozpocząć przygodę", cvs.width / 2, cvs.height / 2 + 40);
    ctx.fillStyle = '#888'; ctx.font = '16px Arial';
    ctx.fillText(`Przejdź wszystkie ${maksPoziomów} poziomy, by wygrać!`, cvs.width / 2, cvs.height / 2 + 90);
    return;
  }

  if (stanGry === "KONIEC_GRY") {
    ctx.fillStyle = '#111'; ctx.fillRect(0, 0, cvs.width, cvs.height);
    ctx.fillStyle = gracz.zycia > 0 ? '#2ecc71' : '#f05'; ctx.font = 'bold 45px Arial'; ctx.textAlign = 'center';
    ctx.fillText(gracz.zycia > 0 ? "🏆 UKOŃCZYŁEŚ CAŁĄ GRĘ!" : "❌ PRZEGRANA", cvs.width / 2, cvs.height / 2 - 20);
    ctx.fillStyle = '#fff'; ctx.font = '22px Arial';
    ctx.fillText(`Twój końcowy wynik: ${gracz.punkty} punktów`, cvs.width / 2, cvs.height / 2 + 30);
    ctx.font = '18px Arial'; ctx.fillStyle = '#888';
    ctx.fillText("Naciśnij SPACJĘ, aby zagrać od nowa", cvs.width / 2, cvs.height / 2 + 80);
    return;
  }

  ctx.save(); ctx.translate(-kameraX, 0);

  // Platformy (Zmieniony kolor na kosmiczny stalowy na poziomie 4)
  ctx.fillStyle = aktualnyPoziom === 4 ? '#4e5d73' : '#444';
  for (let p of platformy) ctx.fillRect(p.x, p.y, p.w, p.h);

  ctx.fillStyle = '#2ecc71'; ctx.fillRect(meta.x, meta.y, meta.w, meta.h);
  ctx.fillStyle = '#fff'; ctx.font = '14px Arial'; ctx.textAlign = 'left'; ctx.fillText("META", meta.x + 2, meta.y - 10);

  for (let m of monety) {
    if (m.aktywna) {
      if (m.plonaca) {
        let rP = m.r + Math.sin(licznikAnimacji) * 4;
        ctx.shadowBlur = 15; ctx.shadowColor = '#ff4500'; ctx.fillStyle = '#ff4500';
        ctx.beginPath(); ctx.arc(m.x, m.y, rP + 3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff000'; ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;
      } else {
        ctx.fillStyle = '#ff0'; ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  ctx.fillStyle = '#f05';
  for (let w of wrogowie) { ctx.beginPath(); ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2); ctx.fill(); }

  // Gracz (Świeci lekko na cyjanowo w kosmosie)
  if (aktualnyPoziom === 4) { ctx.shadowBlur = 10; ctx.shadowColor = '#0ff'; }
  ctx.beginPath(); ctx.arc(gracz.x, gracz.y, gracz.r, 0, Math.PI * 2);
  ctx.fillStyle = '#0ff'; ctx.fill(); ctx.closePath();
  ctx.shadowBlur = 0;
  
  ctx.restore();

  // Interfejs UI
  ctx.fillStyle = '#fff'; ctx.font = '20px Arial'; ctx.textAlign = 'left';
  ctx.fillText(`Poziom: ${aktualnyPoziom} / ${maksPoziomów}`, 20, 35);
  ctx.fillText(`Punkty: ${gracz.punkty}`, 180, 35);
  ctx.fillText(`Życia: ${'❤️'.repeat(gracz.zycia)}`, cvs.width - 170, 35);
}

function petla() { aktualizuj(); rysuj(); requestAnimationFrame(petla); }
petla();
