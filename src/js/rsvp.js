document.addEventListener('DOMContentLoaded', function() {
    const rsvpForm = document.getElementById('rsvp-form');
    const responseMessage = document.getElementById('response-message');

    rsvpForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const formData = new FormData(rsvpForm);
        const rsvpData = {
            name: formData.get('name'),
            email: formData.get('email'),
            attending: formData.get('attending'),
            message: formData.get('message')
        };

        // Simulate sending RSVP data to a server
        console.log('RSVP submitted:', rsvpData);
        responseMessage.textContent = 'Thank you for your response! We look forward to seeing you at the wedding.';
        rsvpForm.reset();
    });
});