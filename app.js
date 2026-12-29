// Configurações padrão da aplicação
const defaultConfig = {
    app_title: "Calculadora de IMC",
    subtitle: "Calcule seu Índice de Massa Corporal e conheça sua classificação",
    weight_label: "Peso (kg)",
    height_label: "Altura (m ou cm)",
    calculate_button: "Calcular IMC"
};

const HISTORY_STORAGE_KEY = "imc_history_v1";
const DEFAULT_RAYS_THEME = { color: "#10b981", particleColor: "#facc15" };

// Classificações do IMC segundo a Organização Mundial da Saúde (OMS - Adultos)
const IMC_CLASSIFICATIONS = {
    UNDERWEIGHT: {
        min: 0,
        max: 18.5,
        rangeLabel: "Menor que 18,5",
        classification: "Abaixo do peso",
        class: "underweight",
        risk: "Risco Baixo (Possível desnutrição)",
        description: "Pode indicar desnutrição ou outros problemas de saúde. Recomenda-se consultar um profissional de saúde para avaliação nutricional.",
        color: "text-sky-400",
        barColor: "bg-sky-400",
        accentBorder: "border-sky-500/40 shadow-[0_0_28px_rgba(56,189,248,0.12)]",
        rowHighlight: "bg-sky-500/10 border-sky-500/35",
        raysTheme: { color: "#38bdf8", particleColor: "#bae6fd" }
    },
    NORMAL: {
        min: 18.5,
        max: 24.9,
        rangeLabel: "18,5 - 24,9",
        classification: "Peso normal",
        class: "normal",
        risk: "Risco Normal (Saudável)",
        description: "Parabéns! Seu peso está dentro da faixa considerada saudável. Mantenha uma alimentação equilibrada e pratique exercícios regularmente.",
        color: "text-emerald-400",
        barColor: "bg-emerald-400",
        accentBorder: "border-emerald-500/40 shadow-[0_0_28px_rgba(16,185,129,0.12)]",
        rowHighlight: "bg-emerald-500/10 border-emerald-500/35",
        raysTheme: { color: "#10b981", particleColor: "#facc15" }
    },
    OVERWEIGHT: {
        min: 25.0,
        max: 29.9,
        rangeLabel: "25,0 - 29,9",
        classification: "Sobrepeso",
        class: "overweight",
        risk: "Risco Elevado",
        description: "Indica excesso de peso. Recomenda-se adotar hábitos alimentares mais saudáveis e aumentar a atividade física para prevenir complicações.",
        color: "text-yellow-400",
        barColor: "bg-yellow-400",
        accentBorder: "border-yellow-500/40 shadow-[0_0_28px_rgba(250,204,21,0.12)]",
        rowHighlight: "bg-yellow-500/10 border-yellow-500/35",
        raysTheme: { color: "#eab308", particleColor: "#fef08a" }
    },
    OBESE_1: {
        min: 30.0,
        max: 34.9,
        rangeLabel: "30,0 - 34,9",
        classification: "Obesidade Grau I",
        class: "obese-1",
        risk: "Risco Alto",
        description: "Obesidade moderada. É importante buscar orientação médica e nutricional para um plano de emagrecimento seguro e eficaz.",
        color: "text-orange-400",
        barColor: "bg-orange-400",
        accentBorder: "border-orange-500/40 shadow-[0_0_28px_rgba(251,146,60,0.12)]",
        rowHighlight: "bg-orange-500/10 border-orange-500/35",
        raysTheme: { color: "#f97316", particleColor: "#fed7aa" }
    },
    OBESE_2: {
        min: 35.0,
        max: 39.9,
        rangeLabel: "35,0 - 39,9",
        classification: "Obesidade Grau II",
        class: "obese-2",
        risk: "Risco Muito Alto",
        description: "Obesidade severa. Necessário acompanhamento médico urgente para prevenir complicações cardiovasculares e metabólicas.",
        color: "text-red-400",
        barColor: "bg-red-400",
        accentBorder: "border-red-500/40 shadow-[0_0_28px_rgba(248,113,113,0.12)]",
        rowHighlight: "bg-red-500/10 border-red-500/35",
        raysTheme: { color: "#ef4444", particleColor: "#fecaca" }
    },
    OBESE_3: {
        min: 40.0,
        max: Infinity,
        rangeLabel: "Maior que 40,0",
        classification: "Obesidade Grau III",
        class: "obese-3",
        risk: "Risco Extremo (Mórbido)",
        description: "Obesidade mórbida. Requer intervenção médica imediata. Considere tratamentos especializados e possíveis procedimentos cirúrgicos.",
        color: "text-red-500",
        barColor: "bg-red-600",
        accentBorder: "border-red-600/40 shadow-[0_0_28px_rgba(220,38,38,0.14)]",
        rowHighlight: "bg-red-600/10 border-red-500/35",
        raysTheme: { color: "#dc2626", particleColor: "#fca5a5" }
    }
};

