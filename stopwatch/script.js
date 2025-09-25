const button=document.getElementById("start");
const input=document.getElementById("input");
const timer=document.getElementById("timer");

let interval;
button.addEventListener("click",()=>{
    let timeremaining=parseInt(input.value);
    clearInterval(interval);
    interval=setInterval(()=>{
        if(timeremaining<=0){
            clearInterval(interval);
            timer.innerText="Time is up";
            alert("Your time is up");
        }else{
            timer.innerText=timeremaining;
            timeremaining--;
        }
    },1000);
})
