const defaultface = document.querySelector('#defaultface');
const completeface = document.querySelector('#completeface');
const whileface = document.querySelector('#whileface');
const clock = document.querySelector('#clock');
const sayrotate = document.querySelector('#sayrotate');

completeface.style.display = 'none';
whileface.style.display = 'none';

clock.ontouchmove = (e) => {
    const touch = e.touches[0];
    clock.style.left = `${touch.clientX - clock.offsetWidth / 2}px`;
    clock.style.top = `${touch.clientY - clock.offsetHeight / 2}px`;
    const defaultRec = defaultface.getBoundingClientRect();
    const whileRec = whileface.getBoundingClientRect();
    const clockRec = clock.getBoundingClientRect();
    const isInDefault =
        clockRec.right > defaultRec.left &&
        clockRec.left < defaultRec.right &&
        clockRec.bottom > defaultRec.top &&
        clockRec.top < defaultRec.bottom
    if (isInDefault) {
        setTimeout(() => {
            defaultface.textContent = '😯';
            const isInWhile =
                clockRec.right > defaultRec.left &&
                clockRec.left < defaultRec.right &&
                clockRec.bottom > defaultRec.top &&
                clockRec.top < defaultRec.bottom
            if (isInWhile) {
                setTimeout(() => {
                    defaultface.style.opacity = '0'
                    completeface.style.display = 'block';
                    sayrotate.textContent = '성공!'
                }, 4000)
            }
        }, 1000)

    }

}