// Classificações do IMC para Idosos (60+ anos - OPAS / Lipschitz)
const ELDERLY_CLASSIFICATIONS = {
    UNDERWEIGHT: {
        ...IMC_CLASSIFICATIONS.UNDERWEIGHT,
        max: 22.0,
        rangeLabel: "Menor que 22,0",
        risk: "Risco Baixo (Baixo peso em idosos)",
        description: "Em pessoas com 60+ anos, IMC abaixo de 22,0 pode indicar perda de massa muscular ou risco nutricional. Recomenda-se avaliação médica."
    },
    NORMAL: {
        ...IMC_CLASSIFICATIONS.NORMAL,
        min: 22.0,
        max: 27.0,
        rangeLabel: "22,0 - 27,0",
        classification: "Peso adequado",
        risk: "Risco Normal (Eutrófico)",
        description: "Seu peso está dentro da faixa recomendada para pessoas com 60+ anos. Mantenha alimentação equilibrada e atividade física regular."
    },
    OVERWEIGHT: {
        ...IMC_CLASSIFICATIONS.OVERWEIGHT,
        min: 27.0,
        max: Infinity,
        rangeLabel: "Maior que 27,0",
        classification: "Sobrepeso",
        risk: "Risco Elevado",
        description: "IMC acima de 27,0 em idosos indica excesso de peso. Recomenda-se acompanhamento médico e nutricional personalizado."
    }
};

const MODE_CONFIGS = {
    adult: {
        label: "Adulto (OMS)",
        badge: "Padrão OMS",
        shortLabel: "OMS",
        healthyMin: 18.5,
        healthyMax: 24.9,
        scaleMin: 14,
        scaleMax: 44,
        ticks: ["14", "18,5", "25", "30", "35", "40+"],
        items: [
            { item: IMC_CLASSIFICATIONS.UNDERWEIGHT, widthPct: 15 },
            { item: IMC_CLASSIFICATIONS.NORMAL, widthPct: 21.7 },
            { item: IMC_CLASSIFICATIONS.OVERWEIGHT, widthPct: 16.7 },
            { item: IMC_CLASSIFICATIONS.OBESE_1, widthPct: 16.7 },
            { item: IMC_CLASSIFICATIONS.OBESE_2, widthPct: 16.7 },
            { item: IMC_CLASSIFICATIONS.OBESE_3, widthPct: 13.2 }
        ],
        classify(imc) {
            if (imc < 18.5) return IMC_CLASSIFICATIONS.UNDERWEIGHT;
            if (imc < 25.0) return IMC_CLASSIFICATIONS.NORMAL;
            if (imc < 30.0) return IMC_CLASSIFICATIONS.OVERWEIGHT;
            if (imc < 35.0) return IMC_CLASSIFICATIONS.OBESE_1;
            if (imc < 40.0) return IMC_CLASSIFICATIONS.OBESE_2;
            return IMC_CLASSIFICATIONS.OBESE_3;
        }
    },
    elderly: {
        label: "Idoso (60+)",
        badge: "Referência 60+ (OPAS)",
        shortLabel: "OPAS 60+",
        healthyMin: 22.0,
        healthyMax: 27.0,
        scaleMin: 16,
        scaleMax: 36,
        ticks: ["16", "22", "27", "36+"],
        items: [
            { item: ELDERLY_CLASSIFICATIONS.UNDERWEIGHT, widthPct: 30 },
            { item: ELDERLY_CLASSIFICATIONS.NORMAL, widthPct: 25 },
            { item: ELDERLY_CLASSIFICATIONS.OVERWEIGHT, widthPct: 45 }
        ],
        classify(imc) {
            if (imc < 22.0) return ELDERLY_CLASSIFICATIONS.UNDERWEIGHT;
            if (imc <= 27.0) return ELDERLY_CLASSIFICATIONS.NORMAL;
            return ELDERLY_CLASSIFICATIONS.OVERWEIGHT;
        }
    }
};

