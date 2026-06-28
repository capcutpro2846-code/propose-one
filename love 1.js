/* ===== Confetti ===== */

function confettiExplosion(){

    const colors=[
            "#ff005d",
                    "#00e5ff",
                            "#ffd700",
                                    "#7CFC00",
                                            "#ffffff"
                                                ];

                                                    for(let i=0;i<180;i++){

                                                            const c=document.createElement("div");

                                                                    c.className="confetti";

                                                                            c.style.left=Math.random()*100+"vw";

                                                                                    c.style.background=
                                                                                            colors[Math.floor(Math.random()*colors.length)];

                                                                                                    c.style.animationDuration=
                                                                                                            (3+Math.random()*2)+"s";

                                                                                                                    c.style.transform=
                                                                                                                            "rotate("+Math.random()*360+"deg)";

                                                                                                                                    document.body.appendChild(c);

                                                                                                                                            setTimeout(()=>{

                                                                                                                                                        c.remove();

                                                                                                                                                                },5000);

                                                                                                                                                                    }

                                                                                                                                                                    }

                                                                                                                                                                    /* ===== Floating Glow ===== */

                                                                                                                                                                    function glowEffect(){

                                                                                                                                                                        const glow=document.createElement("div");

                                                                                                                                                                            glow.className="glow";

                                                                                                                                                                                glow.style.left=Math.random()*100+"vw";

                                                                                                                                                                                    glow.style.bottom="0";

                                                                                                                                                                                        glow.style.animationDuration=
                                                                                                                                                                                            (4+Math.random()*4)+"s";

                                                                                                                                                                                                document.body.appendChild(glow);

                                                                                                                                                                                                    setTimeout(()=>{

                                                                                                                                                                                                            glow.remove();

                                                                                                                                                                                                                },7000);

                                                                                                                                                                                                                }

                                                                                                                                                                                                                setInterval(glowEffect,300);

                                                                                                                                                                                                                /* ===== Yes Button ===== */

                                                                                                                                                                                                                yesBtn.addEventListener("click",()=>{

                                                                                                                                                                                                                    confettiExplosion();

                                                                                                                                                                                                                        createHearts();

                                                                                                                                                                                                                        });

                                                                                                                                                                                                                        /* ===== Music Button ===== */

                                                                                                                                                                                                                        const musicBtn=document.createElement("div");

                                                                                                                                                                                                                        musicBtn.className="musicBtn";

                                                                                                                                                                                                                        musicBtn.innerHTML="🎵";

                                                                                                                                                                                                                        document.body.appendChild(musicBtn);

                                                                                                                                                                                                                        let playing=true;

                                                                                                                                                                                                                        musicBtn.onclick=function(){

                                                                                                                                                                                                                            if(playing){

                                                                                                                                                                                                                                    music.pause();

                                                                                                                                                                                                                                            musicBtn.innerHTML="🔇";

                                                                                                                                                                                                                                                }else{

                                                                                                                                                                                                                                                        music.play();

                                                                                                                                                                                                                                                                musicBtn.innerHTML="🎵";

                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                        playing=!playing;

                                                                                                                                                                                                                                                                        };

                                                                                                                                                                                                                                                                        /* ===== Double Click Hearts ===== */

                                                                                                                                                                                                                                                                        document.body.addEventListener("dblclick",function(e){

                                                                                                                                                                                                                                                                            const heart=document.createElement("div");

                                                                                                                                                                                                                                                                                heart.innerHTML="❤️";

                                                                                                                                                                                                                                                                                    heart.style.position="fixed";
                                                                                                                                                                                                                                                                                        heart.style.left=e.clientX+"px";
                                                                                                                                                                                                                                                                                            heart.style.top=e.clientY+"px";
                                                                                                                                                                                                                                                                                                heart.style.fontSize="40px";
                                                                                                                                                                                                                                                                                                    heart.style.transition="1.5s";
                                                                                                                                                                                                                                                                                                        heart.style.pointerEvents="none";

                                                                                                                                                                                                                                                                                                            document.body.appendChild(heart);

                                                                                                                                                                                                                                                                                                                setTimeout(()=>{

                                                                                                                                                                                                                                                                                                                        heart.style.transform="translateY(-120px) scale(2)";
                                                                                                                                                                                                                                                                                                                                heart.style.opacity="0";

                                                                                                                                                                                                                                                                                                                                    },50);

                                                                                                                                                                                                                                                                                                                                        setTimeout(()=>{

                                                                                                                                                                                                                                                                                                                                                heart.remove();

                                                                                                                                                                                                                                                                                                                                                    },1600);

                                                                                                                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                                                                                                                    /* ===== Photo Slider ===== */

                                                                                                                                                                                                                                                                                                                                                    const photos=[

                                                                                                                                                                                                                                                                                                                                                    "images/photo1.jpg",

                                                                                                                                                                                                                                                                                                                                                    "images/photo2.jpg",

                                                                                                                                                                                                                                                                                                                                                    "images/photo3.jpg"

                                                                                                                                                                                                                                                                                                                                                    ];

                                                                                                                                                                                                                                                                                                                                                    let current=0;

                                                                                                                                                                                                                                                                                                                                                    const slide=document.getElementById("slide");

                                                                                                                                                                                                                                                                                                                                                    setInterval(()=>{

                                                                                                                                                                                                                                                                                                                                                    if(slide){

                                                                                                                                                                                                                                                                                                                                                    current++;

                                                                                                                                                                                                                                                                                                                                                    if(current>=photos.length){

                                                                                                                                                                                                                                                                                                                                                    current=0;

                                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                                    slide.src=photos[current];

                                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                                    },3000);



                                                                                                                                                                                                                                                                                                                                                    /* ===== Love Timer ===== */

                                                                                                                                                                                                                                                                                                                                                    const startDate=new Date("2025-01-01");

                                                                                                                                                                                                                                                                                                                                                    function updateLoveTimer(){

                                                                                                                                                                                                                                                                                                                                                    const now=new Date();

                                                                                                                                                                                                                                                                                                                                                    const diff=now-startDate;

                                                                                                                                                                                                                                                                                                                                                    const days=Math.floor(diff/(1000*60*60*24));

                                                                                                                                                                                                                                                                                                                                                    const hours=Math.floor(diff/(1000*60*60))%24;

                                                                                                                                                                                                                                                                                                                                                    const minutes=Math.floor(diff/(1000*60))%60;

                                                                                                                                                                                                                                                                                                                                                    const seconds=Math.floor(diff/1000)%60;

                                                                                                                                                                                                                                                                                                                                                    const timer=document.getElementById("loveTimer");

                                                                                                                                                                                                                                                                                                                                                    if(timer){

                                                                                                                                                                                                                                                                                                                                                    timer.innerHTML=

                                                                                                                                                                                                                                                                                                                                                    "❤️ Together for "+days+

                                                                                                                                                                                                                                                                                                                                                    " Days "+hours+

                                                                                                                                                                                                                                                                                                                                                    " Hours "+minutes+

                                                                                                                                                                                                                                                                                                                                                    " Minutes "+seconds+

                                                                                                                                                                                                                                                                                                                                                    " Seconds";

                                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                                    setInterval(updateLoveTimer,1000);



                                                                                                                                                                                                                                                                                                                                                    /* ===== Show Gallery After Letter ===== */

                                                                                                                                                                                                                                                                                                                                                    closeBtn.addEventListener("click",()=>{

                                                                                                                                                                                                                                                                                                                                                    letter.classList.add("hidden");

                                                                                                                                                                                                                                                                                                                                                    document.querySelector(".gallery").classList.remove("hidden");

                                                                                                                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                                                                                                                    const envelopeBox=document.querySelector(".envelopeBox");
                                                                                                                                                                                                                                                                                                                                                    const envelope=document.getElementById("envelope");

                                                                                                                                                                                                                                                                                                                                                    // Yes চাপলে Letter-এর বদলে Envelope দেখাও

                                                                                                                                                                                                                                                                                                                                                    yesBtn.addEventListener("click",()=>{

                                                                                                                                                                                                                                                                                                                                                    proposal.classList.add("hidden");

                                                                                                                                                                                                                                                                                                                                                    envelopeBox.classList.remove("hidden");

                                                                                                                                                                                                                                                                                                                                                    });

                                                                                                                                                                                                                                                                                                                                                    // Envelope খুললে Love Letter

                                                                                                                                                                                                                                                                                                                                                    envelope.onclick=function(){

                                                                                                                                                                                                                                                                                                                                                    envelope.classList.add("open");

                                                                                                                                                                                                                                                                                                                                                    setTimeout(()=>{

                                                                                                                                                                                                                                                                                                                                                    envelopeBox.classList.add("hidden");

                                                                                                                                                                                                                                                                                                                                                    letter.classList.remove("hidden");

                                                                                                                                                                                                                                                                                                                                                    },1200);

                                                                                                                                                                                                                                                                                                                                                    };