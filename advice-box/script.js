// 1. Grab references to the button and the paragraph from index.html
const button = document.getElementById("advice-btn");
const adviceText = document.getElementById("advice");

// 2. When the button is clicked, run this function
button.addEventListener("click", function () {

  // 3. Send a request to the API
  fetch("https://api.adviceslip.com/advice")

    // 4. Once the response arrives, convert it from raw JSON text into a JS object
    .then(function (response) {
      return response.json();
    })

    // 5. Now we have the actual data — pull out the advice text and show it
    .then(function (data) {
      adviceText.textContent = data.slip.advice;
    });

});

// 6. Dark mode: clicking the toggle adds or removes the "dark" class on <body>
const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});
