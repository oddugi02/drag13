const face = document.querySelector('#face');
const endsay = document.querySelector('#endsay');
const sorry = document.querySelector('#sorry');

face.textContent = '🙂';
endsay.style.display = 'none';
sorry.style.display = 'none';

face.ontouchstart = (e) => {
    face.textContent = '🙂';
    endsay.style.display = 'none';
}

face.ontouchmove = (e) => {
    face.textContent = '😣';
    const touch = e.touches[0];
    const x = touch.clientX - face.offsetWidth / 2;
    const y = touch.clientY - face.offsetHeight / 2;
    face.style.left = `${x}px`;
    face.style.top = `${y}px`;
}

face.ontouchend = (e) => {
    face.textContent = '👊';
    face.style.fontSize = '200px';
    endsay.style.display = 'block';
    sorry.style.display = 'block';
}

sorry.onclick = () => {
    face.textContent = '🙂';
    face.style.fontSize = '100px';
    endsay.style.display = 'none';
    sorry.style.display = 'none';
}