let currentMode = "adult";
let lastCalculation = null;

function calculateIMC(weight, height) {
    if (!weight || !height || weight <= 0 || height <= 0) {
        throw new Error("Peso e altura devem ser valores positivos");
    }
    return weight / (height * height);
}

function classifyIMC(imc, mode = currentMode) {
    const config = MODE_CONFIGS[mode] || MODE_CONFIGS.adult;
    return config.classify(imc);
}

function validateInput(weight, height) {
    if (isNaN(weight) || weight <= 0) {
        return { isValid: false, field: "weight", message: "Por favor, insira um peso válido." };
    }
    if (weight < 1 || weight > 500) {
        return { isValid: false, field: "weight", message: "O peso deve estar entre 1 e 500 kg." };
    }
    if (isNaN(height) || height <= 0) {
        return { isValid: false, field: "height", message: "Por favor, insira uma altura válida." };
    }
    if (height > 3 && height <= 300) {
        return { isValid: true, message: "", convertedHeight: height / 100 };
    }
    if (height < 0.5 || height > 3) {
        return { isValid: false, field: "height", message: "A altura deve estar entre 0.5m e 3.0m (ex: 1.75)." };
    }
    return { isValid: true, message: "", convertedHeight: height };
}

const elements = {};

function cacheElements() {
    elements.form = document.getElementById("imc-form");
    elements.weightInput = document.getElementById("weight");
    elements.heightInput = document.getElementById("height");
    elements.heightPreview = document.getElementById("height-preview");
    elements.formError = document.getElementById("form-error");
    elements.calculateButton = document.getElementById("calculate-button");
    elements.clearButton = document.getElementById("clear-button");
    elements.emptyState = document.getElementById("empty-result-state");
    elements.resultContainer = document.getElementById("result-container");
    elements.copyResultButton = document.getElementById("copy-result-button");
    elements.imcValue = document.getElementById("imc-value");
    elements.imcClassification = document.getElementById("imc-classification");
    elements.imcMarker = document.getElementById("imc-marker");
    elements.imcMarkerValue = document.getElementById("imc-marker-value");
    elements.scaleSegments = document.getElementById("scale-segments");
    elements.scaleLabels = document.getElementById("scale-labels");
    elements.healthyWeightRange = document.getElementById("healthy-weight-range");
    elements.healthyWeightDelta = document.getElementById("healthy-weight-delta");
    elements.riskTitle = document.getElementById("risk-title");
    elements.riskDescription = document.getElementById("risk-description");
    elements.classificationTable = document.getElementById("classification-table");
    elements.tableStandardLabel = document.getElementById("table-standard-label");
    elements.standardBadgeText = document.getElementById("standard-badge-text");
    elements.modeButtons = document.querySelectorAll(".mode-btn");
    elements.historySection = document.getElementById("history-section");
    elements.historyList = document.getElementById("history-list");
    elements.clearHistoryButton = document.getElementById("clear-history-button");
    elements.appTitle = document.getElementById("app-title");
    elements.subtitle = document.getElementById("subtitle");
    elements.weightLabel = document.getElementById("weight-label");
    elements.heightLabel = document.getElementById("height-label");
}

function updateConfig(config) {
    if (!config) return;
    if (elements.appTitle) elements.appTitle.textContent = config.app_title || defaultConfig.app_title;
    if (elements.subtitle) elements.subtitle.textContent = config.subtitle || defaultConfig.subtitle;
    if (elements.weightLabel) elements.weightLabel.textContent = config.weight_label || defaultConfig.weight_label;
    if (elements.heightLabel) elements.heightLabel.textContent = config.height_label || defaultConfig.height_label;
    if (elements.calculateButton) elements.calculateButton.textContent = config.calculate_button || defaultConfig.calculate_button;
}

function showInlineError(message, field) {
    if (elements.formError) {
        elements.formError.textContent = message;
        elements.formError.classList.remove("hidden");
    }
    const targetInput = field === "height" ? elements.heightInput : elements.weightInput;
    if (targetInput) {
        targetInput.classList.remove("border-slate-700/80");
        targetInput.classList.add("border-red-500");
        targetInput.focus();
    }
}

