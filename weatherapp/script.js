//http://api.weatherapi.com/v1/current.json?key=33720eac9b9d475098380145250209&q=London&aqi=yes

const button=document.getElementById("search-button");
const cityname=document.getElementById("City-Name");
const citytime=document.getElementById("City-Time");
const citytemp=document.getElementById("City-Temp");


async function getData(latitude,longitude){
    const promise= await fetch(
        `http://api.weatherapi.com/v1/current.json?key=33720eac9b9d475098380145250209&q=${latitude},${longitude}&aqi=yes`
    );
    return await promise.json();
}

async function gotLocation(position){
    const result=await getData(
        position.coords.latitude,
        position.coords.longitude       
    );

    cityname.innerText=`${result.location.name}, ${result.location.region} - ${result.location.country}`
    citytime.innerText=`${result.location.localtime}`
    citytemp.innerText=`${result.current.feelslike_c} degrees celcius`

    console.log(result);
}

function failedLocation(){
    console.log("There was some issue");
}

button.addEventListener('click',async ()=>{
    navigator.geolocation.getCurrentPosition(gotLocation,failedLocation);
    
})