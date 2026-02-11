const pages=[];
let current=0;
let trailActive=false;
const trail=[];
const trailCount=24;

let mouse={x:window.innerWidth/2,y:window.innerHeight/2};

document.addEventListener("mousemove",e=>{
mouse.x=e.clientX;
mouse.y=e.clientY;
});

function starRating(){
let stars='';
for(let i=1;i<=5;i++){
stars+=`<span class="star" onclick="rate(this)">★</span>`;
}
return `<div>${stars}</div>`;
}


pages.push(`
<div style="text-align:center">
<img src="flame-logo.png" style="width:140px;margin-bottom:20px;">
<h1 style="font-weight:800;text-align:center;">
Student Campus Life Survey
</h1>
<h2 style="font-weight:700;text-align:center;color:#555;">
HerCampus@FLAME 2026
</h2>
<p style="margin-top:20px;">
This survey aims to understand student experiences related to campus life,
events, dining and social culture within FLAME University.
</p>
<button onclick="next()">Start Survey</button>
</div>
`);

pages.push(`
<div class="question">
<h3>Batch:</h3>
<div class="options">
<label><input type="radio"> UGLE2025 (UG1)</label>
<label><input type="radio"> UGLE2024 (UG2)</label>
<label><input type="radio"> UGLE2023 (UG3)</label>
<label><input type="radio"> UGLE2022 (UG4)</label>
</div>
<button onclick="next()">Next</button>
</div>
`);

pages.push(`<h3>Campus Festival Experience Rating:</h3>${starRating(1)}<button onclick="next()">Next</button>`);
pages.push(`<h3>How well did the campus events meet your expectations?</h3>${starRating(2)}<button onclick="next()">Next</button>`);
pages.push(`<h3>How would you rate mess accommodations?</h3>${starRating(3)}<button onclick="next()">Next</button>`);

function yesno(q){
return `
<div class="options">
<label><input type="radio" onclick="handle('${q}','yes')"> Yes</label>
<label><input type="radio" onclick="handle('${q}','no')"> No</label>
</div>`;
}

pages.push(`<h3>Do you often leave campus for meals?</h3>${yesno('q5')}<button onclick="next()">Next</button>`);
pages.push(`<h3>Did you know about FLAME student discounts at the FatLabrador and Evara Cafe</h3>${yesno('q6')}<button onclick="next()">Next</button>`);

pages.push(`
<h3>Have you visited any of these popular restaurants/cafes:</h3>
<div class="options">
<label><input type="checkbox"> Irani Cafe</label>
<label><input type="checkbox"> Butter Bistro & Bar</label>
<label><input type="checkbox"> Toscano Balewadi</label>
<label><input type="checkbox"> Poetry by Love & Cheesecake</label>
<label><input type="checkbox"> The Boho House</label>
<label><input type="checkbox"> Publiq</label>
<label><input type="checkbox"> Tsuki</label>
<label><input type="checkbox"> Daily All Day</label>
<label><input type="checkbox"> La Plasir</label>
<label><input type="checkbox"> Elephant & Co</label>
</div>
<button onclick="next()">Next</button>
`);

pages.push(`<h3>Have you spent nights at an Airbnb/Rental/Hotel outside of campus?</h3>${yesno('q9')}<button onclick="next()">Next</button>`);
pages.push(`<h3>Are you planning on taking a night out soon?</h3>${yesno('q10')}<button onclick="next()">Next</button>`);
pages.push(`<h3>Night-out 14th Feb?</h3>${yesno('q11')}<button onclick="next()">Next</button>`);


pages.push(`<h3>Are you single?</h3>${yesno('single')}`);

function render(){
trailActive=false;
document.getElementById("form-pages").innerHTML=pages[current];
document.getElementById("progress-bar").style.width=(current/pages.length*100)+"%";
}

function next(){current++;render();}

function handle(q,val){
if(q==='single'){
if(val==='yes'){
document.getElementById("form-pages").innerHTML=`
<h3>ARE YOU SURE??</h3>
<div class="options">
<label><input type="radio" onclick="handle('sure','yes')"> Yes I'm single</label>
<label><input type="radio" onclick="handle('sure','no')"> No I'm locked tf in</label>
</div>`;
}else{
valentinePage();
}
}
if(q==='sure'){
if(val==='yes'){handle('single','yes');}
else{valentinePage();}
}
}

function valentinePage(){
document.getElementById("form-pages").innerHTML=`
<div style="text-align:center;padding:20px;">
<h1 style="font-size:34px;margin-bottom:10px;">
Even though you had no expectations 😅
</h1>
<p style="font-size:20px;margin-bottom:30px;">
& thought its gay… screw you anyways ❤️
</p>
<h2 style="font-size:40px;margin-bottom:40px;">
will you be my valentine?
</h2>
<button onclick="yesClicked()" style="font-size:18px;padding:14px 28px;background:#e91e63;">
YES 💖
</button>
<button id="noBtn" style="margin-left:15px;font-size:18px;padding:14px 28px;">
NO (I'M DUMB ASF)
</button>
</div>
`;

document.getElementById("noBtn").onmouseover=()=>{
let btn=document.getElementById("noBtn");
btn.style.position="absolute";
btn.style.left=Math.random()*60+"vw";
btn.style.top=Math.random()*60+"vh";
};
}

function heartExplosion(){
for(let i=0;i<60;i++){
let heart=document.createElement("div");
heart.className="explosion-heart";
heart.innerHTML="❤️";
heart.style.left=window.innerWidth/2+"px";
heart.style.top=window.innerHeight/2+"px";
const angle=Math.random()*2*Math.PI;
const distance=200+Math.random()*200;
heart.style.setProperty("--x",Math.cos(angle)*distance+"px");
heart.style.setProperty("--y",Math.sin(angle)*distance+"px");
document.body.appendChild(heart);
setTimeout(()=>heart.remove(),1200);
}
}

function yesClicked(){
heartExplosion();
finalPage();
}

function initTrail(){
if(trail.length>0) return;
for(let i=0;i<trailCount;i++){
const el=document.createElement("div");
el.className="trail-item";
el.textContent=i%2===0?"❤️":"🐞";
document.body.appendChild(el);
trail.push({el,x:mouse.x,y:mouse.y});
}
trailActive=true;
}

function animateTrail(){
requestAnimationFrame(animateTrail);
if(!trailActive) return;

let targetX=mouse.x;
let targetY=mouse.y;

trail.forEach(f=>{
f.x+=(targetX-f.x)*0.18;
f.y+=(targetY-f.y)*0.18;
f.el.style.transform=`translate(${f.x}px,${f.y}px)`;
targetX=f.x;
targetY=f.y;
});
}

animateTrail();

function finalPage(){
document.getElementById("form-pages").innerHTML=`
<div class="final-collage-bg">
    
    <div class="final-overlay">
    <h2>Survey Completed</h2>
    
    <p>
    Thank you for participating in the Student Campus Life Survey.
    Your responses have been successfully recorded by HerCampus@FLAME 2026.
    </p>
    
    <p style="margin-top:20px;font-size:18px;">
    (and also… you just made my entire day ❤️ (type shi))
    </p>
    
    </div>
    
    </div>
    `;
    
initTrail();
}

function rate(el){
let stars=el.parentNode.querySelectorAll('.star');
stars.forEach(s=>s.classList.remove('active'));
for(let i=0;i<=Array.from(stars).indexOf(el);i++){
stars[i].classList.add('active');
}
}

render();