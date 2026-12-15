const container = document.getElementById('container');
const resizeBtn = document.getElementById('resize-btn');

// Penambahan: penghasil warna RGB acak
function getRandomRgb() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return 'rgb(' + r + ', ' + g + ', ' + b + ')';
}

function createGrid(size) {
  container.replaceChildren();
  container.style.setProperty('--grid-size', size);

  const totalSquares = size * size;

  for (let i = 0; i < totalSquares; i++) {
    const square = document.createElement('div');
    square.classList.add('square');
    square.dataset.hits = '0';

    // Penambahan: RGB acak saat pertama kali disentuh + gelap 10% tiap interaksi (maksimal 10 kali)
    square.addEventListener('mouseenter', () => {
      const hits = Number(square.dataset.hits) + 1;

      if (hits === 1) {
        square.style.backgroundColor = getRandomRgb();
      }

      if (hits <= 10) {
        square.dataset.hits = String(hits);
        const nextOpacity = Math.max(0, 1 - hits * 0.1);
        square.style.opacity = nextOpacity.toFixed(1);
      }
    });

    container.appendChild(square);
  }
}

resizeBtn.addEventListener('click', () => {
  const input = prompt('Masukkan jumlah kotak per sisi (maksimal 100):');
  if (input === null) return;

  const newSize = Number(input);
  if (!Number.isInteger(newSize) || newSize < 1 || newSize > 100) {
    alert('Masukkan angka bulat antara 1 sampai 100.');
    return;
  }

  createGrid(newSize);
});

createGrid(16);