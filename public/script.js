// DOM Elements
const fileInput = document.getElementById('file-input');
const fileInfo = document.getElementById('file-info');
const fileName = document.getElementById('file-name');
const fileSize = document.getElementById('file-size');
const removeFileBtn = document.getElementById('remove-file');
const checkBtn = document.getElementById('check-btn');
const uploadSection = document.getElementById('upload-section');
const resultSection = document.getElementById('result-section');
const resultContent = document.getElementById('result-content');
const resetBtn = document.getElementById('reset-btn');
const progressContainer = document.getElementById('progress-container');
const progressFill = document.getElementById('progress-fill');

let selectedFile = null;

// File Input Change Handler
fileInput.addEventListener('change', handleFileSelect);

function handleFileSelect(e) {
    const file = e.target.files[0];
    
    if (!file) {
        return;
    }
    
    // Validate file type
    const validExtensions = ['.zip', '.rar', '.apk'];
    const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
    
    if (!validExtensions.includes(fileExtension)) {
        showError('Invalid file type. Please upload a ZIP, RAR, or APK file.');
        fileInput.value = '';
        return;
    }
    
    // Clear any previous errors
    hideError();
    
    selectedFile = file;
    displayFileInfo(file);
    checkBtn.disabled = false;
}

function displayFileInfo(file) {
    fileName.textContent = file.name;
    fileSize.textContent = formatFileSize(file.size);
    fileInfo.classList.remove('hidden');
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

// Remove File Handler
removeFileBtn.addEventListener('click', removeFile);

function removeFile() {
    selectedFile = null;
    fileInput.value = '';
    fileInfo.classList.add('hidden');
    checkBtn.disabled = true;
}

// Check Copyright Button Handler
checkBtn.addEventListener('click', checkCopyright);

async function checkCopyright() {
    if (!selectedFile) {
        return;
    }
    
    // Disable button and show progress
    checkBtn.disabled = true;
    progressContainer.classList.remove('hidden');
    fileInfo.classList.add('hidden');
    
    // Animate progress bar
    animateProgress();
    
    // Create FormData
    const formData = new FormData();
    formData.append('gameFile', selectedFile);
    
    try {
        const response = await fetch('/api/check', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (data.status === 'ok') {
            displayResult(data);
        } else {
            throw new Error(data.message || 'Error processing file');
        }
        
    } catch (error) {
        console.error('Error:', error);
        showError('Error uploading file. Please try again.');
        progressContainer.classList.add('hidden');
        progressFill.style.width = '0%';
        fileInfo.classList.remove('hidden');
        checkBtn.disabled = false;
    }
}

function showError(message) {
    // Remove existing error if any
    hideError();
    
    // Create error element
    const errorDiv = document.createElement('div');
    errorDiv.id = 'error-message';
    errorDiv.className = 'error-message';
    errorDiv.setAttribute('data-testid', 'text-error');
    errorDiv.setAttribute('role', 'alert');
    errorDiv.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
        <span>${message}</span>
    `;
    
    // Insert after upload section
    uploadSection.insertBefore(errorDiv, uploadSection.firstChild);
}

function hideError() {
    const errorMsg = document.getElementById('error-message');
    if (errorMsg) {
        errorMsg.remove();
    }
}

function animateProgress() {
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
        }
        
        progressFill.style.width = progress + '%';
    }, 100);
}

function displayResult(data) {
    const isSuccess = data.result === 'No copyright issues found';
    
    const resultHTML = `
        <div class="result-icon">${isSuccess ? '✅' : '⚠️'}</div>
        <div class="result-message" data-testid="text-result">${data.result}</div>
        <div class="result-details">File: ${data.filename}</div>
    `;
    
    resultContent.innerHTML = resultHTML;
    resultContent.className = isSuccess ? 'result-content result-success' : 'result-content result-warning';
    
    // Hide upload section and show result
    uploadSection.classList.add('hidden');
    resultSection.classList.remove('hidden');
}

// Reset Button Handler
resetBtn.addEventListener('click', resetForm);

function resetForm() {
    // Reset file input
    selectedFile = null;
    fileInput.value = '';
    
    // Reset UI elements
    fileInfo.classList.add('hidden');
    progressContainer.classList.add('hidden');
    progressFill.style.width = '0%';
    checkBtn.disabled = true;
    
    // Clear errors
    hideError();
    
    // Show upload section, hide result
    uploadSection.classList.remove('hidden');
    resultSection.classList.add('hidden');
}

// Drag and Drop Support
const fileInputLabel = document.querySelector('.file-input-label');

fileInputLabel.addEventListener('dragover', (e) => {
    e.preventDefault();
    fileInputLabel.style.borderColor = '#667eea';
    fileInputLabel.style.background = '#edf2f7';
});

fileInputLabel.addEventListener('dragleave', (e) => {
    e.preventDefault();
    fileInputLabel.style.borderColor = '#cbd5e0';
    fileInputLabel.style.background = '#f7fafc';
});

fileInputLabel.addEventListener('drop', (e) => {
    e.preventDefault();
    fileInputLabel.style.borderColor = '#cbd5e0';
    fileInputLabel.style.background = '#f7fafc';
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        fileInput.files = files;
        handleFileSelect({ target: fileInput });
    }
});
