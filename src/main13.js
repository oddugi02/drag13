const animal = document.querySelector('#animal');
const say = document.querySelector('#say');
const aftersay = document.querySelector('#aftersay');
const hand = document.querySelector('#hand');
const thx = document.querySelector('#thx');

aftersay.style.display = 'none';
say.textContent = '나 쓰다듬어줘'

animal.ontouchmove = (e) => {
    say.style.display = 'none';
    const touch = e.touches[0];
    animal.style.left = `${touch.clientX - animal.offsetWidth / 2}px`;
    animal.style.top = `${touch.clientY - animal.offsetHeight / 2}px`;
    const handRec = hand.getBoundingClientRect();
    const animalRec = animal.getBoundingClientRect();
    const isInHand =
        animalRec.right > handRec.left &&
        animalRec.left < handRec.right &&
        animalRec.bottom > handRec.top &&
        animalRec.top < handRec.bottom
    if (isInHand) {
        setTimeout(() => {
            aftersay.style.display = 'block';
            aftersay.style.left = '90px'
            aftersay.style.top = '100px'
        }, 3000)
    }
}

animal.ontouchend = (e) => {
    setTimeout(() => {
        animal.style.left = '70px';
        animal.style.top = '250px';
        aftersay.style.display = 'none';
    }, 3100)
}