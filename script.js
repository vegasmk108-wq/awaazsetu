
/* =====================================================
   AWAAZSETU
   Your Voice. Your Right. Your Resolution.

   Complete JavaScript file
===================================================== */


/* =====================================================
   1. FIND HTML ELEMENTS
===================================================== */

// Homepage button
const reportButton = document.getElementById("reportButton");

// Voice complaint elements
const startButton = document.getElementById("startButton");
const stopButton = document.getElementById("stopButton");
const languageSelect = document.getElementById("language");
const complaintText = document.getElementById("complaintText");
const voiceStatus = document.getElementById("voiceStatus");

// Complaint understanding elements
const analyseButton = document.getElementById("analyseButton");
const complaintResult = document.getElementById("complaintResult");

const categoryResult = document.getElementById("categoryResult");
const descriptionResult = document.getElementById("descriptionResult");
const locationResult = document.getElementById("locationResult");
const durationResult = document.getElementById("durationResult");

// Registration elements
const registerButton = document.getElementById("registerButton");
const registrationResult = document.getElementById("registrationResult");
const generatedId = document.getElementById("generatedId");

// Tracking elements
const trackButton = document.getElementById("trackButton");
const complaintIdInput = document.getElementById("complaintId");
const trackingResult = document.getElementById("trackingResult");

// Complaint details display
const trackId = document.getElementById("trackId");
const trackCategory = document.getElementById("trackCategory");
const trackDescription = document.getElementById("trackDescription");
const trackLocation = document.getElementById("trackLocation");
const trackDuration = document.getElementById("trackDuration");
const trackStatus = document.getElementById("trackStatus");
const trackDate = document.getElementById("trackDate");

// Timeline elements
const timelineSteps = [
    document.getElementById("stepReceived"),
    document.getElementById("stepReview"),
    document.getElementById("stepAction"),
    document.getElementById("stepResolved")
];

// Demo officer elements
const newStatus = document.getElementById("newStatus");
const updateStatusButton = document.getElementById("updateStatusButton");


/* =====================================================
   2. HOMEPAGE BUTTON
===================================================== */

reportButton.addEventListener("click", function() {

    document.getElementById("report").scrollIntoView({
        behavior: "smooth"
    });

});


/* =====================================================
   3. VOICE RECOGNITION
===================================================== */

// Check whether the browser supports voice recognition

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

let voiceRecognition;


// If voice recognition is not supported

if (!SpeechRecognition) {

    voiceStatus.textContent =
        "Voice recognition is not supported in this browser. Please type your complaint.";

    startButton.disabled = true;

} else {

    // Create the speech recognition tool

    voiceRecognition = new SpeechRecognition();

    voiceRecognition.continuous = true;
    voiceRecognition.interimResults = false;

    voiceRecognition.lang = languageSelect.value;


    // Start speaking

    startButton.addEventListener("click", function() {

        voiceRecognition.lang = languageSelect.value;

        try {

            voiceRecognition.start();

            voiceStatus.textContent =
                "Listening... Please speak now.";

            startButton.disabled = true;
            stopButton.disabled = false;

        } catch (error) {

            voiceStatus.textContent =
                "Please wait a moment and try again.";

        }

    });


    // Convert spoken words into text

    voiceRecognition.onresult = function(event) {

        let spokenWords = "";

        for (
            let i = event.resultIndex;
            i < event.results.length;
            i++
        ) {

            if (event.results[i].isFinal) {

                spokenWords += event.results[i][0].transcript;

            }

        }

        if (spokenWords.trim() !== "") {

            complaintText.value += spokenWords + " ";

        }

    };


    // Stop listening

    stopButton.addEventListener("click", function() {

        voiceRecognition.stop();

        voiceStatus.textContent = "Listening stopped.";

    });


    // When listening finishes

    voiceRecognition.onend = function() {

        startButton.disabled = false;
        stopButton.disabled = true;

        if (voiceStatus.textContent.includes("Listening...")) {

            voiceStatus.textContent =
                "Listening finished. Check your words.";

        }

    };


    // Handle microphone errors

    voiceRecognition.onerror = function(event) {

        if (event.error === "not-allowed") {

            voiceStatus.textContent =
                "Microphone permission was denied. Please allow microphone access.";

        } else if (event.error === "no-speech") {

            voiceStatus.textContent =
                "No speech was detected. Please try again.";

        } else {

            voiceStatus.textContent =
                "Something went wrong. You can type your complaint instead.";

        }

        startButton.disabled = false;
        stopButton.disabled = true;

    };

}


