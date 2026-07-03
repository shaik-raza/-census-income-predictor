const importanceBtn = document.getElementById('show-importance-btn');
const importanceCard = document.getElementById('importance-card');
let importanceLoaded = false;

importanceBtn.addEventListener('click', async function () {
    const isHidden = importanceCard.classList.contains('hidden');

    if (isHidden) {
        importanceCard.classList.remove('hidden');
        importanceBtn.textContent = 'Hide Feature Importance';

        if (!importanceLoaded) {
            await loadFeatureImportance();
            importanceLoaded = true;
        }

        importanceCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
        importanceCard.classList.add('hidden');
        importanceBtn.textContent = 'View Feature Importance';
    }
});

async function loadFeatureImportance() {
    try {
        const response = await fetch('/feature-importance');
        const data = await response.json();
        renderImportanceChart(data);
    } catch (err) {
        console.error('Failed to load feature importance', err);
    }
}

function renderImportanceChart(data) {
    const container = document.getElementById('importance-chart');
    const maxImportance = Math.max(...data.map(d => d.importance));

    container.innerHTML = data.map(item => {
        const percent = (item.importance / maxImportance) * 100;
        return `
            <div class="importance-row">
                <span class="importance-label">${item.feature}</span>
                <div class="importance-track">
                    <div class="importance-fill" style="width: ${percent}%"></div>
                </div>
                <span class="importance-value">${(item.importance * 100).toFixed(1)}%</span>
            </div>
        `;
    }).join('');
}

const comparisonBtn = document.getElementById('show-comparison-btn');
const comparisonCard = document.getElementById('comparison-card');
let comparisonLoaded = false;

comparisonBtn.addEventListener('click', async function () {
    const isHidden = comparisonCard.classList.contains('hidden');

    if (isHidden) {
        comparisonCard.classList.remove('hidden');
        comparisonBtn.textContent = 'Hide Model Comparison';

        if (!comparisonLoaded) {
            await loadModelComparison();
            comparisonLoaded = true;
        }

        comparisonCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
        comparisonCard.classList.add('hidden');
        comparisonBtn.textContent = 'View Model Comparison';
    }
});

async function loadModelComparison() {
    try {
        const response = await fetch('/model-comparison');
        const data = await response.json();
        renderComparisonTable(data);
    } catch (err) {
        console.error('Failed to load model comparison', err);
    }
}

function renderComparisonTable(data) {
    const container = document.getElementById('comparison-table');
    const metrics = ['accuracy', 'precision', 'recall', 'f1_score'];
    const models = Object.keys(data);

    let html = `
        <div class="compare-row compare-header">
            <span></span>
            ${models.map(m => `<span>${formatModelName(m)}</span>`).join('')}
        </div>
    `;

    metrics.forEach(metric => {
        html += `
            <div class="compare-row">
                <span class="compare-metric">${formatMetricName(metric)}</span>
                ${models.map(m => {
                    const value = (data[m][metric] * 100).toFixed(1);
                    const isWinner = data[m][metric] === Math.max(...models.map(x => data[x][metric]));
                    return `<span class="${isWinner ? 'compare-winner' : ''}">${value}%</span>`;
                }).join('')}
            </div>
        `;
    });

    container.innerHTML = html;
}

function formatModelName(key) {
    return key.split('_').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
}

function formatMetricName(key) {
    return key === 'f1_score' ? 'F1 Score' : key[0].toUpperCase() + key.slice(1);
}