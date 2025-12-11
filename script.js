let currentIndex = 0;
const sliderWrapper = document.getElementById('sliderWrapper');
const totalSlides = sliderWrapper.children.length;

function updateSlider() {
    const offset = currentIndex * -25; 
    sliderWrapper.style.transform = `translateX(${offset}%)`;
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlider();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlider();
}