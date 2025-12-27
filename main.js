let input = document.querySelector("input");
let button = document.querySelector("button");
let errorEmail = document.querySelector(".error-email");


button.onclick = function () {
    let email = /\w+@\w+.\w{2,}/g.test(input.value);

    if (email === true) {
        input.style.cssText = "border-color: hsl(223, 100%, 88%);"
        errorEmail.style.cssText = "opacity: 0;"
    } else {
        errorEmail.style.cssText = "opacity: 1;"
        input.style.cssText = "border-color: hsl(354, 100%, 66%);";
    }
}