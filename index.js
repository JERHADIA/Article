const button = document.getElementById("share-button");

if (button) {
    button.addEventListener("click", function () {
        this.classList.toggle("active");
    });
}
