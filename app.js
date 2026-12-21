// Configurações padrão da aplicação
const defaultConfig = {
    app_title: "Calculadora de IMC",
    subtitle: "Calcule seu Índice de Massa Corporal e conheça sua classificação",
    weight_label: "Peso (kg)",
    height_label: "Altura (m ou cm)",
    calculate_button: "Calcular IMC"
};

// Classificações do IMC segundo a Organização Mundial da Saúde (OMS)
const IMC_CLASSIFICATIONS = {
    UNDERWEIGHT: {
        min: 0,
        max: 18.5,
        classification: "Abaixo do peso",
        class: "underweight",
        risk: "Risco Baixo (Possível desnutrição)",
        description: "Pode indicar desnutrição ou outros problemas de saúde. Recomenda-se consultar um profissional de saúde para avaliação nutricional.",
        color: "text-sky-400",
        accentBorder: "border-sky-500/40 shadow-[0_0_28px_rgba(56,189,248,0.12)]",
        rowHighlight: "bg-sky-500/10 border-sky-500/35"
    },
    NORMAL: {
        min: 18.5,
        max: 24.9,
        classification: "Peso normal",
        class: "normal",
        risk: "Risco Normal (Saudável)",
        description: "Parabéns! Seu peso está dentro da faixa considerada saudável. Mantenha uma alimentação equilibrada e pratique exercícios regularmente.",
        color: "text-emerald-400",
        accentBorder: "border-emerald-500/40 shadow-[0_0_28px_rgba(16,185,129,0.12)]",
        rowHighlight: "bg-emerald-500/10 border-emerald-500/35"
    },
    OVERWEIGHT: {
        min: 25.0,
        max: 29.9,
        classification: "Sobrepeso",
        class: "overweight",
        risk: "Risco Elevado",
        description: "Indica excesso de peso. Recomenda-se adotar hábitos alimentares mais saudáveis e aumentar a atividade física para prevenir complicações.",
        color: "text-yellow-400",
        accentBorder: "border-yellow-500/40 shadow-[0_0_28px_rgba(250,204,21,0.12)]",
        rowHighlight: "bg-yellow-500/10 border-yellow-500/35"
    },
    OBESE_1: {
        min: 30.0,
        max: 34.9,
        classification: "Obesidade Grau I",
        class: "obese-1",
        risk: "Risco Alto",
        description: "Obesidade moderada. É importante buscar orientação médica e nutricional para um plano de emagrecimento seguro e eficaz.",
        color: "text-orange-400",
        accentBorder: "border-orange-500/40 shadow-[0_0_28px_rgba(251,146,60,0.12)]",
        rowHighlight: "bg-orange-500/10 border-orange-500/35"
    },
    OBESE_2: {
        min: 35.0,
        max: 39.9,
        classification: "Obesidade Grau II",
        class: "obese-2",
        risk: "Risco Muito Alto",
        description: "Obesidade severa. Necessário acompanhamento médico urgente para prevenir complicações cardiovasculares e metabólicas.",
        color: "text-red-400",
        accentBorder: "border-red-500/40 shadow-[0_0_28px_rgba(248,113,113,0.12)]",
        rowHighlight: "bg-red-500/10 border-red-500/35"
    },
    OBESE_3: {
        min: 40.0,
        max: Infinity,
        classification: "Obesidade Grau III",
        class: "obese-3",
        risk: "Risco Extremo (Mórbido)",
        description: "Obesidade mórbida. Requer intervenção médica imediata. Considere tratamentos especializados e possíveis procedimentos cirúrgicos.",
        color: "text-red-500",
        accentBorder: "border-red-600/40 shadow-[0_0_28px_rgba(220,38,38,0.14)]",
        rowHighlight: "bg-red-600/10 border-red-500/35"
    }
};

/**
 * Calcula o IMC (Índice de Massa Corporal)
 * @param {number} weight - Peso em kg
 * @param {number} height - Altura em metros
 * @returns {number} Valor do IMC
 */
function calculateIMC(weight, height) {
    if (!weight || !height || weight <= 0 || height <= 0) {
        throw new Error('Peso e altura devem ser valores positivos');
    }
    return weight / (height * height);
}

/**
 * Classifica o IMC de acordo com os padrões contínuos da OMS
 * @param {number} imc - Valor do IMC
 * @returns {Object} Objeto com classificação, risco e descrição
 */
function classifyIMC(imc) {
    if (imc < 18.5) {
        return IMC_CLASSIFICATIONS.UNDERWEIGHT;
    } else if (imc < 25.0) {
        return IMC_CLASSIFICATIONS.NORMAL;
    } else if (imc < 30.0) {
        return IMC_CLASSIFICATIONS.OVERWEIGHT;
    } else if (imc < 35.0) {
        return IMC_CLASSIFICATIONS.OBESE_1;
    } else if (imc < 40.0) {
        return IMC_CLASSIFICATIONS.OBESE_2;
    } else {
        return IMC_CLASSIFICATIONS.OBESE_3;
    }
}

/**
 * Valida e normaliza os dados de entrada
 * @param {number} weight - Peso em kg
 * @param {number} height - Altura em metros ou cm
 * @returns {Object}
 */
function validateInput(weight, height) {
    if (isNaN(weight) || weight <= 0) {
        return { isValid: false, field: 'weight', message: 'Por favor, insira um peso válido.' };
    }
    if (weight < 1 || weight > 500) {
        return { isValid: false, field: 'weight', message: 'O peso deve estar entre 1 e 500 kg.' };
    }
    if (isNaN(height) || height <= 0) {
        return { isValid: false, field: 'height', message: 'Por favor, insira uma altura válida.' };
    }

    // Se o usuário digitou em centímetros (ex: 175 ao invés de 1.75)
    if (height > 3 && height <= 300) {
        return { isValid: true, message: '', convertedHeight: height / 100 };
    }

    if (height < 0.5 || height > 3) {
        return { isValid: false, field: 'height', message: 'A altura deve estar entre 0.5m e 3.0m (ex: 1.75).' };
    }

    return { isValid: true, message: '', convertedHeight: height };
}

