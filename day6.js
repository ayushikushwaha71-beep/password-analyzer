function checkPassword(){

let pass=document.getElementById("password").value;
let bar=document.getElementById("bar");
let text=document.getElementById("strength-text");

let strength=0;

/* Length */
if(pass.length>=8){
document.getElementById("length").className="valid";
strength++;
}else{
document.getElementById("length").className="invalid";
}

/* Number */
if(/[0-9]/.test(pass)){
document.getElementById("number").className="valid";
strength++;
}else{
document.getElementById("number").className="invalid";
}

/* Uppercase */
if(/[A-Z]/.test(pass)){
document.getElementById("upper").className="valid";
strength++;
}else{
document.getElementById("upper").className="invalid";
}

/* Symbol */
if(/[!@#$%^&*]/.test(pass)){
document.getElementById("symbol").className="valid";
strength++;
}else{
document.getElementById("symbol").className="invalid";
}

/* Strength Level */
if(strength==1){
bar.style.width="25%";
bar.style.background="red";
text.innerText="Weak Password";
}

else if(strength==2 || strength==3){
bar.style.width="60%";
bar.style.background="orange";
text.innerText="Medium Password";
}

else if(strength==4){
bar.style.width="100%";
bar.style.background="limegreen";
text.innerText="Strong Password";
}

else{
bar.style.width="0%";
text.innerText="";
}

}