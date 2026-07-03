const uploadZone = document.getElementById('upload-zone');
const csvFile = document.getElementById('csv-file');
const uploadText = document.getElementById('upload-text');
const batchForm = document.getElementById('batch-form');
const batchSubmitBtn = document.getElementById('batch-submit-btn');
const batchError = document.getElementById('batch-error');
const batchResult = document.getElementById('batch-result');
const downloadLink = document.getElementById('download-link');

let selectedFile = null;

// Click the styled zone to open the file picker
uploadZone.addEventListener('click', () => csvFile.click());

csvFile.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        selectedFile = e.target.files[0];
        uploadText.textContent = `Selected: ${selectedFile.name}`;
    }
});

// Drag-and-drop support
uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.classList.add('drag-active');
});

uploadZone.addEventListener('dragleave', () => {
    uploadZone.classList.remove('drag-active');
});

uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadZone.classList.remove('drag-active');
    if (e.dataTransfer.files.length > 0) {
        selectedFile = e.dataTransfer.files[0];
        uploadText.textContent = `Selected: ${selectedFile.name}`;
    }
});

batchForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    batchError.classList.add('hidden');
    batchResult.classList.add('hidden');

    if (!selectedFile) {
        showError('Please select a CSV file first.');
        return;
    }

    const formData = new FormData();
    formData.append('file', selectedFile);

    batchSubmitBtn.textContent = 'Processing...';
    batchSubmitBtn.disabled = true;

    try {
        const response = await fetch('/batch-predict', {
            method: 'POST',
            body: formData
        });

        const result = await response.json();

        if (!response.ok) {
            showError(result.error || 'Something went wrong.');
            return;
        }

        downloadLink.href = result.download_url;
        batchResult.classList.remove('hidden');
        batchResult.scrollIntoView({ behavior: 'smooth', block: 'center' });

    } catch (err) {
        showError('Could not reach the server. Try again.');
        console.error(err);
    } finally {
        batchSubmitBtn.textContent = 'Run Batch Prediction';
        batchSubmitBtn.disabled = false;
    }
});

function showError(message) {
    batchError.textContent = message;
    batchError.classList.remove('hidden');
}