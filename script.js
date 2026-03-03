const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const heading = document.getElementById('mainHeading');
const img = document.getElementById('mainImage');

function moveButton() {
    noBtn.style.position = 'fixed';
    const containerWidth = window.innerWidth;
    const containerHeight = window.innerHeight;
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;
    const randomX = Math.random() * (containerWidth - btnWidth - 20); 
    const randomY = Math.random() * (containerHeight - btnHeight - 20);
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', function(e) {
    e.preventDefault(); 
    moveButton();
});

yesBtn.addEventListener('click', () => {

    heading.innerHTML = "Yêu cậu nhiều lắm! Nhắn tin cho tớ ngay nhé! 😘";
    img.src = "https://media.giphy.com/media/T86i6yDyOYz7J6v9cz/giphy.gif";
    
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';

    setTimeout(() => {
        window.location.href = "https://www.facebook.com/tuananh.ngle.75/"; 
    }, 2000); 
});