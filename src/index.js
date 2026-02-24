import './style.css';
import img001 from './assets/001.jpg';
import img002 from './assets/002.jpg';
import img003 from './assets/003.jpg';
import img004 from './assets/004.jpg';
import img005 from './assets/005.jpg';
import img006 from './assets/006.jpg';
import banner1 from './assets/banners.jpg';
import banner2 from './assets/RDR SIGLA MICA_.jpg'

const bannerContainer = document.querySelector('.banner');
const thumbnailsElement = document.querySelector('.thumbnails');

const imgContainer = document.createElement('img');
imgContainer.className = 'bannerIcon';
imgContainer.src = banner1;
bannerContainer.appendChild(imgContainer);
const bannerList = [banner1, banner2];
const navContainer = document.createElement('div');
bannerContainer.appendChild(navContainer);

let timeoutID;
let counter = 0;

function increaseCounter() {
    startTimeout()
    if (counter + 1 < bannerList.length) {
        counter++;
        return
    }
    counter = 0;
}

function removeActive() {
    const activeBtn = document.querySelector('.active');
    if (activeBtn) activeBtn.classList.remove('active');
}

function startTimeout() {
    timeoutID = setTimeout(() => {
        removeActive();
        increaseCounter();
        imgContainer.src = bannerList[counter];
        const navBtns = document.querySelectorAll('.navBtn');
        navBtns[counter].classList.add('active');
    }, 5000)
}

for (let i = 0; i < bannerList.length; i++) {
    const navBtn = document.createElement('div');
    navBtn.className = 'navBtn';
    if (i == counter) {
        navBtn.classList.add('active');
    }
    navBtn.addEventListener('click', function() {
        removeActive()
        clearTimeout(timeoutID);
        counter = i;
        startTimeout()
        navBtn.classList.add('active');
        imgContainer.src = bannerList[i];
    })
    navContainer.appendChild(navBtn);
}



const list = {
    box1: {
        img: img001,
        title:'',
        desc:'',
        link_video:''
    },
    box2: {
        img: img002,
        title:'',
        desc:'',
        link_video:''
    },
    box3: {
        img: img003,
        title:'',
        desc:'',
        link_video:''
    },
    box4: {
        img: img004,
        title:'',
        desc:'',
        link_video:''
    },
    box5: {
        img: img005,
        title:'',
        desc:'',
        link_video:''
    },
    box6: {
        img: img006,
        title:'',
        desc:'',
        link_video:''
    }
}


const btnColors = ["#70c7be", "#7f92cf", "#9d7ed0"];
const obj = Object.values(list)
for (let i = 0; i < obj.length; i++) {
    const box = document.createElement('div');
    box.className = 'box';
    thumbnailsElement.appendChild(box);
    const img = document.createElement('img')
    img.src = obj[i].img;
    img.alt = 'poza';
    box.appendChild(img);
    const title = document.createElement('div');
    title.className = 'title';
    if (obj[i].title == '') title.innerText = 'NICIUN TITLU ALES'
    box.appendChild(title);
    const desc = document.createElement('div');
    desc.className = 'desc';
    if (obj[i].desc == '') desc.innerText = 'TEXT DESCRIERE OPERATIUNE'
    box.appendChild(desc)
    const watchBtn = document.createElement('button');
    watchBtn.innerText = 'Watch';
    watchBtn.style.backgroundColor = btnColors[i] || btnColors[obj.length % i]
    box.appendChild(watchBtn)
}


startTimeout();