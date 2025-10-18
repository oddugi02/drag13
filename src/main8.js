const board = document.querySelector('#board');
const person = document.querySelector('#person');
const vertcar = document.querySelector('#vertcar');
const horcar = document.querySelector('#horcar');
const personsay = document.querySelector('#personsay');

function isColliding(a, b) {
    const rectA = a.getBoundingClientRect();
    const rectB = b.getBoundingClientRect();

    return !(
        rectA.right < rectB.left ||
        rectA.left > rectB.right ||
        rectA.bottom < rectB.top ||
        rectA.top > rectB.bottom
    );
}

let vertReleased = false;
let horReleased = false;

vertcar.ontouchstart = (e) => {

}

vertcar.ontouchmove = (e) => {
    const boardRect = board.getBoundingClientRect();
    const touch = e.touches[0];

    // 손가락 위치 기준으로 새 top 계산
    let newY = touch.clientY - boardRect.top - vertcar.offsetHeight / 2;

    // 🚧 보드 위아래 경계 체크
    if (newY < 0) newY = 0;
    if (newY > board.offsetHeight - vertcar.offsetHeight) newY = board.offsetHeight - vertcar.offsetHeight;

    // 임시 위치로 이동
    const oldTop = vertcar.offsetTop;
    vertcar.style.top = `${newY}px`;

    // 충돌 체크
    if (isColliding(vertcar, horcar)) {
        vertcar.style.top = `${oldTop}px`; // 충돌 시 원래 자리로 되돌림
    }

}

vertcar.ontouchend = (e) => {
    vertReleased = true;
    checkBothReleased();
}

horcar.ontouchstart = (e) => {

}

horcar.ontouchmove = (e) => {
    const boardRect = board.getBoundingClientRect();
    const touch = e.touches[0];

    // 손가락 위치 기준으로 새 left 계산
    let newX = touch.clientX - boardRect.left - horcar.offsetWidth / 2;

    // 🚧 보드 좌우 경계 체크
    if (newX < 0) newX = 0;
    if (newX > board.offsetWidth - horcar.offsetWidth) newX = board.offsetWidth - horcar.offsetWidth;

    const oldLeft = horcar.offsetLeft;
    horcar.style.left = `${newX}px`;

    if (isColliding(horcar, vertcar)) {
        horcar.style.left = `${oldLeft}px`; // 충돌 시 원래 자리로 되돌림
    }

}

horcar.ontouchend = (e) => {
    horReleased = true;
    checkBothReleased();
}

function checkBothReleased() {
    if (vertReleased && horReleased) {
        personsay.textContent = '고마워';
        person.style.backgroundColor = 'green';
    }
}