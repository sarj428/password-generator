const password1 = document.getElementById("password1");
const password2 = document.getElementById("password2");
const generateBtn = document.getElementById("generate-btn");

const characters =
"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";

function generatePassword(length = 15) {
    let password = "";

    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }

    return password;
}

generateBtn.addEventListener("click", () => {
    password1.textContent = generatePassword();
    password2.textContent = generatePassword();
});