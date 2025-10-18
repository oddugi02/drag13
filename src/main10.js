const tenten = document.querySelector('#tenten');
const tentensay = document.querySelector('#tentensay');
const smallguy = document.querySelector('#smallguy');
const midguy = document.querySelector('#midguy');
const bigguy = document.querySelector('#bigguy');
const building = document.querySelector('#building');

midguy.style.display = 'none';
bigguy.style.display = 'none';
building.style.display = 'none';

tenten.ontouchstart = () => {
    tenten.classList.add('change'); // 터치하면 도형으로 변환
    tentensay.style.display = 'none';
};

tenten.ontouchmove = (e) => {
    const touch = e.touches[0];
    const smallRec = smallguy.getBoundingClientRect();
    const x = touch.clientX - smallRec.left - smallguy.offsetWidth / 2;
    const y = touch.clientY - smallRec.top - smallguy.offsetHeight / 2;
    tenten.style.left = `${touch.clientX - smallguy.offsetWidth / 2}px`;
    tenten.style.top = `${touch.clientY - smallguy.offsetHeight / 2}px`;

}

tenten.ontouchend = (e) => {
    const smallRec = smallguy.getBoundingClientRect();
    const tentenRec = tenten.getBoundingClientRect();
    const midRec = midguy.getBoundingClientRect();
    const isInSmall =
        tentenRec.right > smallRec.left &&
        tentenRec.left < smallRec.right &&
        tentenRec.bottom > smallRec.top &&
        tentenRec.top < smallRec.bottom
    if (isInSmall) {
        smallguy.style.display = 'none';
        midguy.style.display = 'block'
        tenten.style.top = '50px';
        tenten.style.left = '200px';
        tenten.classList.remove('change');
    }
    const isInMid =
        midRec.right > tentenRec.left &&
        midRec.left < tentenRec.right &&
        midRec.bottom > tentenRec.top &&
        midRec.top < tentenRec.bottom
    if (isInMid) {
        midguy.style.display = 'none';
        bigguy.style.display = 'block';
        tenten.style.top = '50px';
        tenten.style.left = '200px';
        tenten.style.display = 'none';
        building.style.display = 'block';
    }
}


