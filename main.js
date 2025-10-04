(function() {
    emailjs.init("3dY_DckMAD-xob1br"); 
})();
document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("contact-form");
    const statusText = document.getElementById("status");

    form.addEventListener("submit", function(event) {
    event.preventDefault(); 
    statusText.style.background = "#3c2810"

    emailjs.sendForm("service_bt1290q", "template_csn0n0r", this)
        .then(function() {
        statusText.style.background = "#1cc18a"
        }, function(error) {
        statusText.style.background = "#c11c1c"
        });
    });
});