function clearInlineError() {
    if (elements.formError) {
        elements.formError.textContent = "";
        elements.formError.classList.add("hidden");
    }
    [elements.weightInput, elements.heightInput].forEach((input) => {
        if (input) {
            input.classList.remove("border-red-500");
            input.classList.add("border-slate-700/80");
        }
    });
}

function updateHeightPreview() {
    if (!elements.heightInput || !elements.heightPreview) return;
    const raw = parseFloat(elements.heightInput.value.replace(",", "."));
    if (!isNaN(raw) && raw > 3 && raw <= 300) {
        elements.heightPreview.textContent = `(= ${(raw / 100).toFixed(2).replace(".", ",")} m)`;
    } else {
        elements.heightPreview.textContent = "";
    }
}

function highlightScaleSegment(className) {
    if (!elements.scaleSegments) return;
    elements.scaleSegments.querySelectorAll("[data-class]").forEach((seg) => {
        seg.classList.toggle("opacity-40", Boolean(className) && seg.dataset.class !== className);
    });
}

function renderScaleAndTable(activeClass = null) {
    const modeConfig = MODE_CONFIGS[currentMode];

    if (elements.standardBadgeText) elements.standardBadgeText.textContent = modeConfig.badge;
    if (elements.tableStandardLabel) elements.tableStandardLabel.textContent = modeConfig.shortLabel;

    if (elements.scaleSegments) {
        elements.scaleSegments.innerHTML = modeConfig.items
            .map(
                ({ item, widthPct }) =>
                    `<div data-class="${item.class}" class="h-full ${item.barColor} transition-opacity duration-200" style="width: ${widthPct}%;" title="${item.classification} (${item.rangeLabel})"></div>`
            )
            .join("");
    }

    if (elements.scaleLabels) {
        elements.scaleLabels.innerHTML = modeConfig.ticks.map((tick) => `<span>${tick}</span>`).join("");
    }

    if (elements.classificationTable) {
        elements.classificationTable.innerHTML = modeConfig.items
            .map(({ item }) => {
                const isActive = activeClass === item.class;
                const borderStyle = isActive ? item.rowHighlight : "border-transparent hover:bg-slate-800/40";
                return `
                    <div data-class="${item.class}"
                        class="classification-row flex justify-between items-center py-2.5 px-3 rounded-xl border transition-all duration-200 ${borderStyle}">
                        <span class="font-semibold ${item.color}">${item.classification}</span>
                        <span class="text-slate-300 font-medium">${item.rangeLabel}</span>
                    </div>`;
            })
            .join("");

        elements.classificationTable.querySelectorAll(".classification-row").forEach((row) => {
            row.addEventListener("mouseenter", () => highlightScaleSegment(row.dataset.class));
            row.addEventListener("mouseleave", () => highlightScaleSegment(null));
        });
    }
}

function updateHealthyWeightBox(weight, height) {
    if (!elements.healthyWeightRange || !elements.healthyWeightDelta) return;
    const modeConfig = MODE_CONFIGS[currentMode];
    const minKg = modeConfig.healthyMin * height * height;
    const maxKg = modeConfig.healthyMax * height * height;

    elements.healthyWeightRange.textContent = `${minKg.toFixed(1).replace(".", ",")} kg – ${maxKg.toFixed(1).replace(".", ",")} kg`;

    if (weight < minKg) {
        const diff = (minKg - weight).toFixed(1).replace(".", ",");
        elements.healthyWeightDelta.textContent = `Faltam ${diff} kg para a faixa saudável`;
        elements.healthyWeightDelta.className = "text-xs font-semibold text-sky-400 sm:text-right";
    } else if (weight > maxKg) {
        const diff = (weight - maxKg).toFixed(1).replace(".", ",");
        elements.healthyWeightDelta.textContent = `Excede em ${diff} kg a faixa saudável`;
        elements.healthyWeightDelta.className = "text-xs font-semibold text-amber-400 sm:text-right";
    } else {
        elements.healthyWeightDelta.textContent = "Dentro da faixa saudável";
        elements.healthyWeightDelta.className = "text-xs font-semibold text-emerald-400 sm:text-right";
    }
}

