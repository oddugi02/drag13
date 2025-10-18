const a = document.querySelector('#a');
const b = document.querySelector('#b');
const c = document.querySelector('#c');
const d = document.querySelector('#d');
const e = document.querySelector('#e');
const blank1 = document.querySelector('#blank1');
const blank2 = document.querySelector('#blank2');
const blank3 = document.querySelector('#blank3');
const blank4 = document.querySelector('#blank4');
const blank5 = document.querySelector('#blank5');
const sayarray = document.querySelector('#sayarray');
const saysmart = document.querySelector('#saysmart');

saysmart.style.display = 'none';

a.ontouchmove = (e) => {
    const touch = e.touches[0];
    const blank1Rec = blank1.getBoundingClientRect();
    const x = touch.clientX - blank1Rec.left - a.offsetWidth / 2;
    const y = touch.clientY - blank1Rec.top - a.offsetHeight / 2;
    a.style.left = `${touch.clientX - a.offsetWidth / 2}px`;
    a.style.top = `${touch.clientY - a.offsetHeight / 2}px`;
}

a.ontouchend = (e) => {
    const blank1Rec = blank1.getBoundingClientRect();
    const aRec = a.getBoundingClientRect();
    const isInBlank1 =
        aRec.right > blank1Rec.left &&
        aRec.left < blank1Rec.right &&
        aRec.bottom > blank1Rec.top &&
        aRec.top < blank1Rec.bottom
    if (isInBlank1) {
        a.style.left = '180px';
        a.style.top = '90px';
        a.style.backgroundColor = 'lightgreen';
        checkAllGreen();
    }
}

b.ontouchmove = (e) => {
    const touch = e.touches[0];
    const blank2Rec = blank2.getBoundingClientRect();
    const x = touch.clientX - blank2Rec.left - b.offsetWidth / 2;
    const y = touch.clientY - blank2Rec.top - b.offsetHeight / 2;
    b.style.left = `${touch.clientX - b.offsetWidth / 2}px`;
    b.style.top = `${touch.clientY - b.offsetHeight / 2}px`;
}

b.ontouchend = (e) => {
    const bRec = b.getBoundingClientRect();
    const blank2Rec = blank2.getBoundingClientRect();
    const isInBlank2 =
        bRec.right > blank2Rec.left &&
        bRec.left < blank2Rec.right &&
        bRec.bottom > blank2Rec.top &&
        bRec.top < blank2Rec.bottom
    if (isInBlank2) {
        b.style.left = '180px';
        b.style.top = '170px';
        b.style.backgroundColor = 'lightgreen';
        checkAllGreen();
    }
}

c.ontouchmove = (e) => {
    const touch = e.touches[0];
    const blank3Rec = blank3.getBoundingClientRect();
    const x = touch.clientX - blank3Rec.left - c.offsetWidth / 2;
    const y = touch.clientY - blank3Rec.top - c.offsetHeight / 2;
    c.style.left = `${touch.clientX - c.offsetWidth / 2}px`;
    c.style.top = `${touch.clientY - c.offsetHeight / 2}px`;
}

c.ontouchend = (e) => {
    const cRec = c.getBoundingClientRect();
    const blank3Rec = blank3.getBoundingClientRect();
    const isInBlank3 =
        cRec.right > blank3Rec.left &&
        cRec.left < blank3Rec.right &&
        cRec.bottom > blank3Rec.top &&
        cRec.top < blank3Rec.bottom
    if (isInBlank3) {
        c.style.left = '180px';
        c.style.top = '250px';
        c.style.backgroundColor = 'lightgreen';
        checkAllGreen();
    }
}

// d → blank4
d.ontouchmove = (e) => {
    const touch = e.touches[0];
    const blank4Rec = blank4.getBoundingClientRect();
    const x = touch.clientX - blank4Rec.left - d.offsetWidth / 2;
    const y = touch.clientY - blank4Rec.top - d.offsetHeight / 2;
    d.style.left = `${touch.clientX - d.offsetWidth / 2}px`;
    d.style.top = `${touch.clientY - d.offsetHeight / 2}px`;
}

d.ontouchend = (e) => {
    const dRec = d.getBoundingClientRect();
    const blank4Rec = blank4.getBoundingClientRect();
    const isInBlank4 =
        dRec.right > blank4Rec.left &&
        dRec.left < blank4Rec.right &&
        dRec.bottom > blank4Rec.top &&
        dRec.top < blank4Rec.bottom;
    if (isInBlank4) {
        d.style.left = '180px';
        d.style.top = '330px';
        d.style.backgroundColor = 'lightgreen';
        checkAllGreen();
    }
}

// e → blank5
f.ontouchmove = (e) => {
    const touch = e.touches[0];
    const blank5Rec = blank5.getBoundingClientRect();
    const x = touch.clientX - blank5Rec.left - f.offsetWidth / 2;
    const y = touch.clientY - blank5Rec.top - f.offsetHeight / 2;
    f.style.left = `${touch.clientX - f.offsetWidth / 2}px`;
    f.style.top = `${touch.clientY - f.offsetHeight / 2}px`;
}
f.ontouchend = (e) => {
    const fRec = f.getBoundingClientRect();
    const blank5Rec = blank5.getBoundingClientRect();
    const isInBlank5 =
        fRec.right > blank5Rec.left &&
        fRec.left < blank5Rec.right &&
        fRec.bottom > blank5Rec.top &&
        fRec.top < blank5Rec.bottom;
    if (isInBlank5) {
        f.style.left = '180px';
        f.style.top = '410px';
        f.style.backgroundColor = 'lightgreen';
        checkAllGreen();
    }
}

function checkAllGreen() {
    if (a.style.backgroundColor === 'lightgreen' &&
        b.style.backgroundColor === 'lightgreen' &&
        c.style.backgroundColor === 'lightgreen' &&
        d.style.backgroundColor === 'lightgreen' &&
        f.style.backgroundColor === 'lightgreen'
    ) {
        setTimeout(() => {
            a.style.display = 'none'
            b.style.display = 'none'
            c.style.display = 'none'
            d.style.display = 'none'
            f.style.display = 'none'
            blank1.style.display = 'none'
            blank2.style.display = 'none'
            blank3.style.display = 'none'
            blank4.style.display = 'none'
            blank5.style.display = 'none'
            sayarray.style.display = 'none'
            saysmart.style.display = 'block'
        }, 1000)
    }
}