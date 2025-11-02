// ===== Basic Page Load Message =====
document.addEventListener("DOMContentLoaded", function() {
    console.log("Billing app loaded successfully ✅");
    
    // Optional: Show a short greeting (only once per session)
    if (!sessionStorage.getItem("welcomeShown")) {
        alert("Welcome to the Billing System!");
        sessionStorage.setItem("welcomeShown", "true");
    }
});

// ===== Example Button Action =====
function showMessage() {
    alert("Button clicked! You can add your own functionality here.");
}

// ===== Optional: Real-time Clock =====
function updateClock() {
    const clock = document.getElementById("clock");
    if (clock) {
        const now = new Date();
        clock.textContent = now.toLocaleTimeString();
    }
}

// Run the clock every second (if element exists)
setInterval(updateClock, 1000);
