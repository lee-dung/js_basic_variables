function calculate(operator){
    let a = parseInt (document.getElementById("number1").value);
    let b = parseInt(document.getElementById("number2").value);

    let result;

    if(operator === "+"){
        result = a + b;
    }else if(operator === "-"){
        result = a - b;
    }else if(operator === "*"){
        result = a * b;
    }else if(operator === "/"){
        result = a / b;
    }
    document.getElementById("result").innerHTML = "Result: " + result;
}

