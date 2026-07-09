// ============================
// Loader
// ============================

window.onload = function () {

setTimeout(() => {

document.getElementById("loader").style.opacity = "0";

setTimeout(() => {

document.getElementById("loader").style.display = "none";

},800);

},2500);

};


// ============================
// Start Button
// ============================

const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click",()=>{

document.querySelector(".memory").scrollIntoView({

behavior:"smooth"

});

});


// ============================
// Scroll Animation
// ============================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

sections.forEach(sec=>{

const top = sec.getBoundingClientRect().top;

if(top < window.innerHeight-120){

sec.style.opacity="1";

sec.style.transform="translateY(0px)";

}

});

});

sections.forEach(sec=>{

sec.style.opacity="0";

sec.style.transform="translateY(80px)";

sec.style.transition=".9s";

});


// ============================
// Secret Surprise
// ============================

document.getElementById("secret").onclick=function(){

alert("🤍\n\nTumi amar kache...\nEk shundor onuvuti.\n\nHappy Birthday Sonai ❤️");

}


// ============================
// Floating Hearts
// ============================

setInterval(()=>{

const heart=document.createElement("div");

heart.innerHTML="🤍";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="100vh";

heart.style.fontSize=(20+Math.random()*25)+"px";

heart.style.opacity=.8;

heart.style.transition="5s linear";

heart.style.pointerEvents="none";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.transform="translateY(-120vh)";

heart.style.opacity="0";

},100);

setTimeout(()=>{

heart.remove();

},5500);

},800);


// ============================
// Gallery Animation
// ============================

const images=document.querySelectorAll(".gallery img");

images.forEach(img=>{

img.addEventListener("mouseenter",()=>{

img.style.transform="scale(1.08)";

});

img.addEventListener("mouseleave",()=>{

img.style.transform="scale(1)";

});

});


// ============================
// Letter Fade
// ============================

window.addEventListener("scroll",()=>{

const letter=document.querySelector(".letter");

const pos=letter.getBoundingClientRect().top;

if(pos<window.innerHeight-150){

letter.style.opacity="1";

letter.style.transform="translateY(0px)";

}

});

document.querySelector(".letter").style.opacity="0";

document.querySelector(".letter").style.transform="translateY(100px)";

document.querySelector(".letter").style.transition="1.5s";


// ============================
// End Message
// ============================

console.log("Happy Birthday Sonai ❤️");