function loadHistory() {
    try {
        const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveHistory(items) {
    try {
        localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(items));
    } catch {
        // Ignora erro de quota/privacidade do navegador
    }
}

function addHistoryEntry(entry) {
    const items = loadHistory();
    items.unshift(entry);
    saveHistory(items.slice(0, 5));
    renderHistory();
}

function renderHistory() {
    if (!elements.historySection || !elements.historyList) return;
    const items = loadHistory();

    if (!items.length) {
        elements.historySection.classList.add("hidden");
        elements.historyList.innerHTML = "";
        return;
    }

    elements.historySection.classList.remove("hidden");
    elements.historyList.innerHTML = items
        .map((item, idx) => {
            const prev = items[idx + 1];
            let deltaHtml = "";
            if (prev) {
                const diff = item.imc - prev.imc;
                if (Math.abs(diff) >= 0.05) {
                    const sign = diff > 0 ? "+" : "";
                    const deltaColor = diff > 0 ? "text-amber-400" : "text-emerald-400";
                    deltaHtml = `<span class="${deltaColor} font-semibold">(${sign}${diff.toFixed(1)})</span>`;
                }
            }
            return `
                <div class="flex items-center justify-between gap-3 py-2 px-3 rounded-xl bg-[#081023]/80 border border-slate-800/80">
                    <div>
                        <div class="font-semibold text-slate-200">
                            ${item.weight.toFixed(1)} kg • ${item.height.toFixed(2)} m
                            <span class="text-slate-500 font-normal">(${item.modeLabel})</span>
                        </div>
                        <div class="text-[11px] text-slate-500 mt-0.5">${item.dateLabel}</div>
                    </div>
                    <div class="text-right shrink-0">
                        <div class="font-bold ${item.colorClass}">${item.imc.toFixed(1)} ${deltaHtml}</div>
                        <div class="text-[11px] text-slate-400">${item.classification}</div>
                    </div>
                </div>`;
        })
        .join("");
}

function displayResult(imc, classification, meta = null) {
    if (!elements.resultContainer) return;
    const modeConfig = MODE_CONFIGS[currentMode];

    if (elements.emptyState) elements.emptyState.classList.add("hidden");
    if (elements.clearButton) elements.clearButton.classList.remove("hidden");

    elements.imcValue.textContent = imc.toFixed(1);
    elements.imcValue.className = `text-5xl font-extrabold mb-1.5 ${classification.color}`;

    elements.imcClassification.textContent = classification.classification;
    elements.imcClassification.className = `text-xl font-bold mb-6 ${classification.color}`;

    const span = modeConfig.scaleMax - modeConfig.scaleMin;
    const percent = Math.min(98, Math.max(2, ((imc - modeConfig.scaleMin) / span) * 100));
    if (elements.imcMarker) {
        elements.imcMarker.style.left = `${percent.toFixed(1)}%`;
    }
    if (elements.imcMarkerValue) {
        elements.imcMarkerValue.textContent = imc.toFixed(1);
    }

    if (meta && meta.weight && meta.height) {
        updateHealthyWeightBox(meta.weight, meta.height);
    }

    elements.riskTitle.textContent = classification.risk;
    elements.riskDescription.textContent = classification.description;

    elements.resultContainer.className = `bg-[#0F1A33]/85 backdrop-blur-md border rounded-2xl p-6 text-center shadow-xl transition-all duration-300 block animate-fadeIn ${classification.accentBorder}`;

    renderScaleAndTable(classification.class);

    if (window.particleRaysControl && classification.raysTheme) {
        window.particleRaysControl.setTheme(classification.raysTheme);
    }

    elements.resultContainer.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}

function resetCalculator() {
    clearInlineError();
    if (elements.form) elements.form.reset();
    updateHeightPreview();
    lastCalculation = null;

    if (elements.resultContainer) {
        elements.resultContainer.classList.add("hidden");
        elements.resultContainer.classList.remove("block");
    }
    if (elements.emptyState) elements.emptyState.classList.remove("hidden");
    if (elements.clearButton) elements.clearButton.classList.add("hidden");

    renderScaleAndTable(null);

    if (window.particleRaysControl) {
        window.particleRaysControl.setTheme(DEFAULT_RAYS_THEME);
    }
}

function setMode(mode) {
    if (!MODE_CONFIGS[mode] || mode === currentMode) return;
    currentMode = mode;

    elements.modeButtons.forEach((btn) => {
        const isSelected = btn.dataset.mode === mode;
        btn.className = isSelected
            ? "mode-btn px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer bg-[#16A34A] text-white"
            : "mode-btn px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer text-slate-400 hover:text-white";
    });

    if (lastCalculation) {
        const classification = classifyIMC(lastCalculation.imc, currentMode);
        displayResult(lastCalculation.imc, classification, lastCalculation);
    } else {
        renderScaleAndTable(null);
    }
}

async function copyResultSummary() {
    if (!lastCalculation || !elements.copyResultButton) return;
    const { weight, height, imc } = lastCalculation;
    const classification = classifyIMC(imc, currentMode);
    const modeLabel = MODE_CONFIGS[currentMode].label;
    const text = `IMC: ${imc.toFixed(1)} (${classification.classification}) | Peso: ${weight.toFixed(1)} kg | Altura: ${height.toFixed(2)} m | Ref: ${modeLabel}`;

    try {
        await navigator.clipboard.writeText(text);
        const original = elements.copyResultButton.textContent;
        elements.copyResultButton.textContent = "Copiado!";
        setTimeout(() => {
            if (elements.copyResultButton) elements.copyResultButton.textContent = original;
        }, 1800);
    } catch {
        showInlineError("Não foi possível copiar automaticamente neste navegador.");
    }
}

function handleFormSubmit(event) {
    event.preventDefault();
    clearInlineError();

    const rawWeight = elements.weightInput.value.replace(",", ".");
    const rawHeight = elements.heightInput.value.replace(",", ".");

    const weight = parseFloat(rawWeight);
    let height = parseFloat(rawHeight);

    const validation = validateInput(weight, height);
    if (!validation.isValid) {
        showInlineError(validation.message, validation.field);
        return;
    }

    if (validation.convertedHeight) {
        height = validation.convertedHeight;
        elements.heightInput.value = height.toFixed(2);
        updateHeightPreview();
    }

    try {
        const imc = calculateIMC(weight, height);
        const classification = classifyIMC(imc, currentMode);
        lastCalculation = { weight, height, imc };

        displayResult(imc, classification, lastCalculation);

        const nowLabel = new Date().toLocaleString("pt-BR", {
            day: "2-digit",
            month: "2-digit",
            hour: "2-digit",
            minute: "2-digit"
        });
        addHistoryEntry({
            weight,
            height,
            imc,
            classification: classification.classification,
            colorClass: classification.color,
            modeLabel: MODE_CONFIGS[currentMode].shortLabel,
            dateLabel: nowLabel
        });
    } catch (error) {
        console.error("Erro ao calcular IMC:", error);
        showInlineError("Erro ao calcular IMC. Por favor, verifique os dados informados.");
    }
}

function init() {
    cacheElements();

    if (elements.form) {
        elements.form.removeEventListener("submit", handleFormSubmit);
        elements.form.addEventListener("submit", handleFormSubmit);
    }

    [elements.weightInput, elements.heightInput].forEach((input) => {
        if (input) input.addEventListener("input", clearInlineError);
    });

    if (elements.heightInput) {
        elements.heightInput.addEventListener("input", updateHeightPreview);
    }

    if (elements.clearButton) {
        elements.clearButton.addEventListener("click", resetCalculator);
    }

    if (elements.copyResultButton) {
        elements.copyResultButton.addEventListener("click", copyResultSummary);
    }

    if (elements.clearHistoryButton) {
        elements.clearHistoryButton.addEventListener("click", () => {
            saveHistory([]);
            renderHistory();
        });
    }

    elements.modeButtons.forEach((btn) => {
        btn.addEventListener("click", () => setMode(btn.dataset.mode));
    });

    updateConfig(defaultConfig);
    renderScaleAndTable(null);
    renderHistory();

    if (window.elementSdk) {
        window.elementSdk.init({
            defaultConfig: defaultConfig,
            onConfigChange: updateConfig,
            mapToCapabilities: () => ({
                recolorables: [],
                borderables: [],
                fontEditable: undefined,
                fontSizeable: undefined
            }),
            mapToEditPanelValues: (config) => new Map([
                ["app_title", config.app_title || defaultConfig.app_title],
                ["subtitle", config.subtitle || defaultConfig.subtitle],
                ["weight_label", config.weight_label || defaultConfig.weight_label],
                ["height_label", config.height_label || defaultConfig.height_label],
                ["calculate_button", config.calculate_button || defaultConfig.calculate_button]
            ])
        });
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}

window.IMCApp = {
    defaultConfig,
    IMC_CLASSIFICATIONS,
    ELDERLY_CLASSIFICATIONS,
    calculateIMC,
    classifyIMC,
    validateInput,
    displayResult
};
