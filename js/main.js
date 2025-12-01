//EmailJs initialization
function sendMail(){
    let params = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        type: document.getElementById("type").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value,
    };
    emailjs.send("service_1sevenu","template_5qru7z6",params).then(alert("Success! Your message has been sent. We will contact you shortly."));


}
