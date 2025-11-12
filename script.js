function p1(value) {
  var disp = document.getElementById("head");
  if (disp.value === "0") {
    disp.value = value; // replace 0 with the first input
  } else {
    disp.value += value; // append more numbers/symbols
  }
}
function clearDisplay(){
    document.getElementById("head").value='0'
}
function calculate() {
  var disp = document.getElementById("head");
  try {
    // Use math.js to safely evaluate the expression
    disp.value = math.evaluate(disp.value);
  } catch (error) {
    disp.value = "Error";
  }
}
