// Contact form functionality
const form = document.getElementById("contactForm");
const response = document.getElementById("formResponse");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  response.innerText = `Thanks for contacting me, ${name}! I’ll get back to you soon.`;
  form.reset();
});
