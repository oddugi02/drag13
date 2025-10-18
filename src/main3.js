const shoplist = document.querySelector('#shoplist');
const egg = document.querySelector('#egg');
const bread = document.querySelector('#bread');
const tomato = document.querySelector('#tomato');
const avocado = document.querySelector('#avocado');
const cheese = document.querySelector('#cheese');
const shelf1 = document.querySelector('#shelf1');
const shelf2 = document.querySelector('#shelf2');
const shelf3 = document.querySelector('#shelf3');
const shampoo = document.querySelector('#shampoo');
const eggspan = document.querySelector('#eggspan');
const breadspan = document.querySelector('#breadspan');
const tomatospan = document.querySelector('#tomatospan');

function checkAllInCart() {
    if (
        egg.style.opacity === '0' &&
        bread.style.opacity === '0' &&
        tomato.style.opacity === '0'
    ) {

        setTimeout(() => {
            cart.textContent = '장보기 완료! ◝(ᵔᗜᵔ)◜☆';
            setTimeout(() => {
                cart.textContent = '카트';
                eggspan.style.textDecoration = 'none'
                breadspan.style.textDecoration = 'none'
                tomatospan.style.textDecoration = 'none'
                egg.style.opacity = 1;
                bread.style.opacity = 1;
                tomato.style.opacity = 1;
                eggspan.style.opacity = 1;
                breadspan.style.opacity = 1;
                tomatospan.style.opacity = 1;
                egg.style.left = '140px';
                egg.style.top = '100px';
                bread.style.left = '250px';
                bread.style.top = '82px';
                tomato.style.left = '160px';
                tomato.style.top = '190px';
            }, 1500)
        }, 1000)


    }
}

egg.ontouchmove = (e) => {
    const touch = e.touches[0];
    const x = touch.clientX - egg.offsetWidth / 2;
    const y = touch.clientY - egg.offsetHeight / 2;
    egg.style.left = `${x}px`;
    egg.style.top = `${y}px`;

}

egg.ontouchend = function () {
    const eggBox = egg.getBoundingClientRect();
    const cartBox = cart.getBoundingClientRect();
    const isOverlap = !(
        eggBox.right < cartBox.left ||
        eggBox.left > cartBox.right ||
        eggBox.bottom < cartBox.top ||
        eggBox.top > cartBox.bottom
    )
    if (isOverlap) {
        eggspan.style.textDecoration = 'line-through';
        eggspan.style.opacity = 0.5;
        cart.style.background = 'lightgreen';
        setTimeout(() => {
            cart.style.background = 'skyblue'
        }, 500)
        egg.style.opacity = 0;
        checkAllInCart();
    }
}

bread.ontouchmove = (e) => {
    const touch = e.touches[0];
    const x = touch.clientX - bread.offsetWidth / 2;
    const y = touch.clientY - bread.offsetHeight / 2;
    bread.style.left = `${x}px`;
    bread.style.top = `${y}px`;
}

bread.ontouchend = function () {
    const breadBox = bread.getBoundingClientRect();
    const cartBox = cart.getBoundingClientRect();
    const isOverlap = !(
        breadBox.right < cartBox.left ||
        breadBox.left > cartBox.right ||
        breadBox.bottom < cartBox.top ||
        breadBox.top > cartBox.bottom
    );
    if (isOverlap) {
        breadspan.style.textDecoration = 'line-through';
        breadspan.style.opacity = 0.5;
        cart.style.background = 'lightgreen';
        setTimeout(() => {
            cart.style.background = 'skyblue'
        }, 500)
        bread.style.opacity = 0;
        checkAllInCart();
    }
}

tomato.ontouchmove = (e) => {
    const touch = e.touches[0];
    const x = touch.clientX - tomato.offsetWidth / 2;
    const y = touch.clientY - tomato.offsetHeight / 2;
    tomato.style.left = `${x}px`;
    tomato.style.top = `${y}px`;
}

tomato.ontouchend = function () {
    const tomatoBox = tomato.getBoundingClientRect();
    const cartBox = cart.getBoundingClientRect();
    const isOverlap = !(
        tomatoBox.right < cartBox.left ||
        tomatoBox.left > cartBox.right ||
        tomatoBox.bottom < cartBox.top ||
        tomatoBox.top > cartBox.bottom
    );
    if (isOverlap) {
        tomatospan.style.textDecoration = 'line-through';
        tomatospan.style.opacity = 0.5;
        cart.style.background = 'lightgreen';
        setTimeout(() => {
            cart.style.background = 'skyblue'
        }, 500)
        tomato.style.opacity = 0;
        checkAllInCart();
    }
}


