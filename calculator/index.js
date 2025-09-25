function calculate(operator){
    let num1=document.getElementById("num1");
    let num2=document.getElementById("num2");

    num1 = parseFloat(num1.value);
    num2 = parseFloat(num2.value);

    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("result").textContent = "Invalid Input";
        return;
    }
    let result=0
    if(operator=="+"){
        result=num1+num2
    }else if(operator=="-"){
        result=num1-num2
    }else if (operator=="*"){
        result=num1*num2
    }else if(operator=="/"){
        result=num1/num2
    }else if(operator=="%"){
        result=num1%num2
    }else if(operator=="**"){
        result=Math.pow(num1,num2)
    }
    document.getElementById("result").textContent=result;
}