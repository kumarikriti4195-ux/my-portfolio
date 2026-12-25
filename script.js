 emailjs.init({publicKey:"k7ZH_YlxUKwjXFAsD"});
 //contact form submit handling
 const contactForm = document.getElementById("contactForm");
if(contactForm){
    contactForm.addEventListener("submit",function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
         const email = document.getElementById("email").value.trim();
          const message = document.getElementById("message").value.trim();

          if(name === "" || email === "" || message === ""){
            alert("Hold on! Your message is incomplete.");
            return;
          }
          emailjs.send("service_isfqszz","template_aa3ip3g", {
            name:name,
            email:email,
            message:message
          })
          .then(function(){
            alert(`Thanks, ${name}! Your message has been sent.`);
          contactForm.reset();
         })
         .catch(function(error){
          console.log("EmailJS error:",error);
          alert("EmailJS Error:" + (error.text || error.message || String(error)));
         });
          
    });
  }
