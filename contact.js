document.addEventListener('DOMContentLoaded', function() {
    contact();
});

function contact() {
    const form = document.getElementById('contact-form');

    form.addEventListener('submit', function() {

        const formData = new FormData(form);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');

        alert('Merci pour votre message ! Je vous répondrai dans les plus brefs délais.');

        form.reset();
    });
}