// Welcome message
console.log("Welcome to AI Learn!");

// Button click interaction
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        alert("Thank you for visiting AI Learn! 🚀");
    });
});