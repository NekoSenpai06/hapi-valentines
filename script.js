let size = 100;
let count = 12;
const yesBtn = document.getElementById('yes');
const noBtn = document.getElementById('no');
const sub = document.getElementById('sub');
const image = document.querySelector('img');
const imgMain = document.getElementById('imgMain');

const container = document.querySelector('.container');
const mainContainer = document.querySelector('.main');
const footer = document.querySelector('footer');

const sadDudu = ['sad_dudu.gif', 'sad_dudu1.gif', 'sad_dudu2.gif', 'sad_dudu3.gif'];
const words = ["why?", "baby pleaseee", "why not :<", "aww why..", "please babyyy", "why not? i'll be sad..", ":<"];
const disabledBtn = "AHA! You have no choice now!";

function run(e) {
    size += 10;
    let randomDudu = Math.floor(Math.random() * sadDudu.length);
    let randWords = Math.floor(Math.random() * words.length);
    if(e === 1) {
        container.style.display = 'none';
        mainContainer.style.display = 'block';
        footer.style.display = 'block';
    }

    else if(e === 2) {
        yesBtn.style.width = `${size}px`;
        yesBtn.style.height = `${size}px`;
        count -= 1;
        image.setAttribute('src', sadDudu[randomDudu])
        sub.innerHTML = words[randWords];
        if(count === 1) {
            noBtn.setAttribute('disabled', true);
            noBtn.style.display = 'none';
            sub.innerHTML = disabledBtn;
            image.setAttribute('src', 'dudu_confident.gif')
        }
    }
}