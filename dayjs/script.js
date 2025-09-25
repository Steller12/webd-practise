const dayjs = require('dayjs');
var time=document.querySelector(".time");
var timezone = document.querySelector(".timezone");
var date = document.querySelector(".date");


function clock(){
    const now=dayjs();
    time.textContent=now.format("HH:mm:ss");
    date.textContent=now.format("dddd, D MMMM, YYYY");
}

setInterval(clock, 1000);


