const words=[
    "frontend Developer",
    "Web Developer",
    "React Developer",
    "Freelancer"
];
let wordIndex =0;
let charIndex =0;
let currentWord ="";
let currentChar ="";
function type(){
    if(wordIndex < words.length){
        currentWord =words[wordIndex];
        currentChar =currentWord.slice(0, ++charIndex);
        document.getElementById("typing").textContent= currentChar;
        if(currentChar.length === currentWord.length){
            wordIndex++;
            charIndex=0;
            if(wordIndex===words.length){
                wordIndex=0;
            }
        }
    }
    setTimeout(type,150);
}
type();


