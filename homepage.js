// homepage.js (Dashboard Slideshow Logic)
let slideIndex = 1;

document.addEventListener("DOMContentLoaded", function() {
    showSlides(slideIndex);
});

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("my-slide");
    let dots = document.getElementsByClassName("dot");

    if (n > slides.length) { slideIndex = 1; }
    if (n < 1) { slideIndex = slides.length; }

    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }

    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active-dot", "");
    }

    slides[slideIndex - 1].style.display = "flex";
    dots[slideIndex - 1].className += " active-dot";

    // Logic to visually switch the Next button style (optional, but matches your design)
    let nextButton = document.querySelector('.next');
    if (slideIndex === slides.length) {
        // Keep gradient on the last slide
        nextButton.style.background = 'linear-gradient(90deg, #ff6a8f, #8e2de2)';
        nextButton.style.color = 'white';
    } else {
        // Revert to default style on other slides (White background)
        nextButton.style.background = 'white';
        nextButton.style.color = '#666';
    }
}