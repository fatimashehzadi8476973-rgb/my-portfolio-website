document.addEventListener("DOMContentLoaded", () => {
 
  // 1. SCROLL REVEAL ANIMATION
  const revealElements = document.querySelectorAll("section, .reveal");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach((el) => {
    el.classList.add("reveal");
    revealObserver.observe(el);
  });


  // 2. UNIVERSAL CONTACT FORM VALIDATION
  // Yeh page ke pehle <form> ko khud hi pakar lega (chahe ID ho ya na ho)
  const contactForm = document.querySelector("form");

  if (contactForm) {
    // Agar <p id="formMessage"> HTML mein nahi hai, to JS khud bana degi
    let formMessage = document.getElementById("formMessage");
    if (!formMessage) {
      formMessage = document.createElement("p");
      formMessage.id = "formMessage";
      formMessage.style.marginTop = "12px";
      formMessage.style.fontWeight = "bold";
      contactForm.appendChild(formMessage);
    }

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault(); // Page reload hone se rokega

      // Form ke andar mojood sab inputs ko dhoondhein
      const textInput = contactForm.querySelector('input[type="text"]');
      const emailInput = contactForm.querySelector('input[type="email"]');
      const phoneInput = contactForm.querySelector('input[type="tel"], input[type="number"]');

      const name = textInput ? textInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const phone = phoneInput ? phoneInput.value.trim() : "";

      // Validation Checks
      if (name === "" || email === "" || phone === "") {
        formMessage.style.color = "red";
        formMessage.textContent = "Please fill in your Name, Email, and Phone Number!";
        return;
      }

      if (!email.includes("@") || !email.includes(".")) {
        formMessage.style.color = "red";
        formMessage.textContent = "Please enter a valid Email address!";
        return;
      }

      const digitsOnly = phone.replace(/\D/g, "");
      if (digitsOnly.length < 10 || digitsOnly.length > 15) {
        formMessage.style.color = "red";
        formMessage.textContent = "Please enter a valid Phone Number!";
        return;
      }

      // Success Message
      formMessage.style.color = "green";
      formMessage.textContent = `Thank you, ${name}! Your message has been sent successfully.`;

      contactForm.reset();

      setTimeout(() => {
        formMessage.textContent = "";
      }, 5000);
    });
  }
});