const controlline = document.querySelector('#controlline');
const controlbutton = document.querySelector('#controlbutton');
const controlsay = document.querySelector('#controlsay');
const controlbox = document.querySelector('#controlbox');

let isDragging = false;
let startY = 0;
let currentTop = controlbutton.offsetTop;

const lineTop = controlline.offsetTop;
const lineHeight = controlline.offsetHeight;
const buttonHeight = controlbutton.offsetHeight;

function updatePosition(clientY) {
    const moveY = clientY - startY;
    let newTop = currentTop + moveY;

    // controlline 범위 안으로만 움직이기
    const minTop = lineTop;
    const maxTop = lineTop + lineHeight - buttonHeight;
    if (newTop < minTop) newTop = minTop;
    if (newTop > maxTop) newTop = maxTop;

    controlbutton.style.top = newTop + 'px';

    // 퍼센트 계산 (위로 갈수록 1, 아래로 갈수록 0)
    const percent = 1 - (newTop - minTop) / (maxTop - minTop);

    // border-radius를 점진적으로 변경
    const radius = Math.round(percent * 50); // 0~50%
    controlbox.style.borderRadius = `${radius}%`;
}
// 터치
controlbutton.ontouchstart = (e) => {
    isDragging = true;
    startY = e.touches[0].clientY
    currentTop = controlbutton.offsetTop;
};
controlbutton.ontouchmove = (e) => {

    if (isDragging) updatePosition(e.touches[0].clientY);
};
controlbutton.ontouchend = () => (isDragging = false);
