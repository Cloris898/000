
const loadingScreen = document.getElementById("loading-screen");

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");

const envelope = document.getElementById("envelope");

const bgm = document.getElementById("bgm");

const musicBtn = document.getElementById("music-btn");

const typingText = document.getElementById("letter-text");

let page2Ready = false;
let page2Clicked = false;
let page3Ready = false;
let typingInterval = null;
let restartTimeout = null;

setTimeout(() => {

    loadingScreen.style.opacity = "0";

    setTimeout(() => {

        loadingScreen.style.display = "none";

    }, 1000);

}, 2800);


envelope.addEventListener("click", () => {

    envelope.classList.add("open");

    bgm.play();

    createPetals();

    setTimeout(() => {

        page1.classList.remove("active");
        page2.classList.add("active");
        page2.style.pointerEvents = "none";
        page2Ready = false;
        page2Clicked = false;

        const page2LastAnimation = page2.querySelector(".fade-in.delay-2");
        if (page2LastAnimation) {
            const onAnimationEnd = () => {
                page2Ready = true;
                page2.style.pointerEvents = "";
                page2LastAnimation.removeEventListener("animationend", onAnimationEnd);
            };
            page2LastAnimation.addEventListener("animationend", onAnimationEnd);
        } else {
            setTimeout(() => {
                page2Ready = true;
                page2.style.pointerEvents = "";
            }, 4200);
        }

    }, 1800);

});


page2.addEventListener("click", () => {

    if (!page2Ready || page2Clicked) return;

    page2Clicked = true;
    page2.style.pointerEvents = "none";
    page3Ready = false;
    page3.style.pointerEvents = "none";

    page2.classList.remove("active");
    page3.classList.add("active");

    startTyping();

});


page3.addEventListener("click", () => {
    if (!page3Ready) return;
    restart();
});


const message = `亲爱滴妈咪:

母亲节快乐！💕
谢谢你一直以来对我的照顾和陪伴

我想说
你首先是你自己 然后才是我妈妈
我希望你能勇敢做你想做的事情
无论是画画还是烘焙
我希望你做这些事情的时候
是开心快乐的

小时候总觉得你什么都会
长大以后才发现
原来你也是第一次当妈妈

谢谢你包容我的情绪
谢谢你一直站在我这边
希望你以后每天都开心、健康、轻松
我会慢慢长大
也会慢慢学着照顾你

我爱你！💗
`;

let index = 0;

function startTyping() {
    index = 0;
    typingText.textContent = "";
    page3Ready = false;
    if (typingInterval) {
        clearInterval(typingInterval);
    }
    if (restartTimeout) {
        clearTimeout(restartTimeout);
    }

    typingInterval = setInterval(() => {
        typingText.textContent += message[index];
        index++;
        if (index >= message.length) {
            clearInterval(typingInterval);
            typingInterval = null;
            restartTimeout = setTimeout(() => {
                page3Ready = true;
                page3.style.pointerEvents = "";
            }, 5000);
        }
    }, 70);
}

function restart() {
    page3Ready = false;
    page3.style.pointerEvents = "none";
    page2Ready = false;
    page2Clicked = false;

    page3.classList.remove("active");
    page2.classList.remove("active");
    page1.classList.add("active");
    envelope.classList.remove("open");

    typingText.textContent = "";
    index = 0;
    if (typingInterval) {
        clearInterval(typingInterval);
        typingInterval = null;
    }
    if (restartTimeout) {
        clearTimeout(restartTimeout);
        restartTimeout = null;
    }

    page2.querySelectorAll(".fade-in").forEach((el) => {
        el.style.animation = "none";
        void el.offsetWidth;
        el.style.animation = "";
    });
}


musicBtn.addEventListener("click", () => {

    if (bgm.paused) {

        bgm.play();

    } else {

        bgm.pause();

    }

});


function createPetals() {

    setInterval(() => {

        const petal = document.createElement("img");

        petal.src = "assets/petal.png";

        petal.classList.add("petal");

        petal.style.left = Math.random() * window.innerWidth + "px";

        petal.style.animationDuration =
            4 + Math.random() * 5 + "s";

        petal.style.opacity =
            Math.random();

        document.body.appendChild(petal);

        setTimeout(() => {

            petal.remove();

        }, 9000);

    }, 300);

}