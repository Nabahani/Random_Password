const btnEl = document.querySelector(".btn");
const inputEl = document.getElementById("input");
const copyEl = document.querySelector(".fa-copy");
const alertContainerEl = document.querySelector(".alert-container");


function generatePassword() {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+{}:;.,/><?|[]ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    let password = "";
    for (let i = 0; i < 14; i++) {
        const randomNum = Math.floor(Math.random() * chars.length);
        password += chars.substring(randomNum, randomNum
            + 1);
    }
    inputEl.value = password;
    alertContainerEl.innerText = `${password} Copied!`;
}

function copyPassword() {
    if (inputEl.value) {
        inputEl.select();
        inputEl.setSelectionRange(0, 999);
        navigator.clipboard.writeText(inputEl.value);

        alertContainerEl.classList.remove("active");

        timer = setTimeout(() => {
            alertContainerEl.classList.add("active");
        }, 1500);
    }
}

btnEl.addEventListener("click", () => {
    generatePassword();
})

copyEl.addEventListener("click", () => {
    copyPassword();
})