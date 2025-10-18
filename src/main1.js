const box = document.querySelector('#box');

box.ontouchstart = (e) => {
    box.style.background = 'lightgray';

}

box.ontouchmove = (e) => {
    box.style.background = 'green';
    const touch = e.touches[0];
    const x = touch.clientX - box.offsetWidth / 2;
    const y = touch.clientY - box.offsetHeight / 2;
    box.style.left = `${x}px`;
    box.style.top = `${y}px`;
}

box.ontouchend = (e) => {
    box.style.background = 'lightgray';
}