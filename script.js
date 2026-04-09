document.querySelector("button").addEventListener("click",function(){

let from=document.getElementById("from").value;
let to=document.getElementById("to").value;

let result="";

if(from==="Bangalore" && to==="Hyderabad"){
result="Ride Available: Bangalore → Hyderabad | Price ₹850 | Seats 3";
}

else if(from==="Chennai" && to==="Bangalore"){
result="Ride Available: Chennai → Bangalore | Price ₹600 | Seats 2";
}

else if(from==="Mumbai" && to==="Pune"){
result="Ride Available: Mumbai → Pune | Price ₹400 | Seats 4";
}

else{
result="No rides available for this route";
}

alert(result);

});