function startCountdown(endDate) {
    const countdownElement = document.getElementById('countdown');
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = endDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        countdownElement.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;

        if (distance < 0) {
            clearInterval(interval);
            countdownElement.innerHTML = "Wedding Day!";
        }
    }

    const interval = setInterval(updateCountdown, 1000);
}

document.addEventListener('DOMContentLoaded', () => {
    const weddingDate = new Date('YYYY-MM-DDTHH:MM:SS'); // Replace with actual wedding date
    startCountdown(weddingDate);
});