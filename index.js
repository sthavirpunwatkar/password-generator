const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let box1 = document.querySelector(".box1");
let box2 = document.querySelector(".box2");

function generatepass(){
     const length = 15
     let password=[]
     for(let i = 0; i<length;i++){
        const randomindex = Math.floor(Math.random()*characters.length)
        password += characters[randomindex];
     }
     
     return password; 
    
}
function generatePassword(){
    box1.textContent = generatepass()
    box2.textContent = generatepass()
}


function copied(element){
        let currpass = element.textContent;
        navigator.clipboard.writeText(currpass).then(() => {
        const oldText = element.textContent;
        element.innerText = "Copied!";
        setTimeout(() => {
            element.innerText = oldText; // restore original
        }, 1200);
    });
}
