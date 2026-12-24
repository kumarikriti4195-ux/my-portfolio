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
          alert(`Thanks, ${name}! Your message has been sent.`);
          contactForm.reset();
    });
  }