/* =====================================================
   4. UNDERSTAND AND ORGANISE THE COMPLAINT
===================================================== */

analyseButton.addEventListener("click", function() {

    // Read the citizen's complaint

    const complaint = complaintText.value.trim();

    if (complaint === "") {

        alert("Please speak or type your complaint first.");

        return;

    }


    // Convert the sentence into lowercase

    const words = complaint.toLowerCase();


    // Identify the problem category

    let category = "Other";

    if (
        words.includes("pothole") ||
        words.includes("road") ||
        words.includes("street")
    ) {

        category = "Road Damage";

    } else if (
        words.includes("water") ||
        words.includes("tap") ||
        words.includes("supply")
    ) {

        category = "Water Supply";

    } else if (
        words.includes("garbage") ||
        words.includes("rubbish") ||
        words.includes("waste")
    ) {

        category = "Garbage";

    } else if (
        words.includes("light") ||
        words.includes("streetlight") ||
        words.includes("lamp")
    ) {

        category = "Streetlight";

    } else if (
        words.includes("drain") ||
        words.includes("sewage")
    ) {

        category = "Drainage";

    }


    // Find the duration

    const durationMatch = complaint.match(
        /\b(?:for|since)\s+([^,.!?]+)/i
    );

    const duration = durationMatch
        ? durationMatch[1].trim()
        : "Not mentioned";


    // Find the location

    let location = "Not mentioned";

    const locationMatch = complaint.match(
        /\b(?:outside|near|beside|behind|in front of)\s+([^,.!?]+)/i
    );

    if (locationMatch) {

        location = locationMatch[0].trim();

    }


    // Fill the editable complaint fields

    categoryResult.value = category;

    descriptionResult.value = complaint;

    locationResult.value = location;

    durationResult.value = duration;


    // Show the complaint summary

    complaintResult.hidden = false;

    // Allow a new registration

    registrationResult.hidden = true;

    registerButton.disabled = false;

    registerButton.textContent = "Register Demo Complaint";

    alert(
        "Your complaint has been organised. Please check the details."
    );

});


/* =====================================================
   5. REGISTER A DEMO COMPLAINT
===================================================== */

// Generate a new complaint ID

function generateComplaintId(existingComplaints) {

    let highestNumber = 0;

    existingComplaints.forEach(function(complaint) {

        const match = complaint.id.match(/^AS-2026-(\d+)$/);

        if (match) {

            const number = Number(match[1]);

            if (number > highestNumber) {

                highestNumber = number;

            }

        }

    });

    const nextNumber = highestNumber + 1;

    return "AS-2026-" + String(nextNumber).padStart(4, "0");

}


// Register button

registerButton.addEventListener("click", function() {

    // Read the corrected details

    const category = categoryResult.value.trim();

    const description = descriptionResult.value.trim();

    const location = locationResult.value.trim();

    const duration = durationResult.value.trim();


    // Check the description

    if (description === "") {

        alert("Please enter your complaint description.");

        return;

    }


    // Get previously saved complaints

    const existingComplaints = getSavedComplaints();


    // Create a unique ID

    const complaintId = generateComplaintId(existingComplaints);


    // Create the complaint record

    const newComplaint = {

        id: complaintId,

        category: category || "Other",

        description: description,

        location: location || "Not mentioned",

        duration: duration || "Not mentioned",

        status: "Received",

        createdAt: new Date().toLocaleString()

    };


    // Save the complaint

    existingComplaints.push(newComplaint);

    const saved = saveComplaints(existingComplaints);

    if (!saved) {

        alert("Your complaint could not be saved. Please try again.");

        return;

    }


    // Display the generated ID

    generatedId.textContent = complaintId;

    registrationResult.hidden = false;


    // Prevent duplicate registration from this form

    registerButton.disabled = true;

    registerButton.textContent = "Complaint Registered";


    alert("Your demo complaint has been registered!");

});


