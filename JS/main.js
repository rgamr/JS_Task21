
// Function to convert dollars to Egyptian pounds in Form Submit

function convertValue() {
  var inputValue = document.getElementById("dollar").value;
  var result = document.getElementById("result");

  if (inputValue == "") {
    result.innerHTML = "Please enter a value";
    return false;
  } else if (isNaN(inputValue)) {
    result.innerHTML = "Please enter a number not text";
    return false;
  } else if (inputValue < 0) {
    result.innerHTML = "Please enter a positive number";
    return false;
  } else if (inputValue == 0) {
    result.innerHTML = "Please enter a number greater than zero";
    return false;
  } else {
    result.innerHTML = inputValue * 50 + "L.E";
    return false;
  }
}