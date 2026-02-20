// HTML elements ko ID ke through select kar rahe hain
const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const formMessage = document.getElementById("formMessage");

// Jab form submit hoga toh ye function chalega
form.addEventListener("submit", function(event) {
    // Ye page ko refresh hone se rokta hai, warna submit karte hi page reload ho jayega
    event.preventDefault(); 

    // Condition check kar rahe hain: Agar name ya phone khali hai
    if (nameInput.value === "" || phoneInput.value === "") {
        formMessage.textContent = "Error: Please fill all the fields!";
        formMessage.style.color = "red";
    } 
    // Agar form proper bhara hua hai
    else {
        formMessage.textContent = "Success: Thank you " + nameInput.value + "! We will contact you soon.";
        formMessage.style.color = "green";
        
        // Form ko submit hone ke baad clear karna
        form.reset(); 
    }
});







// // --- 1. Navbar Scroll Animation ---
// const navbar = document.getElementById('navbar');

// // Jab window scroll hogi, ye check karega
// window.addEventListener('scroll', function() {
//     // Agar hum 50px se zyada niche aaye hain, toh class add kar do
//     if (window.scrollY > 50) {
//         navbar.classList.add('nav-scrolled');
//     } else {
//         navbar.classList.remove('nav-scrolled');
//     }
// });

// --- 2. Contact Form Validation ---
// const form = document.getElementById("contactForm");
// const nameInput = document.getElementById("name");
// const phoneInput = document.getElementById("phone");
// const formMessage = document.getElementById("formMessage");

// form.addEventListener("submit", function(event) {
//     event.preventDefault(); // Page reload hone se rokta hai

//     if (nameInput.value === "" || phoneInput.value === "") {
//         formMessage.textContent = "Error: Please fill all the fields!";
//         formMessage.style.color = "red";
//     } else {
//         formMessage.textContent = "Success: Thank you " + nameInput.value + "! We will contact you soon.";
//         formMessage.style.color = "green";
//         form.reset(); // Form clear kar dega
//     }
// });