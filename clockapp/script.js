const button=document.getElementById("stop-btn");


function showTime(){
    const time=new Date();
    const currentTime=`${time.getHours()}:${time.getMinutes()}:${time.getSeconds()}`;
    document.getElementById("time").innerText=currentTime;
}

let interval=setInterval(showTime,500);


button.addEventListener("click",()=>{
    clearInterval(interval);
})





//settimeout only does some function single time while setinterval does it again after the inteval constinously 