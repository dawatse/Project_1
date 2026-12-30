const paletteButton = document.getElementById('palette');
if (paletteButton) {
  const palettes = [
    ['#8b5cf6', '#22d3ee', '#fb7185'],
    ['#f97316', '#facc15', '#ec4899'],
    ['#10b981', '#38bdf8', '#a78bfa'],
    ['#e879f9', '#818cf8', '#f472b6']
  ];
  let current = 0;
  paletteButton.addEventListener('click', () => {
    current = (current + 1) % palettes.length;
    ['--a', '--b', '--c'].forEach((name, index) => document.documentElement.style.setProperty(name, palettes[current][index]));
  });
}
