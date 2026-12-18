// Baza danych konfiguracji poziomów gry
const danePoziomów = {
  1: {
    grawitacja: 0.4, // Standardowa grawitacja
    platformy: [
      { x: 0, y: 460, w: 2400, h: 40 }, 
      { x: 250, y: 350, w: 250, h: 20 }, 
      { x: 550, y: 280, w: 250, h: 20 }, 
      { x: 850, y: 350, w: 250, h: 20 },
      { x: 1150, y: 240, w: 250, h: 20 },
      { x: 1450, y: 320, w: 250, h: 20 },
      { x: 1750, y: 220, w: 250, h: 20 },
      { x: 2050, y: 330, w: 300, h: 20 }
    ],
    monety: [
      { x: 375, y: 330, r: 8, aktywna: true, plonaca: false },
      { x: 675, y: 260, r: 8, aktywna: true, plonaca: false },
      { x: 975, y: 330, r: 8, aktywna: true, plonaca: false },
      { x: 1275, y: 220, r: 8, aktywna: true, plonaca: false },
      { x: 1575, y: 300, r: 8, aktywna: true, plonaca: false },
      { x: 1875, y: 200, r: 8, aktywna: true, plonaca: true }
    ],
    wrogowie: [
      { x: 600, y: 440, startX: 500, koniecX: 800, vx: 0.8, r: 12 }, 
      { x: 1300, y: 440, startX: 1100, koniecX: 1500, vx: 1, r: 12 },   
      { x: 1600, y: 295, startX: 1510, koniecX: 1680, vx: 0.6, r: 12 }  
    ]
  },
  2: {
    grawitacja: 0.4,
    platformy: [
      { x: 0, y: 460, w: 2400, h: 40 },
      { x: 200, y: 360, w: 200, h: 20 },
      { x: 450, y: 360, w: 200, h: 20 },
      { x: 750, y: 260, w: 300, h: 20 },
      { x: 1150, y: 340, w: 200, h: 20 },
      { x: 1450, y: 240, w: 200, h: 20 },
      { x: 1750, y: 340, w: 250, h: 20 }
    ],
    monety: [
      { x: 300, y: 320, r: 8, aktywna: true, plonaca: false },
      { x: 900, y: 220, r: 8, aktywna: true, plonaca: false },
      { x: 1550, y: 200, r: 8, aktywna: true, plonaca: false },
      { x: 1875, y: 300, r: 8, aktywna: true, plonaca: true }
    ],
    wrogowie: [
      { x: 300, y: 440, startX: 100, koniecX: 500, vx: 1.2, r: 12 },
      { x: 550, y: 340, startX: 460, koniecX: 630, vx: 1.5, r: 12 },
      { x: 900, y: 440, startX: 700, koniecX: 1200, vx: 1.2, r: 12 },
      { x: 1300, y: 320, startX: 1160, koniecX: 1330, vx: 1.5, r: 12 },
      { x: 1600, y: 440, startX: 1400, koniecX: 1900, vx: 1.2, r: 12 }
    ]
  },
  3: {
    grawitacja: 0.4,
    platformy: [
      { x: 0, y: 460, w: 500, h: 40 }, 
      { x: 700, y: 460, w: 600, h: 40 },
      { x: 1500, y: 460, w: 900, h: 40 },
      { x: 300, y: 380, w: 150, h: 20 },
      { x: 500, y: 300, w: 150, h: 20 },
      { x: 750, y: 220, w: 200, h: 20 },
      { x: 1100, y: 220, w: 200, h: 20 },
      { x: 1400, y: 300, w: 150, h: 20 },
      { x: 1650, y: 380, w: 150, h: 20 },
      { x: 1900, y: 300, w: 200, h: 20 }
    ],
    monety: [
      { x: 375, y: 340, r: 8, aktywna: true, plonaca: false },
      { x: 575, y: 260, r: 8, aktywna: true, plonaca: false },
      { x: 850, y: 180, r: 8, aktywna: true, plonaca: false },
      { x: 1200, y: 180, r: 8, aktywna: true, plonaca: false },
      { x: 2000, y: 260, r: 8, aktywna: true, plonaca: true }
    ],
    wrogowie: [
      { x: 200, y: 440, startX: 50, koniecX: 400, vx: 1, r: 12 },
      { x: 850, y: 195, startX: 760, koniecX: 930, vx: 1.8, r: 12 },
      { x: 1000, y: 440, startX: 750, koniecX: 1200, vx: 1, r: 12 },
      { x: 1700, y: 440, startX: 1550, koniecX: 2100, vx: 1.5, r: 12 }
    ]
  },
  4: {
    grawitacja: 0.18, // Bardzo niska kosmiczna grawitacja!
    platformy: [
      { x: 0, y: 460, w: 400, h: 40 },
      { x: 500, y: 460, w: 400, h: 40 },
      { x: 1000, y: 460, w: 1400, h: 40 },
      // Bardzo wysokie platformy, do których dolecisz tylko dzięki niskiej grawitacji i double-jumpowi
      { x: 300, y: 250, w: 150, h: 20 },
      { x: 650, y: 180, w: 150, h: 20 },
      { x: 1100, y: 220, w: 200, h: 20 },
      { x: 1450, y: 150, w: 200, h: 20 },
      { x: 1800, y: 230, w: 200, h: 20 }
    ],
    monety: [
      { x: 375, y: 200, r: 8, aktywna: true, plonaca: false },
      { x: 725, y: 130, r: 8, aktywna: true, plonaca: false },
      { x: 1200, y: 170, r: 8, aktywna: true, plonaca: false },
      { x: 1550, y: 100, r: 8, aktywna: true, plonaca: false },
      { x: 1900, y: 180, r: 8, aktywna: true, plonaca: true }
    ],
    wrogowie: [
      { x: 200, y: 440, startX: 50, koniecX: 350, vx: 2, r: 12 }, // Szybsi wrogowie na ziemi
      { x: 700, y: 440, startX: 550, koniecX: 850, vx: 2, r: 12 },
      { x: 1200, y: 195, startX: 1120, koniecX: 1280, vx: 1.5, r: 12 },
      { x: 1550, y: 440, startX: 1400, koniecX: 2000, vx: 2.5, r: 12 }
    ]
  }
};
