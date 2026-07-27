/* ==========================================
   JANITH ❤️ SENURI WEDDING INVITATION
   PREMIUM SCRIPT
========================================== */



// ==========================================
// COUNTDOWN TIMER
// ==========================================


const weddingDate = new Date(
    "August 21, 2026 00:00:00"
).getTime();



function updateCountdown(){


    const now = new Date().getTime();


    const distance = weddingDate - now;



    if(distance <= 0){


        document.getElementById("days").innerHTML="00";
        document.getElementById("hours").innerHTML="00";
        document.getElementById("minutes").innerHTML="00";
        document.getElementById("seconds").innerHTML="00";


        return;


    }




    const days = Math.floor(

        distance /

        (1000 * 60 * 60 * 24)

    );



    const hours = Math.floor(

        (distance %

        (1000 * 60 * 60 * 24))

        /

        (1000 * 60 * 60)

    );



    const minutes = Math.floor(

        (distance %

        (1000 * 60 * 60))

        /

        (1000 * 60)

    );



    const seconds = Math.floor(

        (distance %

        (1000 * 60))

        /

        1000

    );





    document.getElementById("days").innerHTML =
    days;


    document.getElementById("hours").innerHTML =
    hours;


    document.getElementById("minutes").innerHTML =
    minutes;


    document.getElementById("seconds").innerHTML =
    seconds;



}



setInterval(updateCountdown,1000);

updateCountdown();







// ==========================================
// OPEN INVITATION
// ==========================================



function openInvitation(){


    window.scrollTo({


        top:window.innerHeight,


        behavior:"smooth"


    });



    startMusic();


}








// ==========================================
// MUSIC PLAYER
// ==========================================


const music = document.getElementById("music");


const musicBtn = document.getElementById("musicBtn");


let musicPlaying=false;





function startMusic(){


    music.play()

    .then(()=>{


        musicPlaying=true;


        musicBtn.innerHTML="🔊";


    })


    .catch(()=>{


        console.log(

        "Browser requires user interaction"

        );


    });



}






musicBtn.addEventListener(

"click",

()=>{


    if(musicPlaying){


        music.pause();


        musicPlaying=false;


        musicBtn.innerHTML="🎵";


    }


    else{


        music.play();


        musicPlaying=true;


        musicBtn.innerHTML="🔊";


    }


}

);









// ==========================================
// SCROLL FADE ANIMATION
// ==========================================



const observer = new IntersectionObserver(

(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.classList.add("show");


}


});


},

{

threshold:0.15

}

);




document

.querySelectorAll(

    ".section, .card, .gallery img, .story-item"

)

.forEach(element=>{


observer.observe(element);


});



/* ==========================================
   PREMIUM HEART PARTICLES
========================================== */

const container = document.getElementById("particles");

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart-particle";

    //----------------------------------
    // Random Size
    //----------------------------------

    const size = 8 + Math.random()*18;

    heart.style.width = size+"px";
    heart.style.height = size+"px";

    //----------------------------------
    // Random X
    //----------------------------------

    let startX = Math.random()*window.innerWidth;

    //----------------------------------
    // Start BELOW screen
    //----------------------------------

    let startY = window.innerHeight + 60;

    heart.style.left = startX+"px";
    heart.style.top = startY+"px";

    //----------------------------------
    // Appearance
    //----------------------------------

    heart.style.opacity =
        0.15 + Math.random()*0.55;

    container.appendChild(heart);

    //----------------------------------
    // Animation values
    //----------------------------------

    let y = startY;

    let x = startX;

    const speed =
        0.4 + Math.random()*0.7;

    const drift =
        (Math.random()-0.5)*0.35;

    const rotate =
        (Math.random()-0.5)*0.6;

    let angle = -45;

    function animate(){

        y -= speed;

        x += drift;

        angle += rotate;

        heart.style.transform =

            `translate(${x-startX}px,${y-startY}px)
             rotate(${angle}deg)`;

        if(y < -80){

            heart.remove();

            return;

        }

        requestAnimationFrame(animate);

    }

    requestAnimationFrame(animate);

}

/* ------------------------------------
   Slowly fill screen
------------------------------------ */

setTimeout(()=>{

    setInterval(createHeart,450);

},1200);








// ==========================================
// IMAGE LOAD EFFECT
// ==========================================



window.addEventListener(

"load",

()=>{


document.body.classList.add("loaded");


}

);



// ==========================================
// ADD TO CALENDAR
// ==========================================


function addToCalendar(){


    const event = {
    
    title:
    "Janith ❤️ Senuri Wedding",
    
    
    start:
    "20260821T073000",
    
    
    end:
    "20260821T130000",
    
    
    description:
    "Church Ceremony - 07.30 AM\nPoruwa Ceremony - 10.10 AM\nReception - Moon Light Orilla Hotel, Nainamadama",
    
    
    location:
    "St. Mary's Church Dummalakotuwa & Moon Light Orilla Hotel Nainamadama"
    
    
    };
    
    
    
    
    
    const calendarURL =
    
    "https://calendar.google.com/calendar/render?action=TEMPLATE"
    
    +
    
    "&text="
    
    +
    
    encodeURIComponent(event.title)
    
    
    +
    
    "&dates="
    
    +
    
    event.start
    
    +
    
    "/"
    
    +
    
    event.end
    
    
    
    +
    
    "&details="
    
    +
    
    encodeURIComponent(event.description)
    
    
    +
    
    "&location="
    
    +
    
    encodeURIComponent(event.location);
    
    
    
    
    window.open(
    
    calendarURL,
    
    "_blank"
    
    );
    
    
    
    }


    // ==========================================
// BACKGROUND PARALLAX MOTION
// ==========================================


const bg = document.querySelector(".page-background");


window.addEventListener("scroll",()=>{


let scrollValue = window.scrollY;


bg.style.transform =

`translateY(${scrollValue * 0.12}px)`;


});