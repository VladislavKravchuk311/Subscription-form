const form = document.getElementById("subscribeForm");
const emailInput = document.getElementById("emailInput");
const errorMessage = document.getElementById("errorMessage");

const dialog = document.getElementById("successDialog");
const userEmail = document.getElementById("userEmail");
const closeDialog = document.getElementById("closeDialog");

const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = emailInput.value.trim();

    if (!emailRegex.test(email)) {
        errorMessage.textContent = "Введіть коректний email";
        return;
    }

    // якщо все добре
    errorMessage.textContent = "";
    document.getElementById("formContainer").style.display = "none";

    userEmail.textContent = email;
    dialog.showModal();
});

closeDialog.addEventListener("click", () => {
    dialog.close();
});