// Elementos DOM
const elements = {};

function cacheElements() {
    elements.form = document.getElementById('imc-form');
    elements.weightInput = document.getElementById('weight');
    elements.heightInput = document.getElementById('height');
    elements.formError = document.getElementById('form-error');
    elements.calculateButton = document.getElementById('calculate-button');
    elements.resultContainer = document.getElementById('result-container');
    elements.imcValue = document.getElementById('imc-value');
    elements.imcClassification = document.getElementById('imc-classification');
    elements.imcMarker = document.getElementById('imc-marker');
    elements.riskTitle = document.getElementById('risk-title');
    elements.riskDescription = document.getElementById('risk-description');
    elements.classificationRows = document.querySelectorAll('.classification-row');
    elements.appTitle = document.getElementById('app-title');
    elements.subtitle = document.getElementById('subtitle');
    elements.weightLabel = document.getElementById('weight-label');
    elements.heightLabel = document.getElementById('height-label');
}

function showInlineError(message, field) {
    if (elements.formError) {
        elements.formError.textContent = message;
        elements.formError.classList.remove('hidden');
    }
    const targetInput = field === 'height' ? elements.heightInput : elements.weightInput;
    if (targetInput) {
        targetInput.classList.remove('border-slate-700/80');
        targetInput.classList.add('border-red-500');
        targetInput.focus();
    }
}

function clearInlineError() {
    if (elements.formError) {
        elements.formError.textContent = '';
        elements.formError.classList.add('hidden');
    }
    [elements.weightInput, elements.heightInput].forEach((input) => {
        if (input) {
            input.classList.remove('border-red-500');
            input.classList.add('border-slate-700/80');
        }
    });
}

/**
 * Atualiza os textos da interface
 */
function updateConfig(config) {
    if (!config) return;
    if (elements.appTitle) elements.appTitle.textContent = config.app_title || defaultConfig.app_title;
    if (elements.subtitle) elements.subtitle.textContent = config.subtitle || defaultConfig.subtitle;
    if (elements.weightLabel) elements.weightLabel.textContent = config.weight_label || defaultConfig.weight_label;
    if (elements.heightLabel) elements.heightLabel.textContent = config.height_label || defaultConfig.height_label;
    if (elements.calculateButton) elements.calculateButton.textContent = config.calculate_button || defaultConfig.calculate_button;
}

/**
 * Exibe o resultado do cálculo de IMC
 */
function displayResult(imc, classification) {
    if (!elements.resultContainer) return;

    // Atualizar valor do IMC
    elements.imcValue.textContent = imc.toFixed(1);
    elements.imcValue.className = `text-5xl font-extrabold mb-2 ${classification.color}`;

    // Atualizar classificação
    elements.imcClassification.textContent = classification.classification;
    elements.imcClassification.className = `text-xl font-bold mb-6 ${classification.color}`;

    // Atualizar posição do marcador na barra contínua (escala 14 a 44)
    if (elements.imcMarker) {
        const percent = Math.min(98, Math.max(2, ((imc - 14) / 30) * 100));
        elements.imcMarker.style.left = `${percent.toFixed(1)}%`;
    }

    // Atualizar informações de risco
    elements.riskTitle.textContent = classification.risk;
    elements.riskDescription.textContent = classification.description;

    // Destaque Figura-Fundo no card de resultado
    elements.resultContainer.className = `bg-[#0F1A33] border rounded-2xl p-6 text-center shadow-xl transition-all duration-300 block animate-fadeIn ${classification.accentBorder}`;

    // Destaque dinâmico na Tabela de Classificação (Semelhança e Região Comum)
    if (elements.classificationRows) {
        elements.classificationRows.forEach((row) => {
            row.className = 'classification-row flex justify-between items-center py-2.5 px-3 rounded-xl border border-transparent transition-all duration-200';
            if (row.dataset.class === classification.class) {
                row.className = `classification-row flex justify-between items-center py-2.5 px-3 rounded-xl border transition-all duration-200 ${classification.rowHighlight}`;
            }
        });
    }

    // Rolagem suave até o resultado
    elements.resultContainer.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
    });
}

/**
 * Processa a submissão do formulário
 */
function handleFormSubmit(event) {
    event.preventDefault();
    clearInlineError();

    const rawWeight = elements.weightInput.value.replace(',', '.');
    const rawHeight = elements.heightInput.value.replace(',', '.');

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
    }

    try {
        const imc = calculateIMC(weight, height);
        const classification = classifyIMC(imc);
        displayResult(imc, classification);
    } catch (error) {
        console.error('Erro ao calcular IMC:', error);
        showInlineError('Erro ao calcular IMC. Por favor, verifique os dados informados.');
    }
}

/**
 * Inicialização
 */
function init() {
    cacheElements();

    if (elements.form) {
        elements.form.removeEventListener('submit', handleFormSubmit);
        elements.form.addEventListener('submit', handleFormSubmit);
    }

    [elements.weightInput, elements.heightInput].forEach((input) => {
        if (input) {
            input.addEventListener('input', clearInlineError);
        }
    });

    updateConfig(defaultConfig);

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

// Iniciar quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Expor utilitários globalmente caso necessário
window.IMCApp = {
    defaultConfig,
    IMC_CLASSIFICATIONS,
    calculateIMC,
    classifyIMC,
    validateInput,
    displayResult
};
