const soilroad = document.querySelector('#soilroad')
const grass = document.querySelector('#grass')
const dog = document.querySelector('#dog')
const grab = document.querySelector('#grab')
const grabtext = document.querySelector('#grabtext')
const hand = document.querySelector('#hand')
const home = document.querySelector('#home')
const walkover = document.querySelector('#walkover')

hand.style.display = 'none'
walkover.style.display = 'none'

grab.ontouchstart = (e) => {

    grab.style.background = 'red';
    const touch = e.touches[0];
    grab.startX = touch.clientX - grab.offsetLeft;
    grab.startY = touch.clientY - grab.offsetTop;
}

grab.ontouchmove = (e) => {
    hand.style.display = 'block'
    grab.style.background = 'lightgray'
    grabtext.textContent = '';
    const touch = e.touches[0];
    const x = touch.clientX - grab.startX;
    const y = touch.clientY - grab.startY / 2;
    grab.style.left = `${x}px`;
    grab.style.top = `${y}px`;
    const dogx = x - 30;
    const dogy = y - 30;
    dog.style.left = `${dogx}px`;
    dog.style.top = `${dogy}px`;

}

grab.ontouchend = (e) => {
    grab.style.background = 'red'
    hand.style.display = 'none'
    const grabrect = grab.getBoundingClientRect();
    const homerect = home.getBoundingClientRect();
    const isAtHome = !(
        grabrect.right < homerect.left ||
        grabrect.left > homerect.right ||
        grabrect.bottom < homerect.top ||
        grabrect.top > homerect.bottom
    )

    if (isAtHome) {
        walkover.style.display = 'block'
        grab.style.display = 'none';
    } else {
        grab.style.display = 'block'

    }
}
