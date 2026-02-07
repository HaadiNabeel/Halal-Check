// DOM Elements
const form = document.getElementById('halal-check-form');
const foodInput = document.getElementById('food-input');
const searchButton = document.getElementById('search-button');
const resultsSection = document.getElementById('results-section');
const resultCard = document.getElementById('result-card');
const resultIcon = document.getElementById('result-icon');
const resultFoodName = document.getElementById('result-food-name');
const resultStatusBadge = document.getElementById('result-status-badge');
const resultExplanation = document.getElementById('result-explanation');
const resultDetails = document.getElementById('result-details');
const checkAnotherButton = document.getElementById('check-another-button');

// Status Icons
const statusIcons = {
    halal: '✓',
    haram: '✗',
    mushbooh: '?',
    unknown: '⚠'
};

// Status Labels
const statusLabels = {
    halal: 'Halal',
    haram: 'Haram',
    mushbooh: 'Mushbooh',
    unknown: 'Unknown'
};

/**
 * Display the result in the UI
 * @param {Object} result - The result object from checkHalalStatus
 */
function displayResult(result) {
    const { status, food, reason, details } = result;

    // Update food name
    resultFoodName.textContent = food;

    // Update icon
    resultIcon.textContent = statusIcons[status];
    resultIcon.className = 'result-icon ' + status;

    // Update status badge
    resultStatusBadge.textContent = statusLabels[status];
    resultStatusBadge.className = 'result-status-badge ' + status;

    // Update explanation
    resultExplanation.textContent = reason;

    // Update details if available
    if (details) {
        resultDetails.innerHTML = `<strong>Additional Information:</strong><br>${details}`;
        resultDetails.style.display = 'block';
    } else {
        resultDetails.style.display = 'none';
    }

    // Show results section with animation
    resultsSection.style.display = 'block';

    // Scroll to results smoothly
    setTimeout(() => {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

/**
 * Handle form submission
 * @param {Event} e - The submit event
 */
function handleSubmit(e) {
    e.preventDefault();

    const foodItem = foodInput.value.trim();

    if (!foodItem) {
        return;
    }

    // Add loading state
    searchButton.disabled = true;
    searchButton.querySelector('.button-text').textContent = 'Checking...';

    // Simulate a small delay for better UX (feels more "real")
    setTimeout(() => {
        // Check halal status
        const result = checkHalalStatus(foodItem);

        // If unknown, check for typos and suggest correction
        if (result.status === 'unknown') {
            const suggestion = findClosestMatch(foodItem);

            if (suggestion) {
                // Show "Did you mean?" suggestion
                showSuggestion(foodItem, suggestion.match);
                searchButton.disabled = false;
                searchButton.querySelector('.button-text').textContent = 'Check Status';
                return;
            }
        }

        // Display result
        displayResult(result);

        // Reset button
        searchButton.disabled = false;
        searchButton.querySelector('.button-text').textContent = 'Check Status';
    }, 300);
}

/**
 * Show "Did you mean?" suggestion
 * @param {string} originalInput - What the user typed
 * @param {string} suggestion - Suggested correction
 */
function showSuggestion(originalInput, suggestion) {
    // Update result card to show suggestion
    resultFoodName.textContent = originalInput;

    // Update icon to question mark
    resultIcon.textContent = '?';
    resultIcon.className = 'result-icon mushbooh';

    // Update status badge
    resultStatusBadge.textContent = 'Not Found';
    resultStatusBadge.className = 'result-status-badge mushbooh';

    // Update explanation with suggestion
    resultExplanation.innerHTML = `
        We couldn't find "<strong>${originalInput}</strong>" in our database.<br><br>
        Did you mean "<strong>${suggestion}</strong>"?
    `;

    // Create suggestion buttons
    resultDetails.innerHTML = `
        <div style="display: flex; gap: 1rem; margin-top: 1rem; flex-wrap: wrap;">
            <button class="suggestion-yes-button" id="suggestion-yes-button" style="flex: 1; min-width: 200px;">
                Yes, check "${suggestion}"
            </button>
            <button class="suggestion-no-button" id="suggestion-no-button" style="flex: 1; min-width: 200px;">
                That's not what I said
            </button>
        </div>
    `;
    resultDetails.style.display = 'block';

    // Show results section
    resultsSection.style.display = 'block';

    // Scroll to results
    setTimeout(() => {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);

    // Add event listeners to suggestion buttons
    const yesButton = document.getElementById('suggestion-yes-button');
    const noButton = document.getElementById('suggestion-no-button');

    yesButton.addEventListener('click', () => {
        // Check the suggested item
        const result = checkHalalStatus(suggestion);
        displayResult(result);
    });

    noButton.addEventListener('click', () => {
        // Go back to search with original input
        resultsSection.style.display = 'none';
        foodInput.value = originalInput;
        foodInput.focus();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}


/**
 * Handle "Check Another" button click
 */
function handleCheckAnother() {
    // Hide results
    resultsSection.style.display = 'none';

    // Clear and focus input
    foodInput.value = '';
    foodInput.focus();

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Initialize the application
 */
function init() {
    // Add event listeners
    form.addEventListener('submit', handleSubmit);
    checkAnotherButton.addEventListener('click', handleCheckAnother);

    // Focus on input on load
    foodInput.focus();

    // Add input animation on focus
    foodInput.addEventListener('focus', () => {
        foodInput.parentElement.style.transform = 'scale(1.01)';
    });

    foodInput.addEventListener('blur', () => {
        foodInput.parentElement.style.transform = 'scale(1)';
    });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
