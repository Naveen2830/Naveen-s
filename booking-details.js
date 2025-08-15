// booking-details.js

document.addEventListener('DOMContentLoaded', () => {

    // ====================================================================
    // 1. Logic for Populating Booking Details from localStorage
    // ====================================================================

    const bookingItinerary = document.getElementById('bookingItinerary');
    const bookingPickupDate = document.getElementById('bookingPickupDate');
    const bookingCarType = document.getElementById('bookingCarType');
    const bookingKmsIncluded = document.getElementById('bookingKmsIncluded');
    const bookingTotalFare = document.getElementById('bookingTotalFare');

    const storedTripDetails = localStorage.getItem('currentTripDetails');
    const storedSelectedCar = localStorage.getItem('selectedCarDetails');

    if (storedTripDetails && storedSelectedCar) {
        const tripDetails = JSON.parse(storedTripDetails);
        const selectedCar = JSON.parse(storedSelectedCar);

        const {
            pickupLocation,
            dropoffLocation,
            tripType,
            pickupDate,
            pickupTime,
            returnDate,
            returnTime,
            selectedKmOption,
            distanceKm
        } = tripDetails;
        
        const { carName, carPrice } = selectedCar;

        // Set the booking details on the page
        if (tripType === 'Local' || tripType === 'Airport') {
            bookingItinerary.innerHTML = `<b>${pickupLocation}</b> (${tripType})`;
        } else {
            bookingItinerary.innerHTML = `<b>${pickupLocation}</b> → <b>${dropoffLocation}</b> (${tripType})`;
        }

        const options = { day: 'numeric', month: 'short', year: 'numeric' };
        let pickupDateTime = `${new Date(pickupDate).toLocaleDateString('en-IN', options)} at ${pickupTime}`;
        if (tripType === 'Round Trip' && returnDate && returnTime) {
            pickupDateTime += ` - ${new Date(returnDate).toLocaleDateString('en-IN', options)} at ${returnTime}`;
        }
        bookingPickupDate.textContent = pickupDateTime;

        bookingCarType.textContent = carName;
        
        if (tripType === 'Local' || tripType === 'Airport') {
            bookingKmsIncluded.textContent = selectedKmOption;
        } else {
            bookingKmsIncluded.textContent = `${distanceKm} km`;
        }
        
        bookingTotalFare.textContent = carPrice;  

    } else {
        console.warn("No trip details or selected car found in localStorage. Using default values.");
        bookingItinerary.textContent = 'N/A';
        bookingPickupDate.textContent = 'N/A';
        bookingCarType.textContent = 'N/A';
        bookingKmsIncluded.textContent = 'N/A';
        bookingTotalFare.textContent = '₹0';
    }

    // ====================================================================
    // 2. Logic for Form Submission (Save to DB and WhatsApp and Email)
    // ====================================================================

    const contactPickupForm = document.getElementById('contactPickupForm');

    contactPickupForm.addEventListener('submit', async function(event) {
        event.preventDefault();
        
        // Get form values
        const fullName = document.getElementById('fullName').value.trim();
        const emailAddress = document.getElementById('emailAddress').value.trim(); // Get the email
        const countryCode = document.getElementById('countryCode').value.trim();
        const phoneNumber = document.getElementById('phoneNumber').value.trim();
        const pickupLocationContact = document.getElementById('pickupLocationContact').value.trim();
        const dropoffLocationContact = document.getElementById('dropoffLocationContact').value.trim();

        const storedTripDetails = localStorage.getItem('currentTripDetails');
        const storedSelectedCar = localStorage.getItem('selectedCarDetails');

        if (!storedTripDetails || !storedSelectedCar) {
            alert("Booking details are missing. Please start a new booking.");
            return;
        }
        
        const tripDetails = JSON.parse(storedTripDetails);
        const selectedCar = JSON.parse(storedSelectedCar);

        // Prepare the data object to send to the backend
        const bookingData = {
            customer_name: fullName,
            phone_number: countryCode + phoneNumber,
            email: emailAddress,
            car_name: selectedCar.carName,
            trip_type: tripDetails.tripType,
            pickup_location: pickupLocationContact,
            dropoff_location: dropoffLocationContact,
            pickup_date: tripDetails.pickupDate,
            pickup_time: tripDetails.pickupTime,
            return_date: tripDetails.returnDate || null,
            return_time: tripDetails.returnTime || null,
            kms_included: selectedCar.selectedKmOption,
            distance_km: tripDetails.distanceKm || null,
            total_fare: selectedCar.carPrice
        };

        try {
            // Send booking data to the backend API
            const response = await fetch('http://localhost:3000/api/book-cab', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(bookingData),
            });

            if (response.ok) {
                const result = await response.json();
                console.log('Booking saved to database:', result);

                // --- EmailJS Integration ---
                // Replace with your actual EmailJS credentials
                const serviceID = 'service_p7jhng3'; 
                const templateID = 'template_vcg3huf'; 
                const publicKey = 'gp8RSGZV2b37iMCtA'; 

                const templateParams = {
                    from_name: fullName,
                    from_email: emailAddress,
                    to_email: 'naveens.travels@gmail.com', // Recipient email
                    customer_name: fullName,
                    phone_number: countryCode + phoneNumber,
                    trip_type: tripDetails.tripType,
                    pickup_location: pickupLocationContact,
                    dropoff_location: dropoffLocationContact,
                    pickup_date: tripDetails.pickupDate,
                    pickup_time: tripDetails.pickupTime,
                    car_name: selectedCar.carName,
                    kms_included: selectedCar.selectedKmOption || `${tripDetails.distanceKm} km`,
                    total_fare: selectedCar.carPrice,
                    booking_message: `A new booking has been made.`,
                    return_date: tripDetails.returnDate || 'N/A',
                    return_time: tripDetails.returnTime || 'N/A',
                };
                
                emailjs.init({ publicKey: publicKey });

                try {
                    const emailResponse = await emailjs.send(serviceID, templateID, templateParams);
                    console.log('Email sent successfully:', emailResponse);
                } catch (emailError) {
                    console.error('Failed to send email:', emailError);
                    alert('Your booking was saved, but there was an error sending the confirmation email.');
                }
                
                // --- WhatsApp Message (existing logic) ---
                const message = `Hello Naveens!%0A%0A 
I would like to confirm my booking with the following details:%0A%0A 
*Customer Details*%0A 
Name: ${encodeURIComponent(fullName)}%0A 
Mobile: ${encodeURIComponent(countryCode + phoneNumber)}%0A%0A 
*Trip Details*%0A 
Trip Type: ${encodeURIComponent(tripDetails.tripType)}%0A 
Pickup Location: ${encodeURIComponent(pickupLocationContact)}%0A 
Drop-off Location: ${encodeURIComponent(dropoffLocationContact)}%0A 
Pickup Date: ${encodeURIComponent(tripDetails.pickupDate)}%0A 
Pickup Time: ${encodeURIComponent(tripDetails.pickupTime)}%0A%0A 
*Car and Fare Details*%0A 
Car: ${encodeURIComponent(selectedCar.carName)}%0A 
KMs Included: ${encodeURIComponent(selectedCar.selectedKmOption || `${tripDetails.distanceKm} km`)}%0A 
Total Fare: ${encodeURIComponent(selectedCar.carPrice)}%0A%0A 
Please confirm my booking and share the driver details. Thank you!`;

                const whatsappNumber = '917997739573';
                const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

                // Open WhatsApp chat in a new tab
                window.open(whatsappUrl, '_blank');

                // Alert the user about the booking status
                alert("Your booking has been submitted. Please confirm on WhatsApp to finalize.");

            } else {
                console.error('Failed to save booking:', response.statusText);
                alert('An error occurred while saving your booking. Please try again.');
            }

        } catch (error) {
            console.error('Network or server error:', error);
            alert('Could not connect to the booking service. Please check your connection and ensure the server is running.');
        }
    });

    // ====================================================================
    // 3. Logic for Tab Switching (Inclusions, Exclusions, T&C)
    // ====================================================================

    const tabsContainer = document.querySelector('.tabs');
    if (tabsContainer) {
        tabsContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('tab-button')) {
                const currentActiveButton = document.querySelector('.tab-button.active');
                if (currentActiveButton) {
                    currentActiveButton.classList.remove('active');
                }
                const currentActivePane = document.querySelector('.tab-pane.active');
                if (currentActivePane) {
                    currentActivePane.classList.remove('active');
                }

                e.target.classList.add('active');
                const targetPaneId = e.target.getAttribute('data-tab');
                const targetPane = document.getElementById(targetPaneId);
                if (targetPane) {
                    targetPane.classList.add('active');
                }
            }
        });
    }
});