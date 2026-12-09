
// japan Image Slideshow

const galleryImages = document.querySelectorAll(".about-gallery img");

if (galleryImages.length > 0) {
    let currentImage = 0;

    setInterval(() => {
        galleryImages[currentImage].classList.remove("active");

        currentImage = (currentImage + 1) % galleryImages.length;

        galleryImages[currentImage].classList.add("active");

    }, 3000);
}


// Destination Cards Animation

const destinationCards = document.querySelectorAll(".destination-card");
const destinationSection = document.querySelector("#destinations");

if (destinationSection) {
    const destinationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                destinationCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add("show");
                    }, index * 400);
                });
            } else {
                destinationCards.forEach(card => {
                    card.classList.remove("show");
                });
            }
        });
    }, {
        threshold: 0.1
    });

    destinationObserver.observe(destinationSection);
}


// japan Places Cards Animation

const placeCards = document.querySelectorAll(".place-card");
const placesSection = document.querySelector("#places");

if (placesSection) {
    const placesObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                placeCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add("show");
                    }, index * 400);
                });
            } else {
                placeCards.forEach(card => {
                    card.classList.remove("show");
                });
            }
        });
    }, {
        threshold: 0.1
    });

    placesObserver.observe(placesSection);
}


// japan Food and Culture Cards Animation

const foodCards = document.querySelectorAll(".food-card");
const foodSection = document.querySelector("#food-culture");

if (foodSection) {
    const foodObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                foodCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add("show");
                    }, index * 400);
                });
            } else {
                foodCards.forEach(card => {
                    card.classList.remove("show");
                });
            }
        });
    }, {
        threshold: 0.1
    });

    foodObserver.observe(foodSection);
}




// Istanbul Image Slideshow

const istanbulImages = document.querySelectorAll(".istanbul-gallery img");

if (istanbulImages.length > 0) {
    let currentImage = 0;

    setInterval(() => {
        istanbulImages[currentImage].classList.remove("active");

        currentImage = (currentImage + 1) % istanbulImages.length;

        istanbulImages[currentImage].classList.add("active");

    }, 3000);
}

// Lucerne Image Slideshow

const lucerneImages = document.querySelectorAll(".lucerne-gallery img");

if (lucerneImages.length > 0) {
    let currentImage = 0;

    setInterval(() => {
        lucerneImages[currentImage].classList.remove("active");

        currentImage = (currentImage + 1) % lucerneImages.length;

        lucerneImages[currentImage].classList.add("active");

    }, 3000);
}


// Dubai Image Slideshow

const dubaiImages = document.querySelectorAll(".dubai-gallery img");

if (dubaiImages.length > 0) {

    let currentDubaiImage = 0;

    setInterval(() => {

        dubaiImages[currentDubaiImage].classList.remove("active");

        currentDubaiImage = (currentDubaiImage + 1) % dubaiImages.length;

        dubaiImages[currentDubaiImage].classList.add("active");

    }, 3000);

}






// // About Us Scroll Animation

// const aboutSection = document.querySelector("#about");

// if (aboutSection) {
//     const aboutObserver = new IntersectionObserver((entries) => {
//         entries.forEach((entry) => {
//             if (entry.isIntersecting) {
//                 aboutSection.classList.add("show");
//             }
//         });
//     }, {
//         threshold: 0.2
//     });

//     aboutObserver.observe(aboutSection);
// }




// About Us Animation

const aboutSection = document.querySelector("#about");

if (aboutSection) {
    const aboutObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                aboutSection.classList.add("show");
            } else {
                aboutSection.classList.remove("show");
            }
        });
    }, {
        threshold: 0.2
    });

    aboutObserver.observe(aboutSection);
}




// Contact Form Message

const contactForm = document.querySelector(".contact-form form");
const formStatus = document.querySelector("#form-status");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        formStatus.textContent = "Message sent successfully!";
        formStatus.style.color = "#198754";
        formStatus.style.marginTop = "12px";
        formStatus.style.fontWeight = "600";

        contactForm.reset();

        setTimeout(() => {
            formStatus.textContent = "";
        }, 3000);

    });
}



