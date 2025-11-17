// Dark Mode Toggle
function initDarkMode() {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
    
    // Update toggle button state
    const toggle = document.getElementById('darkModeToggle');
    if (toggle) {
        toggle.classList.toggle('active', document.documentElement.classList.contains('dark'));
    }
}

function toggleDarkMode() {
    document.documentElement.classList.toggle('dark');
    const isDark = document.documentElement.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    const toggle = document.getElementById('darkModeToggle');
    if (toggle) {
        toggle.classList.toggle('active', isDark);
    }
}

// Initialize dark mode on page load
document.addEventListener('DOMContentLoaded', initDarkMode);

// Linear Regression for Prediction
function linearRegression(x, y) {
    const n = x.length;
    let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
    
    for (let i = 0; i < n; i++) {
        sumX += x[i];
        sumY += y[i];
        sumXY += x[i] * y[i];
        sumXX += x[i] * x[i];
    }
    
    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;
    
    return { slope, intercept };
}

// Predict values using linear regression
function predictValue(regression, x) {
    return regression.slope * x + regression.intercept;
}

// Generate prediction data for 2026-2030
function generatePredictions(historicalData) {
    // Historical years (2021-2025) - Quality Index values (0-100 scale)
    const years = [2021, 2022, 2023, 2024, 2025];
    const values = historicalData || [76.5, 77.2, 77.8, 78.1, 78.5]; // Default Quality Index values
    
    // Normalize years for regression (use 0, 1, 2, 3, 4)
    const x = years.map((y, i) => i);
    
    // Perform linear regression
    const regression = linearRegression(x, values);
    
    // Predict for 2026-2030 (indices 5-9)
    const predictions = [];
    for (let i = 5; i <= 9; i++) {
        const predicted = predictValue(regression, i);
        // Ensure values are within reasonable bounds (70-85)
        const bounded = Math.max(70, Math.min(85, predicted));
        predictions.push(Math.round(bounded * 10) / 10); // Round to 1 decimal
    }
    
    return predictions;
}

// Update prediction chart
function updatePredictionChart(predictions, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const years = [2026, 2027, 2028, 2029, 2030];
    const maxValue = Math.max(...predictions);
    
    container.innerHTML = '';
    
    predictions.forEach((value, index) => {
        const height = (value / maxValue) * 100;
        const bar = document.createElement('div');
        bar.className = 'prediction-bar future';
        bar.style.height = `${height}%`;
        bar.setAttribute('data-value', value);
        
        const valueLabel = document.createElement('div');
        valueLabel.className = 'prediction-bar-value';
        valueLabel.textContent = value.toFixed(1);
        bar.appendChild(valueLabel);
        
        const yearLabel = document.createElement('div');
        yearLabel.className = 'bar-label';
        yearLabel.textContent = years[index];
        yearLabel.style.marginTop = '0.5rem';
        
        const barItem = document.createElement('div');
        barItem.className = 'bar-item';
        barItem.appendChild(bar);
        barItem.appendChild(yearLabel);
        
        container.appendChild(barItem);
    });
}

// Initialize prediction charts on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the prediction page
    if (document.getElementById('predictionChart')) {
        const predictions = generatePredictions();
        updatePredictionChart(predictions, 'predictionChart');
        
        // Update prediction value in summary card
        const predictionValueEl = document.getElementById('predictionValue');
        if (predictionValueEl && predictions.length > 0) {
            // Show 2030 prediction (last value)
            predictionValueEl.textContent = predictions[predictions.length - 1].toFixed(1);
        }
    }
    
    // Update prediction button
    const updateBtn = document.getElementById('updatePrediction');
    if (updateBtn) {
        updateBtn.addEventListener('click', function() {
            this.classList.add('loading');
            setTimeout(() => {
                const newPredictions = generatePredictions();
                updatePredictionChart(newPredictions, 'predictionChart');
                
                // Update prediction value in summary card
                const predictionValueEl = document.getElementById('predictionValue');
                if (predictionValueEl && newPredictions.length > 0) {
                    predictionValueEl.textContent = newPredictions[newPredictions.length - 1].toFixed(1);
                }
                
                this.classList.remove('loading');
            }, 1000);
        });
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

