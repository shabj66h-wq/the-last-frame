const startScreen = document.getElementById("startScreen");
const beam = document.getElementById("beam");
const poster = document.getElementById("poster");

const text1 = document.getElementById("text1");
const text2 = document.getElementById("text2");

const logoStage = document.getElementById("logoStage");

const sound = document.getElementById("projectorSound");

const particles = document.getElementById("particles");


//---------------------
// گردوغبار
//---------------------

function createDust(){

    particles.innerHTML="";

    for(let i=0;i<20;i++){

        const dust=document.createElement("div");

        dust.className="dust";

        dust.style.left=(18+Math.random()*55)+"%";

        dust.style.top=(35+Math.random()*25)+"%";

        dust.style.animationDuration=
        (5+Math.random()*3)+"s";

        dust.style.animationDelay=
        (Math.random()*2)+"s";

        particles.appendChild(dust);

    }

}



//---------------------
// شروع
//---------------------

startScreen.addEventListener("click",()=>{

    startScreen.style.opacity="0";

    setTimeout(()=>{

        startScreen.style.display="none";

    },1000);



    // صدا

    sound.currentTime=0;

    sound.play().catch(()=>{});



    // نور

    setTimeout(()=>{

        beam.style.opacity="1";

        beam.style.animation=
        "breathe 3s infinite";

    },800);



    // Flicker خیلی کوتاه

    setTimeout(()=>{

        beam.style.opacity=".75";

        setTimeout(()=>{

            beam.style.opacity="1";

        },120);

    },1100);



    // گردوغبار

    setTimeout(()=>{

        createDust();

    },1200);



    // پوستر

    setTimeout(()=>{

        poster.style.opacity="1";

        poster.style.transform=

        "translate(-50%,-50%) scale(1)";

    },2600);



    // جمله اول

    setTimeout(()=>{

        text1.style.opacity="1";

    },5200);



    // جمله دوم

    setTimeout(()=>{

        text2.style.opacity="1";

    },7600);



    // لوگو

    setTimeout(()=>{

        logoStage.style.opacity="1";

    },9800);

});