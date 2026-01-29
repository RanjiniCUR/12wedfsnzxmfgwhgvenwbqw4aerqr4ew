const tiles = document.querySelectorAll('.tile');
const counterSpan = document.getElementById('counter');
let revealedCount = 0;

const totalTiles = tiles.length;
const imageUrl = '1.jpg'; // image file path
tiles.forEach((tile, index) => {
  const col = index % 3;
  const row = Math.floor(index / 3);
  const x = -col * 200;
  const y = -row * 200;

  tile.dataset.bgX = x;
  tile.dataset.bgY = y;

  tile.textContent = index + 1;
  tile.style.display = 'flex';
  tile.style.justifyContent = 'center';
  tile.style.alignItems = 'center';
  tile.style.fontSize = '2em';

  tile.addEventListener('click', () => {
    if (!tile.dataset.revealed || tile.dataset.revealed === 'false') {
      tile.style.backgroundImage = `url("${imageUrl}")`;
      tile.style.backgroundSize = '600px 400px';
      tile.style.backgroundPosition = `${x}px ${y}px`;

      tile.textContent = '';

      tile.dataset.revealed = 'true';

      revealedCount++;
      document.getElementById('counter').textContent = revealedCount;
    }
  });
});