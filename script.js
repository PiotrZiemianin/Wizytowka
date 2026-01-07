const contact = document.getElementById('contact');
const komunikat = document.getElementById('komunikat');

contact.addEventListener('submit', function(e) {
    e.preventDefault();              
    komunikat.innerText = "Wiadomość wysłana!"; 
    contact.reset(); 
});