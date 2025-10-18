const canvas = document.querySelector('#canvas');
const textline1 = document.querySelector('#textline1');
const pencil = document.querySelector('#pencil');
const clickdrag = document.querySelector('#clickdrag');
textline2.style.display = 'none'
let isDrawing = false;
let lastX = 0;
let lastY = 0;

pencil.ontouchstart = (e) => {
    isDrawing = true;
    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    lastX = touch.clientX - rect.left;
    lastY = touch.clientY - rect.top;
}

pencil.ontouchmove = (e) => {
    if (!isDrawing) return;

    pencil.style.border = 'none';
    clickdrag.style.display = 'none';

    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;

    // 연필 위치 이동
    pencil.style.left = touch.clientX - pencil.offsetWidth / 2 + 'px';
    pencil.style.top = touch.clientY - pencil.offsetHeight / 2 + 'px';

    // 밑줄 생성
    const line = document.createElement('div');
    line.style.position = 'absolute';
    line.style.backgroundColor = 'black';
    line.style.height = '2px';
    line.style.left = lastX + 'px';
    line.style.top = lastY + 'px';
    line.style.width = Math.hypot(x - lastX, y - lastY) + 'px';
    line.style.transformOrigin = '0 0';
    const angle = Math.atan2(y - lastY, x - lastX) * 180 / Math.PI;
    line.style.transform = `rotate(${angle}deg)`;
    canvas.appendChild(line);

    lastX = x;
    lastY = y;
}

pencil.ontouchend = () => {
    isDrawing = false;
    setTimeout(() => {
        textline2.style.display = 'block';
        pencil.style.display = 'none';
        setTimeout(() => {
            pencil.style.left = '20px'
            pencil.style.top = '160px'
            pencil.style.border = 'block';
            clickdrag.style.display = 'block';
        }, 1000)
    }, 1500)
}


