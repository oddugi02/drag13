const basket = document.querySelector('#basket');
const area = document.querySelector('#area');
const c1 = document.querySelector('#c1');
const c2 = document.querySelector('#c2');
const c3 = document.querySelector('#c3');
const c4 = document.querySelector('#c4');
const c5 = document.querySelector('#c5');
const saytidy = document.querySelector('#saytidy');

c1.ontouchmove = (e) => {
    const touch = e.touches[0];
    const areaRect = area.getBoundingClientRect();
    const x = touch.clientX - areaRect.left - c1.offsetWidth / 2;
    const y = touch.clientY - areaRect.top - c1.offsetHeight / 2;

    c1.style.left = `${touch.clientX - c1.offsetWidth / 2}px`;
    c1.style.top = `${touch.clientY - c1.offsetHeight / 2}px`;
}


c1.ontouchend = (e) => {
    const areaRect = area.getBoundingClientRect();
    const c1Rect = c1.getBoundingClientRect();
    const inArea1 =
        c1Rect.right > areaRect.left &&
        c1Rect.left < areaRect.right &&
        c1Rect.bottom > areaRect.top &&
        c1Rect.top < areaRect.bottom

    if (inArea1) {
        c1.style.display = 'none';
        basket.style.opacity = '0.6';
        setTimeout(() => {
            basket.style.opacity = '1';
            checkAllGone();
        }, 300)
    }
}

c2.ontouchmove = (e) => {
    const touch = e.touches[0];
    const areaRect = area.getBoundingClientRect();
    const x = touch.clientX - areaRect.left - c2.offsetWidth / 2;
    const y = touch.clientY - areaRect.top - c2.offsetHeight / 2;
    c2.style.left = `${touch.clientX - c2.offsetWidth / 2}px`;
    c2.style.top = `${touch.clientY - c2.offsetHeight / 2}px`;
}

c2.ontouchend = (e) => {
    const areaRect = area.getBoundingClientRect();
    const c2Rect = c2.getBoundingClientRect();
    const inArea2 =
        c2Rect.right > areaRect.left &&
        c2Rect.left < areaRect.right &&
        c2Rect.bottom > areaRect.top &&
        c2Rect.top < areaRect.bottom
    if (inArea2) {
        c2.style.display = 'none';
        basket.style.opacity = '0.6';
        setTimeout(() => {
            basket.style.opacity = '1';
            checkAllGone();
        }, 300)
    }

}

c3.ontouchmove = (e) => {
    const touch = e.touches[0];
    const areaRect = area.getBoundingClientRect();
    const x = touch.clientX - areaRect.left - c3.offsetWidth / 2;
    const y = touch.clientY - areaRect.top - c3.offsetHeight / 2;
    c3.style.left = `${touch.clientX - c3.offsetWidth / 2}px`;
    c3.style.top = `${touch.clientY - c3.offsetHeight / 2}px`;
}

c3.ontouchend = (e) => {
    const areaRect = area.getBoundingClientRect();
    const c3Rect = c3.getBoundingClientRect();
    const inArea2 =
        c3Rect.right > areaRect.left &&
        c3Rect.left < areaRect.right &&
        c3Rect.bottom > areaRect.top &&
        c3Rect.top < areaRect.bottom
    if (inArea2) {
        c3.style.display = 'none';
        basket.style.opacity = '0.6';
        setTimeout(() => {
            basket.style.opacity = '1';
            checkAllGone();
        }, 300)
    }

}

c4.ontouchmove = (e) => {
    const areaRect = area.getBoundingClientRect();
    const touch = e.touches[0];
    const x = touch.clientX - areaRect.left - c4.offsetWidth / 2;
    const y = touch.clientY - areaRect.top - c4.offsetHeight / 2;
    c4.style.left = `${touch.clientX - c4.offsetWidth / 2}px`;
    c4.style.top = `${touch.clientY - c4.offsetHeight / 2}px`;
}

c4.ontouchend = (e) => {
    const areaRect = area.getBoundingClientRect();
    const c4Rect = c4.getBoundingClientRect();
    const inArea4 =
        c4Rect.right > areaRect.left &&
        c4Rect.left < areaRect.right &&
        c4Rect.bottom > areaRect.top &&
        c4Rect.top < areaRect.bottom
    if (inArea4) {
        c4.style.display = 'none';
        basket.style.opacity = '0.6';
        setTimeout(() => {
            basket.style.opacity = '1';
            checkAllGone();
        }, 300)
    }

}

c5.ontouchmove = (e) => {
    const areaRect = area.getBoundingClientRect();
    const c5Rect = c5.getBoundingClientRect();
    const touch = e.touches[0];
    const x = touch.clientX - areaRect.left - c5.offsetWidth / 2;
    const y = touch.clientY - areaRect.top - c5.offsetHeight / 2;
    c5.style.left = `${touch.clientX - c5.offsetWidth / 2}px`;
    c5.style.top = `${touch.clientY - c5.offsetHeight / 2}px`;
}

c5.ontouchend = (e) => {
    const areaRect = area.getBoundingClientRect();
    const c5Rect = c5.getBoundingClientRect();
    const inArea5 =
        c5Rect.right > areaRect.left &&
        c5Rect.left < areaRect.right &&
        c5Rect.bottom > areaRect.top &&
        c5Rect.top < areaRect.bottom
    if (inArea5) {
        c5.style.display = 'none';
        basket.style.opacity = '0.6';
        setTimeout(() => {
            basket.style.opacity = '1';
            checkAllGone();
        }, 300)
    }

}

function checkAllGone() {
    if (
        getComputedStyle(c1).display === 'none' &&
        getComputedStyle(c2).display === 'none' &&
        getComputedStyle(c3).display === 'none' &&
        getComputedStyle(c4).display === 'none' &&
        getComputedStyle(c5).display === 'none'
    ) {
        saytidy.textContent = '굿굿!';
    }
}
