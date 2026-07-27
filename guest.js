// ==========================================
// GUEST + RSVP SYSTEM
// ==========================================


import { db } from "./firebase-config.js";


import {

doc,

getDoc,

updateDoc,

serverTimestamp

}

from

"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";





let currentGuest = null;





// Get guest ID from URL


const params = new URLSearchParams(
window.location.search
);


const guestID = params.get("guest");




// Elements


const guestName =
document.getElementById("guestName");


const guestRSVP =
document.getElementById("guestRSVP");


const responseMessage =
document.getElementById("responseMessage");


const responseTitle =
document.getElementById("responseTitle");


const thankText =
document.getElementById("thankText");






async function loadGuest(){


if(!guestID){

console.log("No guest ID");

return;

}



try{


const guestRef =
doc(db,"Guests",guestID);



const snapshot =
await getDoc(guestRef);





if(!snapshot.exists()){


guestRSVP.innerHTML =
"Invitation not found";


return;


}





currentGuest = {


id:guestID,


...snapshot.data()


};





// Display name


guestName.innerHTML =
currentGuest.name;





// Check previous RSVP


showRSVPStatus();




}

catch(error){


console.error(error);


}

}






function showRSVPStatus(){



if(

currentGuest.rsvp &&

currentGuest.rsvp !== "PENDING"

){


showPreviousResponse();


}

else{


showButtons();


}



}







function showButtons(){


guestRSVP.style.display="block";


responseMessage.style.display="none";


}








function showPreviousResponse(){


guestRSVP.style.display="none";


responseMessage.style.display="block";





if(currentGuest.rsvp==="YES"){


responseTitle.innerHTML =
"You're Joining Us! ❤️";



thankText.innerHTML = `

Dear <b>${currentGuest.name}</b>,

<br><br>

Thank you for confirming your attendance.

<br>

We are delighted to celebrate our special day with you.

`;



}



else{


responseTitle.innerHTML =
"Thank You ❤️";



thankText.innerHTML = `

Dear <b>${currentGuest.name}</b>,

<br><br>

Thank you for letting us know.

<br>

We will miss celebrating with you.

`;

}



}









async function submitRSVP(answer){


if(!currentGuest){

return;

}





try{


const guestRef =
doc(db,"Guests",currentGuest.id);




await updateDoc(

guestRef,

{

rsvp:answer,

respondedAt:serverTimestamp()

}

);




// Update local data


currentGuest.rsvp = answer;




showPreviousResponse();



}

catch(error){


console.error(error);


alert("Unable to save response");

}


}








// Buttons


document
.getElementById("yesBtn")
.onclick = ()=>{

submitRSVP("YES");

};



document
.getElementById("noBtn")
.onclick = ()=>{

submitRSVP("NO");

};





document
.getElementById("changeBtn")
.onclick = ()=>{


showButtons();


};



// Exit Invitation


document
.getElementById("exitBtn")
.onclick = function(){


window.close();



// If browser blocks closing


setTimeout(()=>{


alert(
"Thank you for visiting Janith ❤️ Senuri's wedding invitation.\n\nYou may close this tab now."
);


},500);



};





loadGuest();