// Aguarda o DOM estar completamente carregado
document.addEventListener("DOMContentLoaded", () => {

    // --- Seleção dos Elementos ---
    const surveyContainer = document.getElementById("survey-container");
    const thankYouContainer = document.getElementById("thank-you-container");
    const resultsContainer = document.getElementById("results-container");
    const resultsSummary = document.getElementById("results-summary"); // Movi para cima para fácil acesso

    const emojiButtons = document.querySelectorAll(".emoji-btn");
    const viewResultsLink = document.getElementById("view-results-link");
    const clearResultsBtn = document.getElementById("clear-results-btn");

    const backButtons = document.querySelectorAll("#back-to-survey-btn, #back-to-survey-btn-2");

    const STORAGE_KEY = "satisfactionSurveyData";

    // --- NOVO: Caminhos das imagens para exibição nos resultados ---
    // Certifique-se de que esses caminhos e nomes de arquivo correspondem aos seus!
    const resultImages = {
        "1": "img/PÉSSIMO.png", // Imagem para pontuação 1
        "2": "img/RUIM.png",     // Imagem para pontuação 2
        "3": "img/NEUTRO.png",   // Imagem para pontuação 3
        "4": "img/BOM.png",      // Imagem para pontuação 4
        "5": "img/ÓTIMO.png"     // Imagem para pontuação 5
    };

    // --- Funções ---

    function getSurveyData() {
        const data = localStorage.getItem(STORAGE_KEY);
        if (!data) {
            return { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0 };
        }
        return JSON.parse(data);
    }

    function saveSurveyData(data) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }

    function handleEmojiClick(event) {
        const score = event.currentTarget.dataset.score;
        const data = getSurveyData();
        data[score]++;
        saveSurveyData(data);
        showScreen(thankYouContainer);
    }

    /**
     * Mostra os resultados da pesquisa na tela, agora usando imagens.
     */
    function displayResults() {
        const data = getSurveyData();
        resultsSummary.innerHTML = ""; // Limpa resultados anteriores

        let totalVotes = 0;

        for (const score in data) {
            totalVotes += data[score];
            const count = data[score];
            const imagePath = resultImages[score]; // Pega o caminho da imagem
            
            // Texto descritivo para cada pontuação (opcional, mas bom para acessibilidade)
            const scoreLabels = {
                "1": "Péssimo",
                "2": "Ruim",
                "3": "Neutro",
                "4": "Bom",
                "5": "Ótimo"
            };

            const resultElement = document.createElement("p");
            resultElement.classList.add("result-item"); // Adiciona uma classe para estilização

            // Usa uma tag <img> e um texto para a label
            resultElement.innerHTML = `
                <img src="${imagePath}" alt="${scoreLabels[score]}" class="result-emoji-img"> 
                <span class="result-label">(${scoreLabels[score]} - Nota ${score}):</span> 
                <span class="vote-count">${count} voto(s)</span>
            `;
            resultsSummary.appendChild(resultElement);
        }

        const totalElement = document.createElement("p");
        totalElement.classList.add("result-item");
        totalElement.innerHTML = `
            <strong>Total:</strong> <span class="vote-count">${totalVotes} voto(s)</span>
        `;
        resultsSummary.appendChild(totalElement);

        showScreen(resultsContainer);
    }

    function clearResults() {
        if (confirm("Você tem certeza que deseja apagar todos os dados da pesquisa?")) {
            localStorage.removeItem(STORAGE_KEY);
            displayResults();
        }
    }

    function showScreen(screenToShow) {
        surveyContainer.classList.add("hidden");
        thankYouContainer.classList.add("hidden");
        resultsContainer.classList.add("hidden");
        screenToShow.classList.remove("hidden");
    }

    function showSurveyScreen() {
        showScreen(surveyContainer);
    }

    // --- Registro dos Eventos ---
    emojiButtons.forEach(button => {
        button.addEventListener("click", handleEmojiClick);
    });

    viewResultsLink.addEventListener("click", (e) => {
        e.preventDefault();
        displayResults();
    });

    backButtons.forEach(button => {
        button.addEventListener("click", showSurveyScreen);
    });

    clearResultsBtn.addEventListener("click", clearResults);

});