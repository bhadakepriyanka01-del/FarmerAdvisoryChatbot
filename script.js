
function login(){

let email=document.getElementById("email").value;
let mobile=document.getElementById("mobile").value;
let password=document.getElementById("password").value;

if(email && mobile && password){

alert("Login Successful");

document.getElementById("loginPage").style.display="none";
document.getElementById("chatPage").style.display="block";

}else{

alert("Please enter all details");

}

}



function sendMessage(){

let input=document.getElementById("userInput").value;

let chatbox=document.getElementById("chatbox");

chatbox.innerHTML+= "<p class='user'><b>You:</b> "+input+"</p>";

let reply=getBotResponse(input);

chatbox.innerHTML+= "<p class='bot'><b>Bot:</b> "+reply+"</p>";

speak(reply);

document.getElementById("userInput").value="";

}



function getBotResponse(input){

input=input.toLowerCase();

if(input.includes("pest"))
return "Use neem oil or organic pesticide.";

else if(input.includes("fertilizer"))
return "Use nitrogen fertilizer for better crop growth.";

else if(input.includes("rice"))
return "Rice requires plenty of water and warm climate.";

else if(input.includes("weather"))
return "Check local weather before irrigation.";

else
return "Please ask about crops, pests, fertilizer or irrigation.";

}



function speak(text){

let speech=new SpeechSynthesisUtterance(text);

speech.lang="en-US";

window.speechSynthesis.speak(speech);

}



// MICROPHONE VOICE INPUT

function startVoice(){

const recognition=new webkitSpeechRecognition();

recognition.lang="en-US";

recognition.start();

recognition.onresult=function(event){

let voiceText=event.results[0][0].transcript;

document.getElementById("userInput").value=voiceText;

sendMessage();

}

}