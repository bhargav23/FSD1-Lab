// External JavaScript file: script.js
// Linked in the HTML page with <script src="script.js"></script>

document.getElementById("external-msg").innerHTML =
  "This line was written by the EXTERNAL file script.js.";

// A function defined here can be called from the HTML page
function greet() {
  document.getElementById("greeting").innerHTML =
    "Hello! The greet() function lives in script.js.";
}