/* =====================================================
   6. COMPLAINT STORAGE FUNCTIONS
===================================================== */

// Get saved complaints from the browser

function getSavedComplaints() {

    try {

        const savedData = localStorage.getItem("awaazComplaints");

        return savedData ? JSON.parse(savedData) : [];

    } catch (error) {

        alert("Saved complaint data could not be read.");

        return [];

    }

}


// Save complaints in the browser

function saveComplaints(complaints) {

    try {

        localStorage.setItem(
            "awaazComplaints",
            JSON.stringify(complaints)
        );

        return true;

    } catch (error) {

        alert("Browser storage is unavailable.");

        return false;

    }

}


/* =====================================================
   7. TRACK A COMPLAINT
===================================================== */

trackButton.addEventListener("click", function() {

    // Read the entered complaint ID

    const enteredId =
        complaintIdInput.value.trim().toUpperCase();


    if (enteredId === "") {

        alert("Please enter your complaint ID.");

        trackingResult.hidden = true;

        return;

    }


    // Get saved complaints

    const savedComplaints = getSavedComplaints();


    // Find the matching complaint

    const foundComplaint = savedComplaints.find(function(complaint) {

        return complaint.id === enteredId;

    });


    // If the complaint does not exist

    if (!foundComplaint) {

        trackingResult.hidden = true;

        alert("Complaint not found. Please check your ID.");

        return;

    }


    // Display the complaint details

    trackId.textContent = foundComplaint.id;

    trackCategory.textContent = foundComplaint.category;

    trackDescription.textContent = foundComplaint.description;

    trackLocation.textContent = foundComplaint.location;

    trackDuration.textContent = foundComplaint.duration;

    trackStatus.textContent = foundComplaint.status;

    trackDate.textContent = foundComplaint.createdAt;


    // Select the current status in the demo officer panel

    newStatus.value = foundComplaint.status;


    // Update the progress timeline

    updateTimeline(foundComplaint.status);


    // Show the complaint record

    trackingResult.hidden = false;

});


/* =====================================================
   8. UPDATE THE COMPLAINT TIMELINE
===================================================== */

function updateTimeline(currentStatus) {

    // The order of complaint stages

    const statusOrder = [

        "Received",

        "Under Review",

        "Action in Progress",

        "Resolved"

    ];


    // Find the current stage

    const currentPosition = statusOrder.indexOf(currentStatus);


    // Remove previous green stages

    timelineSteps.forEach(function(step) {

        step.classList.remove("completed");

    });


    // Highlight all stages up to the current stage

    if (currentPosition >= 0) {

        for (let i = 0; i <= currentPosition; i++) {

            timelineSteps[i].classList.add("completed");

        }

    }

}


/* =====================================================
   9. DEMO OFFICER STATUS UPDATE
===================================================== */

updateStatusButton.addEventListener("click", function() {

    // Read the complaint ID

    const enteredId =
        complaintIdInput.value.trim().toUpperCase();


    // Find the saved complaints

    const savedComplaints = getSavedComplaints();


    // Find the complaint's position

    const complaintIndex = savedComplaints.findIndex(
        function(complaint) {

            return complaint.id === enteredId;

        }
    );


    // Check whether the complaint exists

    if (complaintIndex === -1) {

        alert("Please track a valid complaint first.");

        return;

    }


    // Change the status

    savedComplaints[complaintIndex].status = newStatus.value;


    // Save the updated complaint

    const saved = saveComplaints(savedComplaints);

    if (!saved) {

        alert("The status could not be saved.");

        return;

    }


    // Refresh the tracking display

    trackButton.click();


    alert("Demo complaint status updated!");

});


/* =====================================================
   END OF AWAAZSETU JAVASCRIPT
===================================================== */
