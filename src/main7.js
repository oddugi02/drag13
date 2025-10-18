const q1b1 = document.querySelector('#q1b1');
const q1b2 = document.querySelector('#q1b2');
const q2b1 = document.querySelector('#q2b1');
const q2b2 = document.querySelector('#q2b2');
const q3b1 = document.querySelector('#q3b1');
const q3b2 = document.querySelector('#q3b2');
const okay = document.querySelector('#okay');
const votepaper = document.querySelector('#votepaper');

q2b1.style.display = 'none';
q2b2.style.display = 'none';
q3b1.style.display = 'none';
q3b2.style.display = 'none';
okay.style.display = 'none';

votepaper.ontouchstart = (e) => {

}

votepaper.ontouchmove = (e) => {
    const touch = e.touches[0];
    const x = touch.clientX - votepaper.offsetWidth / 2;
    const y = touch.clientY - votepaper.offsetHeight / 2;
    votepaper.style.left = `${x}px`;
    votepaper.style.top = `${y}px`;

}

votepaper.ontouchend = (e) => {
    const votepaperRect = votepaper.getBoundingClientRect();
    const q1b1Rect = q1b1.getBoundingClientRect();
    const q1b2Rect = q1b2.getBoundingClientRect();
    const q2b1Rect = q2b1.getBoundingClientRect();
    const q2b2Rect = q2b2.getBoundingClientRect();
    const q3b1Rect = q3b1.getBoundingClientRect();
    const q3b2Rect = q3b2.getBoundingClientRect();

    const isInq1b1 = !(
        votepaperRect.right < q1b1Rect.left ||
        votepaperRect.left > q1b1Rect.right ||
        votepaperRect.bottom < q1b1Rect.top ||
        votepaperRect.top > q1b1Rect.bottom
    )
    const isInq1b2 = !(
        votepaperRect.right < q1b2Rect.left ||
        votepaperRect.left > q1b2Rect.right ||
        votepaperRect.bottom < q1b2Rect.top ||
        votepaperRect.top > q1b2Rect.bottom
    )
    if (isInq1b1) {
        q1b1.style.backgroundColor = 'pink';
        votepaper.style.display = 'none';
        setTimeout(() => {
            q1b1.style.display = 'none';
            q1b2.style.display = 'none';
            q2b1.style.display = 'block';
            q2b2.style.display = 'block';
            votepaper.style.display = 'block';
        }, 800)
        votepaper.style.left = '220px';
        votepaper.style.top = '250px';
    } else if (isInq1b2) {
        q1b2.style.backgroundColor = 'skyblue';
        votepaper.style.display = 'none'
        setTimeout(() => {
            q1b1.style.display = 'none';
            q1b2.style.display = 'none';
            q2b1.style.display = 'block';
            q2b2.style.display = 'block';
            votepaper.style.display = 'block';
        }, 800)
        votepaper.style.left = '220px';
        votepaper.style.top = '250px';
    }

    const isInq2b1 = !(
        votepaperRect.right < q2b1Rect.left ||
        votepaperRect.left > q2b1Rect.right ||
        votepaperRect.bottom < q2b1Rect.top ||
        votepaperRect.top > q2b1Rect.bottom
    )
    const isInq2b2 = !(
        votepaperRect.right < q2b2Rect.left ||
        votepaperRect.left > q2b2Rect.right ||
        votepaperRect.bottom < q2b2Rect.top ||
        votepaperRect.top > q2b2Rect.bottom
    )
    if (isInq2b1) {
        q2b1.style.backgroundColor = 'pink';
        votepaper.style.display = 'none'
        setTimeout(() => {
            q2b1.style.display = 'none';
            q2b2.style.display = 'none';
            q3b1.style.display = 'block';
            q3b2.style.display = 'block';
            votepaper.style.display = 'block';
        }, 800)
        votepaper.style.left = '220px';
        votepaper.style.top = '250px';
    }
    if (isInq2b2) {
        q2b2.style.backgroundColor = 'skyblue';
        votepaper.style.display = 'none'
        setTimeout(() => {
            q2b1.style.display = 'none';
            q2b2.style.display = 'none';
            q3b1.style.display = 'block';
            q3b2.style.display = 'block';
            votepaper.style.display = 'block';
        }, 800)
        votepaper.style.left = '220px';
        votepaper.style.top = '250px';
    }
    const isInq3b1 = !(
        votepaperRect.right < q3b1Rect.left ||
        votepaperRect.left > q3b1Rect.right ||
        votepaperRect.bottom < q3b1Rect.top ||
        votepaperRect.top > q3b1Rect.bottom
    )
    const isInq3b2 = !(
        votepaperRect.right < q3b2Rect.left ||
        votepaperRect.left > q3b2Rect.right ||
        votepaperRect.bottom < q3b2Rect.top ||
        votepaperRect.top > q3b2Rect.bottom
    )
    if (isInq3b1) {
        q3b1.style.backgroundColor = 'pink';
        votepaper.style.display = 'none';
        setTimeout(() => {
            q3b1.style.display = 'none';
            q3b2.style.display = 'none';
            okay.style.display = 'block';
        }, 800)

    }
    if (isInq3b2) {
        q3b2.style.backgroundColor = 'skyblue';
        votepaper.style.display = 'none';
        setTimeout(() => {
            q3b1.style.display = 'none';
            q3b2.style.display = 'none';
            okay.style.display = 'block';
        }, 800)

    }
}





