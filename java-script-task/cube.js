const cube = document.querySelector('.cube');
let x = 0, y = 0;

document.addEventListener('mousemove', (e) => {
  y = e.clientX / 3;
  x = e.clientY / 3;
  cube.style.transform = `rotateX(${x}deg) rotateY(${y}deg)`;
});
