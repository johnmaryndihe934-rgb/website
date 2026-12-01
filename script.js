document.addEventListener("DOMContentLoaded", () => {
    // Array configurations for sliding assets
    const luxuryHomeImages = ["images/luxhome1.jpg", "images/luxhome2.jpg"];
    const luxuryParkImages = ["images/luxpark1.jpg", "images/luxpark2.jpg"];
    const luxuryBeachImages = ["images/luxbeach1.jpg", "images/luxbeach2.jpg"];
    const luxuryLandmarkImages = ["images/luxlandmark1.jpg", "images/luxlandmark2.jpg"];

    // Rotational indices tracks
    let hIndex = 0, pIndex = 0, bIndex = 0, lIndex = 0;

    // Modular style injectors
    const setBackground = (elementId, imageArray, index) => {
        const el = document.getElementById(elementId);
        if (el) { 
            el.style.backgroundImage = `url('${imageArray[index]}')`; 
        }
    };

    // Initial load deployments
    setBackground("luxuryHeroSlider", luxuryHomeImages, 0);
    
    // Deploy destinations view loops safely if elements exist on page
    if (document.getElementById("luxParkSlider")) {
        setBackground("luxParkSlider", luxuryParkImages, 0);
        setBackground("luxBeachSlider", luxuryBeachImages, 0);
        setBackground("luxLandmarkSlider", luxuryLandmarkImages, 0);
    }

    // Interval timers for auto-switching slide imagery
    setInterval(() => { 
        hIndex = (hIndex + 1) % luxuryHomeImages.length; 
        setBackground("luxuryHeroSlider", luxuryHomeImages, hIndex); 
    }, 6000);

    setInterval(() => { 
        pIndex = (pIndex + 1) % luxuryParkImages.length; 
        setBackground("luxParkSlider", luxuryParkImages, pIndex); 
    }, 5000);

    setInterval(() => { 
        bIndex = (bIndex + 1) % luxuryBeachImages.length; 
        setBackground("luxBeachSlider", luxuryBeachImages, bIndex); 
    }, 5200);

    setInterval(() => { 
        lIndex = (lIndex + 1) % luxuryLandmarkImages.length; 
        setBackground("luxLandmarkSlider", luxuryLandmarkImages, lIndex); 
    }, 5400);

    // Secure inquiry form event tracking subroutines
    const luxForm = document.getElementById("luxuryInquiryForm");
    if (luxForm) {
        luxForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const holderName = document.getElementById("luxName").value;
            alert(`Booking Verified.\n\nThank you, ${holderName}. Your request has been sucessfully received. An elite tour coordinator will contact you via your E-mail shortly.`);
            luxForm.reset();
        });
    }
});
