// Consolidated and corrected script for index.html
// Ensure this is the ONLY script block on your index.html page

// Function for a car slider, if you implement it later in explore.html or elsewhere
function scrollSlider(direction) {
    const slider = document.getElementById('carSlider');
    if (slider) {
        const scrollAmount = 300;
        slider.scrollBy({
            left: direction === 'left' ? -scrollAmount : scrollAmount,
            behavior: 'smooth'
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // --- DOM element declarations ---
    const bookingForm = document.getElementById('bookingForm');
    const pickupLocationInput = document.getElementById('pickupLocation');
    const dropoffLocationInput = document.getElementById('dropoffLocation');
    const pickupDateInput = document.getElementById('pickupDate');
    const pickupTimeInput = document.getElementById('pickupTime');
    const returnDateInput = document.getElementById('returnDate');
    const returnTimeInput = document.getElementById('returnTime');
    const swapLocationsIcon = document.getElementById('swapLocations');
    const tripTypeRadios = document.querySelectorAll('input[name="tripType"]');
    const dropoffLocationGroup = document.getElementById('dropoffLocationGroup');
    const returnDateGroup = document.getElementById('returnDateGroup');
    const returnTimeGroup = document.getElementById('returnTimeGroup');
    const formMessage = document.getElementById('formMessage');
    const packageDropdownWrapper = document.getElementById("packageDropdownWrapper");
    const tripPackageDropdown = document.getElementById("tripPackage");

    // --- Hero Image Slider Logic ---
    let slideIndex = 0;
    const slides = document.querySelectorAll('#heroSlider img');

    function showSlides() {
        slides.forEach(slide => slide.classList.remove('active', 'hidden'));
        slideIndex++;
        if (slideIndex > slides.length) {
            slideIndex = 1;
        }
        slides[slideIndex - 1].classList.add('active');
        setTimeout(showSlides, 5000);
    }
    if (slides.length > 0) {
        showSlides();
    }

    // --- Customer Feedback Slider Logic ---
    let feedbackSlideIndex = 1;
    const feedbackItems = document.querySelectorAll('.feedback-item');
    const dots = document.querySelectorAll('.feedback-dots .dot');

    function showFeedbackSlides(n) {
        if (n > feedbackItems.length) { feedbackSlideIndex = 1 }
        if (n < 1) { feedbackSlideIndex = feedbackItems.length }
        feedbackItems.forEach(item => item.classList.remove('active-feedback', 'hidden-feedback'));
        dots.forEach(dot => dot.classList.remove('active-dot'));

        feedbackItems[feedbackSlideIndex - 1].classList.add('active-feedback');
        dots[feedbackSlideIndex - 1].classList.add('active-dot');
    }

    window.currentSlide = function (n) {
        feedbackSlideIndex = n;
        showFeedbackSlides(feedbackSlideIndex);
    }

    if (feedbackItems.length > 0) {
        showFeedbackSlides(feedbackSlideIndex);
        setInterval(() => {
            feedbackSlideIndex++;
            if (feedbackSlideIndex > feedbackItems.length) {
                feedbackSlideIndex = 1;
            }
            showFeedbackSlides(feedbackSlideIndex);
        }, 7000);
    }

    // --- Intersection Observer Logic ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(element => {
        observer.observe(element);
    });

    // --- Location Autocomplete Logic ---
    const locations = [
        // Telangana
        "Hyderabad, Telangana", "Warangal, Telangana", "Nizamabad, Telangana", "Khammam, Telangana", "Karimnagar, Telangana" ,"Pondicherry","Coimbatore","Kodaikanal",

        // Andhra Pradesh
        "Visakhapatnam, Andhra Pradesh", "Vijayawada, Andhra Pradesh", "Guntur, Andhra Pradesh", "Tirupati, Andhra Pradesh","Kochi","Munnar",
        "Rajahmundry, Andhra Pradesh", "Nellore, Andhra Pradesh", "Kurnool, Andhra Pradesh", "Kadapa, Andhra Pradesh", "Anantapur, Andhra Pradesh",

        // Karnataka
        "Bengaluru, Karnataka", "Whitefield, Bengaluru, Karnataka", "Electronic City, Bengaluru, Karnataka",
        "Mysuru, Karnataka", "Mangalore, Karnataka", "Hubli, Karnataka", "Hampi, Karnataka", "Badami, Karnataka",

        // Tamil Nadu
        "Chennai, Tamil Nadu", "T Nagar, Chennai, Tamil Nadu", "Adyar, Chennai, Tamil Nadu",
        "Coimbatore, Tamil Nadu", "Madurai, Tamil Nadu", "Ooty, Tamil Nadu", "Salem, Tamil Nadu", "Kodaikanal, Tamil Nadu", "Rameswaram, Tamil Nadu",

        // Maharashtra
        "Mumbai, Maharashtra", "Andheri, Mumbai, Maharashtra", "Bandra, Mumbai, Maharashtra", "Navi Mumbai, Maharashtra",
        "Pune, Maharashtra", "Kothrud, Pune, Maharashtra", "Hinjewadi, Pune, Maharashtra",
        "Nagpur, Maharashtra", "Nashik, Maharashtra", "Aurangabad, Maharashtra",
        "Mahabaleshwar, Maharashtra", "Lonavala, Maharashtra", "Shirdi, Maharashtra",

        // Delhi
        "Delhi, Delhi", "Connaught Place, Delhi", "Karol Bagh, Delhi", "South Delhi, Delhi",

        // West Bengal
        "Kolkata, West Bengal", "Salt Lake, Kolkata, West Bengal", "Howrah, West Bengal", "Darjeeling, West Bengal",

        // Rajasthan
        "Jaipur, Rajasthan", "Jodhpur, Rajasthan", "Udaipur, Rajasthan", "Ajmer, Rajasthan",
        "Mount Abu, Rajasthan", "Bikaner, Rajasthan", "Pushkar, Rajasthan",

        // Goa
        "Goa", "Panaji, Goa", "Margao, Goa",

        // Punjab
        "Amritsar, Punjab", "Ludhiana, Punjab", "Jalandhar, Punjab", "Mohali, Punjab",

        // Haryana
        "Panchkula, Haryana",

        // Uttar Pradesh
        "Lucknow, Uttar Pradesh", "Kanpur, Uttar Pradesh", "Varanasi, Uttar Pradesh", "Agra, Uttar Pradesh",
        "Noida, Uttar Pradesh", "Ghaziabad, Uttar Pradesh", "Mathura, Uttar Pradesh", "Vrindavan, Uttar Pradesh",

        // Gujarat
        "Ahmedabad, Gujarat", "Gandhinagar, Gujarat", "Surat, Gujarat", "Vadodara, Gujarat",
        "Dwarka, Gujarat", "Somnath, Gujarat",

        // Madhya Pradesh
        "Bhopal, Madhya Pradesh", "Indore, Madhya Pradesh", "Jabalpur, Madhya Pradesh",
        "Sanchi, Madhya Pradesh", "Khajuraho, Madhya Pradesh",

        // Odisha
        "Bhubaneswar, Odisha", "Cuttack, Odisha", "Puri, Odisha", "Konark, Odisha",

        // Kerala
        "Kochi, Kerala", "Ernakulam, Kerala", "Thiruvananthapuram, Kerala", "Kozhikode, Kerala", "Alleppey, Kerala",

        // Himachal Pradesh
        "Shimla, Himachal Pradesh", "Manali, Himachal Pradesh", "Dharamshala, Himachal Pradesh",

        // Uttarakhand
        "Dehradun, Uttarakhand", "Rishikesh, Uttarakhand", "Haridwar, Uttarakhand",

        // Tripura
        "Agartala, Tripura",

        // Assam
        "Guwahati, Assam", "Dispur, Assam",

        // Meghalaya
        "Shillong, Meghalaya", "Cherrapunji, Meghalaya",

        // Sikkim
        "Gangtok, Sikkim",

        // Mizoram
        "Aizawl, Mizoram",

        // Manipur
        "Imphal, Manipur",

        // Nagaland
        "Kohima, Nagaland",

        // Arunachal Pradesh
        "Itanagar, Arunachal Pradesh", "Tawang, Arunachal Pradesh", "Ziro, Arunachal Pradesh",

        // Bihar
        "Patna, Bihar", "Gaya, Bihar", "Muzaffarpur, Bihar",

        // Jharkhand
        "Ranchi, Jharkhand", "Jamshedpur, Jharkhand", "Dhanbad, Jharkhand",

        // Chhattisgarh
        "Raipur, Chhattisgarh", "Bilaspur, Chhattisgarh",

        // Andaman and Nicobar Islands
        "Port Blair, Andaman and Nicobar Islands",

        // Ladakh
        "Leh, Ladakh",

        // Jammu and Kashmir
        "Srinagar, Jammu and Kashmir", "Jammu, Jammu and Kashmir",

        // Puducherry
        "Puducherry, Puducherry",

        // Daman and Diu
        "Daman, Daman and Diu", "Diu, Daman and Diu",

        // Dadra and Nagar Haveli
        "Silvassa, Dadra and Nagar Haveli",

        // Lakshadweep
        "Kavaratti, Lakshadweep"
    ];

    function setupAutocomplete(inputElement, suggestionsContainer) {
        let timeout = null;
        inputElement.addEventListener('input', () => {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                const query = inputElement.value.toLowerCase();
                suggestionsContainer.innerHTML = '';
                if (query.length < 2) return;
                const filteredLocations = locations.filter(location => location.toLowerCase().includes(query)).slice(0, 7);
                if (filteredLocations.length > 0) {
                    filteredLocations.forEach(location => {
                        const div = document.createElement('div');
                        div.textContent = location;
                        div.classList.add('autocomplete-item');
                        div.addEventListener('click', () => {
                            inputElement.value = location;
                            suggestionsContainer.innerHTML = '';
                        });
                        suggestionsContainer.appendChild(div);
                    });
                } else {
                    const div = document.createElement('div');
                    div.textContent = 'No locations found';
                    div.classList.add('autocomplete-item');
                    div.style.color = '#777';
                    div.style.cursor = 'default';
                    suggestionsContainer.appendChild(div);
                }
            }, 300);
        });
        document.addEventListener('click', (event) => {
            if (!inputElement.closest('.input-group').contains(event.target) && !suggestionsContainer.contains(event.target)) {
                suggestionsContainer.innerHTML = '';
            }
        });
    }

    setupAutocomplete(pickupLocationInput, document.getElementById('pickupLocationSuggestions'));
    setupAutocomplete(dropoffLocationInput, document.getElementById('dropoffLocationSuggestions'));

    // --- Trip Type Selection Logic ---
    function updateFormFields() {
        const selectedTripRadio = document.querySelector('input[name="tripType"]:checked');
        if (!selectedTripRadio) return;
        const selectedTripType = selectedTripRadio.value;

        dropoffLocationGroup.classList.remove('hidden');
        returnDateGroup.classList.add('hidden');
        returnTimeGroup.classList.add('hidden');
        packageDropdownWrapper.style.display = "none";
        dropoffLocationInput.required = false;
        returnDateInput.required = false;
        document.querySelector('label[for="pickupLocation"]').textContent = "FROM";
        document.querySelector('label[for="dropoffLocation"]').textContent = "TO";
        swapLocationsIcon.style.display = 'block';

        switch (selectedTripType) {
            case 'One Way':
                dropoffLocationInput.required = true;
                break;
            case 'Round Trip':
                dropoffLocationInput.required = true;
                returnDateGroup.classList.remove('hidden');
                returnTimeGroup.classList.remove('hidden');
                returnDateInput.required = true;
                break;
            case 'Local':
                dropoffLocationGroup.classList.add('hidden');
                dropoffLocationInput.required = false;
                document.querySelector('label[for="pickupLocation"]').textContent = "PICKUP LOCATION";
                swapLocationsIcon.style.display = 'none';
                packageDropdownWrapper.style.display = "block";
                break;
            case 'Airport':
                dropoffLocationInput.required = true;
                document.querySelector('label[for="pickupLocation"]').textContent = "AIRPORT/CITY";

                packageDropdownWrapper.style.display = "block";
                break;
        }
    }

    tripTypeRadios.forEach(radio => {
        radio.addEventListener('change', updateFormFields);
    });
    updateFormFields();

    // --- Swap Locations Logic ---
    if (swapLocationsIcon) {
        swapLocationsIcon.addEventListener('click', () => {
            let temp = pickupLocationInput.value;
            pickupLocationInput.value = dropoffLocationInput.value;
            dropoffLocationInput.value = temp;
        });
    }

    // --- Distance Calculation (KEEP THIS AS IS) ---
    async function getDistanceInKm(origin, destination) {
        console.log(`Attempting to get distance from "${origin}" to "${destination}"`);
        await new Promise(resolve => setTimeout(resolve, 500));
        const lowerOrigin = origin.toLowerCase();
        const lowerDestination = destination.toLowerCase();
        const staticDistanceMap = {
            "hyderabad→warangal": 145,
            "hyderabad→nagarjuna sagar": 165,
            "hyderabad→srisailam": 215,
            "hyderabad→kurnool": 215,
            "hyderabad→vijayawada": 275,
            "hyderabad→guntur": 270,
            "hyderabad→nizamabad": 175,
            "hyderabad→adilabad": 305,
            "hyderabad→rajahmundry": 430,
            "hyderabad→tirupati": 560,
            "hyderabad→hampi": 385,
            "hyderabad→mysuru": 710,
            "hyderabad→visakhapatnam": 620,

            "bengaluru→mysuru": 145,
            "bengaluru→coorg": 250,
            "bengaluru→chikmagalur": 245,
            "bengaluru→hampi": 340,
            "bengaluru→mangalore": 350,
            "bengaluru→tirupati": 250,
            "bengaluru→pondicherry": 315,
            "bengaluru→hyderabad": 570,

            "vijayawada→amaravati": 35,
            "vijayawada→rajahmundry": 170,
            "vijayawada→araku valley": 410,
            "vijayawada→tirupati": 430,
            "vijayawada→srisailam": 240,
            "vijayawada→hyderabad": 275

        };
        const key = `${lowerOrigin}→${lowerDestination}`;
        return staticDistanceMap[key] || Math.floor(Math.random() * (800 - 100 + 1)) + 100;
    }

    // --- Booking Form Submission (CORRECTED) ---
    if (bookingForm) {
        bookingForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const pickupLocation = pickupLocationInput.value;
            const dropoffLocation = dropoffLocationInput.value;
            const tripType = document.querySelector('input[name="tripType"]:checked').value;
            const pickupDate = pickupDateInput.value;
            const pickupTime = pickupTimeInput.value;
            const returnDate = returnDateInput.value;
            const returnTime = returnTimeInput.value;

            // This is the corrected way to get the selected package value
            const selectedKmOption = tripPackageDropdown.value;

            let distanceKm = 0;

            if (tripType === 'Local' || tripType === 'Airport') {
                const match = selectedKmOption.match(/\d+km/);
                distanceKm = match ? parseInt(match[0].replace('km', ''), 10) : 0;
            } else {
                if (!pickupLocation || !dropoffLocation) {
                    formMessage.innerText = "Please enter both pickup and drop-off locations.";
                    return;
                }
                try {
                    distanceKm = await getDistanceInKm(pickupLocation, dropoffLocation);
                    if (tripType === 'Round Trip') {
                        distanceKm *= 2;
                    }
                } catch (error) {
                    console.error("Error calculating distance:", error);
                    formMessage.innerText = "Could not calculate distance. Please try again.";
                    return;
                }
            }

            const tripDetails = {
                pickupLocation,
                dropoffLocation,
                tripType,
                pickupDate,
                pickupTime,
                returnDate,
                returnTime,
                distanceKm,
                selectedKmOption // This is the corrected key for the package option
            };

            localStorage.setItem('currentTripDetails', JSON.stringify(tripDetails));
            window.location.href = 'explore.html';
        });
    }

    // --- Contact Form Submission Logic ---
    // --- Contact Form Submission Logic (CORRECTED) ---
    const contactForm = document.getElementById('contactForm');
    const contactFormMessage = document.getElementById('contactFormMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();
            const form = event.target;
            const formData = {
                fullName: form.querySelector('#contactFullName').value || 'N/A',
                age: form.querySelector('#contactAge').value || 'N/A',
                pickupLocation: form.querySelector('#contactPickupLocation').value || 'N/A',
                dropoffLocation: form.querySelector('#contactDropoffLocation').value || 'N/A',
                pickupDate: form.querySelector('#contactPickupDate').value || 'N/A',
                pickupTime: form.querySelector('#contactPickupTime').value || 'N/A',
                phoneNumber: form.querySelector('#contactPhoneNumber').value || 'N/A',
                emailAddress: form.querySelector('#contactEmailAddress').value || 'N/A',
                message: form.querySelector('#message').value || 'N/A',
            };

            const messageContent = `Hello Naveens!%0A%0A
I'd like to make an inquiry:%0A%0A
Name: ${encodeURIComponent(formData.fullName)}%0A
Age: ${encodeURIComponent(formData.age)}%0A
Phone Number: ${encodeURIComponent(formData.phoneNumber)}%0A
Email: ${encodeURIComponent(formData.emailAddress)}%0A
Pickup Location: ${encodeURIComponent(formData.pickupLocation)}%0A
Drop-off Location: ${encodeURIComponent(formData.dropoffLocation)}%0A
Pickup Date: ${encodeURIComponent(formData.pickupDate)}%0A
Pickup Time: ${encodeURIComponent(formData.pickupTime)}%0A
Message: ${encodeURIComponent(formData.message)}%0A%0A
Please get back to me soon. Thank you!`;

            const whatsappUrl = `https://wa.me/919391838397?text=${messageContent}`;
            window.open(whatsappUrl, '_blank');

            if (contactFormMessage) {
                contactFormMessage.style.color = 'green';
                contactFormMessage.innerText = `Inquiry sent via WhatsApp!`;
                contactFormMessage.style.display = 'block';
                setTimeout(() => {
                    contactFormMessage.innerText = '';
                    contactFormMessage.style.display = 'none';
                }, 10000);
            }
            form.reset();
            if (document.getElementById('contactPickupLocationSuggestions')) document.getElementById('contactPickupLocationSuggestions').innerHTML = '';
            if (document.getElementById('contactDropoffLocationSuggestions')) document.getElementById('contactDropoffLocationSuggestions').innerHTML = '';
        });
    }
});