const typing = document.getElementById("typing");
const startBtn = document.getElementById("startBtn");
const welcome = document.querySelector(".welcome");
const proposal = document.querySelector(".proposal");
const letter = document.querySelector(".letter");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const closeBtn = document.getElementById("closeBtn");
const music = document.getElementById("bgMusic");

const text =
"Every love story is beautiful, but ours could become my favorite... ❤️";

let index = 0;

function typeWriter(){

    if(index < text.length){

            typing.innerHTML += text.charAt(index);

                    index++;

                            setTimeout(typeWriter,60);

                                }

                                }

                                typeWriter();

                                startBtn.addEventListener("click",()=>{

                                    welcome.classList.add("hidden");

                                        proposal.classList.remove("hidden");

                                            music.play().catch(()=>{});

                                            });

                                            noBtn.addEventListener("mouseover",()=>{

                                                const x=Math.random()*(window.innerWidth-150);

                                                    const y=Math.random()*(window.innerHeight-80);

                                                        noBtn.style.position="fixed";

                                                            noBtn.style.left=x+"px";

                                                                noBtn.style.top=y+"px";

                                                                });

                                                                yesBtn.addEventListener("click",()=>{

                                                                    proposal.classList.add("hidden");

                                                                        letter.classList.remove("hidden");

                                                                            createHearts();

                                                                            });

                                                                            closeBtn.addEventListener("click",()=>{

                                                                                alert("❤️ Thank You ❤️");

                                                                                });

                                                                                function createPetal(){

                                                                                    const petal=document.createElement("div");

                                                                                        petal.className="petal";

                                                                                            petal.innerHTML="🌹";

                                                                                                petal.style.left=Math.random()*100+"vw";

                                                                                                    petal.style.animationDuration=(5+Math.random()*4)+"s";

                                                                                                        petal.style.fontSize=(18+Math.random()*15)+"px";

                                                                                                            document.getElementById("petals").appendChild(petal);

                                                                                                                setTimeout(()=>{

                                                                                                                        petal.remove();

                                                                                                                            },9000);

                                                                                                                            }

                                                                                                                            setInterval(createPetal,220);

                                                                                                                            function createHearts(){

                                                                                                                                for(let i=0;i<120;i++){

                                                                                                                                        setTimeout(()=>{

                                                                                                                                                    const heart=document.createElement("div");

                                                                                                                                                                heart.className="heart";

                                                                                                                                                                            heart.innerHTML="❤️";

                                                                                                                                                                                        heart.style.left=Math.random()*100+"vw";

                                                                                                                                                                                                    heart.style.animationDuration=(4+Math.random()*3)+"s";

                                                                                                                                                                                                                heart.style.fontSize=(18+Math.random()*25)+"px";

                                                                                                                                                                                                                            document.getElementById("hearts").appendChild(heart);

                                                                                                                                                                                                                                        setTimeout(()=>{

                                                                                                                                                                                                                                                        heart.remove();

                                                                                                                                                                                                                                                                    },7000);

                                                                                                                                                                                                                                                                            },i*70);

                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                setInterval(()=>{

                                                                                                                                                                                                                                                                                    if(!proposal.classList.contains("hidden")){

                                                                                                                                                                                                                                                                                            createHearts();

                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                },5000);