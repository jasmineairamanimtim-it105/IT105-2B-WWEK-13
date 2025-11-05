"use strict";
document.addEventListener("DOMContentLoaded", function() {
  const button = document.getElementById("btn");
  const resultParagraph = document.getElementById("result");

  button.addEventListener("click", function() {
    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const course = document.getElementById("course").value;

    let output = " Hello " + name + ",";

    if (age.trim() !== "" && parseInt(age) > 0) {
      output += " you are " + age + " years old ";
    }

    if (course.trim() !== "") {
      output += "from " + course + "!";
    }
    
    resultParagraph.classList.add('submission-result');
    resultParagraph.innerHTML = output; 
  });
});
