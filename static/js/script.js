const form = document.getElementById('income-form');
const resultCard = document.getElementById('result-card');
const resultText = document.getElementById('result-text');
const gaugeFill = document.getElementById('gauge-fill');
const gaugeText = document.getElementById('gauge-text');
const submitBtn = document.querySelector('.predict-btn');

form.addEventListener('submit', async function (e) {
    e.preventDefault();

    // Collect all form fields into a plain object automatically
    const formData = new FormData(form);
    const data = {};
    formData.forEach((value, key) => {
        data[key] = value;
    });

    submitBtn.textContent = 'Predicting...';
    submitBtn.disabled = true;

    try {
        const response = await fetch('/predict', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error('Prediction failed');
        }

        const result = await response.json();
        showResult(result);

    } catch (err) {
        alert('Something went wrong. Check the console for details.');
        console.error(err);
    } finally {
        submitBtn.textContent = 'Predict Income';
        submitBtn.disabled = false;
    }
});

function showResult(result) {
    resultCard.classList.remove('hidden');

    resultText.textContent = result.prediction;
    resultText.style.color = result.prediction === '>50K' ? '#4fd1c5' : '#d4a657';

    // Animate the gauge fill after a tiny delay so the transition is visible
    setTimeout(() => {
        gaugeFill.style.width = result.probability + '%';
    }, 100);

    gaugeText.textContent = `${result.probability}% likelihood of earning >50K`;

    resultCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
