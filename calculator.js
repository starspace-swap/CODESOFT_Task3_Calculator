
var A = '';
var B = '';
var OP = '';
const display = document.getElementById("display")

function appendInput(num){
    display.value += num;
    B += num;
}

function appendOperation(op){
    if(display.value === "") return ;
    A = display.value;
    B = '';
    display.value += op;
    OP = op ;
}

function appendDecimalPoint(){
    if(display.value.charAt(display.value.length -1) != '.'){
        if(display.value === "") display.value += '0.';
        else display.value += '.';
    }
}

function resetInput(){
    display.value = "";
    A = 0;
    B = 0;
}

function del(){
    display.value = display.value.slice(0,-1);
}

function calculate(){
    try {
        var result;
        let a = parseFloat(A);
        let b = parseFloat(B);
        switch(OP){
            case '+': result = a+b; break;
            case '-': result = a -B; break;
            case '*': result = a*b ; break;
            case '/': result = a/B; break;

        }
        if(result == "Infinity") throw new Error("Can't Divide by 0");
        else if(result === "NaN"){throw new Error("Invalid Operation");}
        else{
            display.value = result;
        }
        
    }catch(error){
        console.error('Arithmatic exception');
        display.value = error.message;
    }
    
}