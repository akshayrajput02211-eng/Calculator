

var currentNum = "0";   
var firstNum   = null;  
var operator   = null;  
var waitNext   = false; 




function updateScreen() {
  document.getElementById("display").textContent = currentNum;
 
}

function updateExpr(text) {
  document.getElementById("expr").textContent = text;
  
}




function inputNum(n) {
  if (waitNext) {
    
    currentNum = n;
    waitNext = false;
  } else {
    if (currentNum === "0") {
      
      currentNum = n;
    } else {
      
      currentNum = currentNum + n;
    }
  }
  updateScreen();
}




function inputDot() {
  if (waitNext) {
    currentNum = "0.";  
    waitNext = false;
    updateScreen();
    return;
  }


  if (currentNum.indexOf(".") === -1) {
    currentNum = currentNum + ".";
    updateScreen();
  }
}




function inputOp(op) {
  
  if (operator !== null && !waitNext) {
    calculate();
  }

  firstNum = parseFloat(currentNum);
  

  operator = op;   
  waitNext = true; 

  var opSymbol = op === "*" ? "×" : op === "/" ? "÷" : op;
  updateExpr(firstNum + " " + opSymbol);
  
}




function calculate() {
  if (operator === null || waitNext) return;
  

  var second = parseFloat(currentNum); 
  var result;


  if (operator === "+") { result = firstNum + second; }
  if (operator === "-") { result = firstNum - second; }
  if (operator === "*") { result = firstNum * second; }
  if (operator === "/") {
    if (second === 0) {
      
      currentNum = "Error";
      operator = null;
      firstNum = null;
      updateScreen();
      updateExpr("");
      return;
    }
    result = firstNum / second;
  }
  if (operator === "%") { result = firstNum % second; }


  var opSymbol = operator === "*" ? "×" : operator === "/" ? "÷" : operator;
  updateExpr(firstNum + " " + opSymbol + " " + second + " =");

  
  result = parseFloat(result.toFixed(10));

  currentNum = String(result); 
  operator   = null;
  firstNum   = null;
  waitNext   = true; 
  updateScreen();
}



function clearAll() {
  currentNum = "0";
  firstNum   = null;
  operator   = null;
  waitNext   = false;
  updateScreen();
  updateExpr("");
}



document.addEventListener("keydown", function(e) {
  
  if (e.key >= "0" && e.key <= "9") inputNum(e.key);
  if (e.key === ".")  inputDot();
  if (e.key === "+")  inputOp("+");
  if (e.key === "-")  inputOp("-");
  if (e.key === "*")  inputOp("*");
  if (e.key === "/")  { e.preventDefault(); inputOp("/"); }
  
  if (e.key === "Enter" || e.key === "=") calculate();
  if (e.key === "Escape") clearAll();
});