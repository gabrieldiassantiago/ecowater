const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const fileInfo = document.getElementById('fileInfo');
const analyzeBtn = document.getElementById('analyzeBtn');
const resultSection = document.getElementById('resultSection');
const resultContent = document.getElementById('resultContent');
const newAnalysisBtn = document.getElementById('newAnalysisBtn');
const btnText = analyzeBtn.querySelector('.btn-text');
const loader = analyzeBtn.querySelector('.loader');

let selectedFile = null;

// arrastar e soltar
dropZone.addEventListener('click', () => fileInput.click());

dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    if (e.dataTransfer.files.length) {
        handleFile(e.dataTransfer.files[0]);
    }
});

fileInput.addEventListener('change', (e) => {
    if (e.target.files.length) {
        handleFile(e.target.files[0]);
    }
});

function handleFile(file) {
    if (!file.type.startsWith('image/')) {
        alert('Por favor, envie apenas imagens.');
        return;
    }
    selectedFile = file;
    fileInfo.textContent = `Arquivo selecionado: ${file.name}`;
    analyzeBtn.disabled = false;
    resultSection.classList.add('hidden');
}

// botao para analisar
analyzeBtn.addEventListener('click', async () => {
    if (!selectedFile) return;

    setLoading(true);
    resultSection.classList.add('hidden');

    const formData = new FormData();
    formData.append('image', selectedFile);

    try {
        const response = await fetch('/upload', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            renderResults(data.data);
            resultSection.classList.remove('hidden');
        } else {
            alert('Erro: ' + (data.error || 'Falha desconhecida'));
        }
    } catch (error) {
        console.error(error);
        alert('Erro ao conectar com o servidor.');
    } finally {
        setLoading(false);
    }
});

newAnalysisBtn.addEventListener('click', () => {
    selectedFile = null;
    fileInput.value = '';
    fileInfo.textContent = '';
    analyzeBtn.disabled = true;
    resultSection.classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

function setLoading(isLoading) {
    analyzeBtn.disabled = isLoading;
    if (isLoading) {
        btnText.hidden = true;
        loader.hidden = false;
    } else {
        btnText.hidden = false;
        loader.hidden = true;
    }
}

function renderResults(data) {
    // Create Grid for Key Metrics
    let html = `
        <div class="result-grid">
            <div class="info-card">
                <h3>Consumo</h3>
                <div class="value">${data.consumption || 'N/A'}</div>
            </div>
            <div class="info-card">
                <h3>Valor Total</h3>
                <div class="value">${data.total_value || 'N/A'}</div>
            </div>
            <div class="info-card">
                <h3>Período</h3>
                <div class="value">${data.billing_period || 'N/A'}</div>
            </div>
        </div>
    `;

    // Create Tips Section
    if (data.tips && data.tips.length > 0) {
        html += `
            <div class="tips-container">
                <h3 class="tips-title">Dicas de Economia</h3>
        `;

        data.tips.forEach(tip => {
            html += `
                <div class="tip-card">
                    <div class="tip-icon">💡</div>
                    <div class="tip-content">
                        <h4>${tip.title}</h4>
                        <p>${tip.description}</p>
                        <span class="savings-tag">Economia est.: ${tip.estimated_savings}</span>
                    </div>
                </div>
            `;
        });

        html += `</div>`;
    }

    resultContent.innerHTML = html;
}
