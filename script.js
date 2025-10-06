//
// =========================================================
// 📚✨ Part 2: JavaScript Functions — Scope, Parameters & Return Values
// =========================================================
//

// Global Variable: Demonstrating Global Scope
let globalAlertStatus = "LOW_RISK";
let isHomeInitialized = false; // Flag to ensure Part 2 demos only run once

/**
 * Function 1: Calculates a simplified Reproduction Number (R0).
 * Demonstrates: Parameters and Return Value.
 * @param {number} newCases - The number of new cases.
 * @param {number} secondaryContacts - The average number of people each case transmits to.
 * @returns {string} The formatted R0 value.
 */
function calculateR0(newCases, secondaryContacts) {
    // Local Variable: 'R0Value' is local to this function and cannot be accessed globally.
    const R0Value = (newCases / 100) * secondaryContacts; // Simplified dynamics model
    return R0Value.toFixed(2);
}

/**
 * Function 2: Updates the Global Alert Status and demonstrates scope.
 * Demonstrates: Modifying a global variable and using local scope.
 * @param {string} status - The new status (e.g., 'HIGH_RISK', 'LOW_RISK').
 */
function updateGlobalAlertStatus(status) {
    // The following variable 'message' is strictly local and cannot be accessed outside.
    const message = `Scope Demo: Global status changed to: ${status}`;

    // This line modifies the global variable declared outside the function.
    globalAlertStatus = status;

    // Update the UI element to reflect the change (only if element exists on the current page)
    const outputElement = document.getElementById('global-status-output');
    if (outputElement) {
        outputElement.textContent = globalAlertStatus;
        // Simple visual feedback for the scope demonstration
        outputElement.parentElement.classList.remove('bg-lime-100', 'bg-red-100');
        outputElement.parentElement.classList.add(status === 'HIGH_RISK' ? 'bg-red-100' : 'bg-lime-100');
        console.log(message); // Log the local message to console
    }
}

/**
 * Function 3: Formats a large case count for display (Reusability).
 * Demonstrates: Reusable logic, parameters, and return value.
 * @param {number} count - The raw case count number.
 * @returns {string} The formatted string (e.g., "4,521 confirmed cases").
 */
function formatCaseCount(count) {
    // Use built-in internationalization for formatting
    const formattedCount = count.toLocaleString('en-US');
    return `${formattedCount} confirmed cases`;
}

// Run initial calculations on load (Part 2 initialization)
function initializeJsDemos() {
    if (isHomeInitialized) return;

    // Demo 1: R0 Calculation using parameters
    const cases = 4521;
    const contacts = 1.2;
    const rNaught = calculateR0(cases, contacts);
    
    const rNaughtOutput = document.getElementById('r-naught-output');
    if (rNaughtOutput) {
        rNaughtOutput.textContent = `$R_0 = ${rNaught}$`;
    }

    // Demo 2: Global Scope Update (Initial State)
    updateGlobalAlertStatus(globalAlertStatus);

    // Demo 3: Reusable Formatting
    const rawCount = 4521;
    const formattedText = formatCaseCount(rawCount);
    const caseCountOutput = document.getElementById('case-count-output');
    if (caseCountOutput) {
        caseCountOutput.textContent = formattedText;
    }
    
    isHomeInitialized = true;
}

//
// =========================================================
// 🎨🎬 Part 3: Combining CSS Animations with JavaScript
// =========================================================
//

function setupAnimationTriggers() {
    // Check if the Home page elements are present before attaching listeners
    const toggleAlertBtn = document.getElementById('toggle-alert-btn');
    const openReportBtn = document.getElementById('open-report-btn');
    const closeReportBtn = document.getElementById('close-report-btn');
    const reportModal = document.getElementById('report-modal');
    const alertIcon = document.getElementById('alert-icon');
    
    if (toggleAlertBtn) {
        /**
         * Trigger 1: Toggles the Continuous Alert Animation (CSS Keyframe Trigger)
         * Uses JS to add/remove the 'alert-pulse' class (defined in styles.css).
         */
        toggleAlertBtn.addEventListener('click', () => {
            if (!alertIcon) return;
            const isPulsing = alertIcon.classList.toggle('alert-pulse');

            if (isPulsing) {
                toggleAlertBtn.textContent = 'Deactivate High Alert Status (Part 3)';
                toggleAlertBtn.classList.replace('bg-red-500', 'bg-green-500');
                updateGlobalAlertStatus('HIGH_RISK'); // Use Part 2 function
            } else {
                toggleAlertBtn.textContent = 'Activate High Alert Status (Part 3)';
                toggleAlertBtn.classList.replace('bg-green-500', 'bg-red-500');
                updateGlobalAlertStatus('LOW_RISK'); // Use Part 2 function
            }
        });
    }

    if (openReportBtn && reportModal) {
        /**
         * Trigger 2: Opens Modal with Slide-in Animation (CSS Keyframe Trigger)
         * Uses JS to add the 'active' class, which triggers the 'slide-in-fade' keyframe.
         */
        openReportBtn.addEventListener('click', () => {
            reportModal.classList.add('active');
        });
    }

    if (closeReportBtn && reportModal) {
        /**
         * Trigger 3: Closes Modal with quick Fade-out Transition
         * Uses JS to trigger a CSS transition effect before hiding the element.
         */
        closeReportBtn.addEventListener('click', () => {
            // Step 1: Trigger CSS fade-out transition by setting opacity
            reportModal.style.opacity = '0';

            // Step 2: Wait for the transition to complete (0.3s defined in CSS)
            setTimeout(() => {
                // Step 3: Remove the 'active' class to set display: none
                reportModal.classList.remove('active');
                reportModal.style.opacity = ''; // Reset inline style for next use
            }, 300);
        });
    }
}

//
// =========================================================
// 🗺️ Routing Logic for Multi-Page Outline
// =========================================================
//

/**
 * Switches the active content section based on the provided page ID.
 * @param {string} pageId - The ID of the section to show (e.g., 'home', 'about').
 */
function switchPage(pageId) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    const activeSection = document.getElementById(`page-${pageId}`);
    if (activeSection) {
        activeSection.classList.add('active');
        
        // Update navigation link styles
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.classList.remove('bg-green-600', 'text-white');
            link.classList.add('text-gray-700', 'hover:bg-green-100');
            if (link.getAttribute('data-page') === pageId) {
                link.classList.add('bg-green-600', 'text-white');
                link.classList.remove('text-gray-700', 'hover:bg-green-100');
            }
        });
        
        // Only run the specific demos and triggers for the 'home' page
        if (pageId === 'home') {
            initializeJsDemos(); // Run Part 2 functions
            setupAnimationTriggers(); // Setup Part 3 interactive logic
        }
    }
}

// Initialize all parts of the application when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // 1. Setup Navigation Event Listeners
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            history.pushState(null, '', `#${page}`); // Update URL hash without reload
            switchPage(page);
        });
    });

    // 2. Determine initial page from URL hash or default to 'home'
    const initialPage = window.location.hash ? window.location.hash.substring(1) : 'home';
    switchPage(initialPage);
    
    // 3. Handle back/forward button navigation
    window.addEventListener('popstate', () => {
        const page = window.location.hash ? window.location.hash.substring(1) : 'home';
        switchPage(page);
    });
});
