/*=========================================
 AI Studio
 script.js
=========================================*/

"use strict";

/*=========================================
 Dark / Light Mode
=========================================*/

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){

        themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

    }else{

        themeBtn.innerHTML='<i class="fa-solid fa-moon"></i>';

    }

});

/*=========================================
 Text To Image
=========================================*/

function generateImage(){

    const prompt=document.getElementById("imagePrompt").value.trim();

    const style=document.getElementById("imageStyle").value;

    const result=document.getElementById("imageResult");

    if(prompt===""){

        alert("Please enter image description.");

        return;

    }

    result.innerHTML="<p class='loading'>Generating image...</p>";

    /*
    =========================================
    ضع هنا كود API الخاص بتوليد الصور
    مثل:
    OpenAI Images API
    Stability AI
    Google Imagen
    =========================================
    */

    setTimeout(()=>{

        result.innerHTML=`
        <div style="text-align:center;">
            <i class="fa-solid fa-image" style="font-size:70px;color:#60a5fa;"></i>
            <p style="margin-top:15px;">
            Image generation API goes here
            </p>
            <small>
            Prompt:
            ${prompt}
            <br>
            Style:
            ${style}
            </small>
        </div>`;

    },1800);

}

/*=========================================
 Text To Speech
=========================================*/

function generateSpeech(){

    const text=document.getElementById("speechText").value;

    const language=document.getElementById("language").value;

    const emotion=document.getElementById("emotion").value;

    if(text===""){

        alert("Please enter text.");

        return;

    }

    if("speechSynthesis" in window){

        speechSynthesis.cancel();

        const speech=new SpeechSynthesisUtterance(text);

        speech.lang=language;

        speech.rate=1;

        speech.pitch=1;

        switch(emotion){

            case "Happy":

                speech.rate=1.2;
                speech.pitch=1.4;
                break;

            case "Sad":

                speech.rate=.75;
                speech.pitch=.8;
                break;

            case "Excited":

                speech.rate=1.35;
                speech.pitch=1.5;
                break;

            case "Calm":

                speech.rate=.85;
                speech.pitch=1;
                break;

            case "Angry":

                speech.rate=1.15;
                speech.pitch=.7;
                break;

            default:

                break;

        }

        speechSynthesis.speak(speech);

    }else{

        alert("Speech API not supported.");

    }

}

/*=========================================
 Text To Video
=========================================*/

function generateVideo(){

    const prompt=document.getElementById("videoPrompt").value;

    const duration=document.getElementById("videoDuration").value;

    const result=document.getElementById("videoResult");

    if(prompt===""){

        alert("Please enter video prompt.");

        return;

    }

    result.innerHTML="<p class='loading'>Generating video...</p>";

    /*
    ====================================
    ضع هنا API الخاص بالفيديو
    Runway
    Pika
    Luma
    وغيرها
    ====================================
    */

    setTimeout(()=>{

        result.innerHTML=`
        <div style="text-align:center;">
        <i class="fa-solid fa-film"
        style="font-size:70px;color:#7c3aed;"></i>

        <p style="margin-top:15px;">

        Video API goes here

        </p>

        <small>

        Duration : ${duration}

        </small>

        </div>`;

    },1800);

}

/*=========================================
 Animate Image
=========================================*/

const upload=document.getElementById("imageUpload");

upload.addEventListener("change",previewImage);

function previewImage(){

    const file=upload.files[0];

    const result=document.getElementById("animationResult");

    if(!file) return;

    const reader=new FileReader();

    reader.onload=function(e){

        result.innerHTML=`
        <img src="${e.target.result}"
        style="
        width:100%;
        border-radius:12px;
        margin-bottom:15px;
        ">`;

    }

    reader.readAsDataURL(file);

}

function animateImage(){

    const prompt=document.getElementById("animationPrompt").value;

    if(prompt===""){

        alert("Please describe movement.");

        return;

    }

    /*
    ==================================
    ضع هنا API لتحريك الصور
    Runway
    Luma
    وغيرها
    ==================================
    */

    alert("Animation request prepared successfully.");

}

/*=========================================
 Ready
=========================================*/

console.log("AI Studio Ready");