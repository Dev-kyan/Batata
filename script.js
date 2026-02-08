// ============================================
// JOGO CLICKER DE BATATA - SCRIPT PRINCIPAL
// ============================================

// Estado do jogo
const gameState = {
    potatoes: 0,
    clickPower: 1,
    perSecond: 0,
    mysteryActive: false,
    upgrades: {
        click: {
            owned: 0,
            basePrice: 10,
            priceMultiplier: 1.15,
            power: 1,
            getCurrentPrice() {
                return Math.floor(this.basePrice * Math.pow(this.priceMultiplier, this.owned));
            }
        },
        auto: {
            owned: 0,
            basePrice: 50,
            priceMultiplier: 1.15,
            power: 1,
            getCurrentPrice() {
                return Math.floor(this.basePrice * Math.pow(this.priceMultiplier, this.owned));
            }
        },
        farm: {
            owned: 0,
            basePrice: 500,
            priceMultiplier: 1.15,
            power: 10,
            getCurrentPrice() {
                return Math.floor(this.basePrice * Math.pow(this.priceMultiplier, this.owned));
            }
        },
        factory: {
            owned: 0,
            basePrice: 2500,
            priceMultiplier: 1.15,
            power: 50,
            getCurrentPrice() {
                return Math.floor(this.basePrice * Math.pow(this.priceMultiplier, this.owned));
            }
        },
        planet: {
            owned: 0,
            basePrice: 10000,
            priceMultiplier: 1.15,
            power: 200,
            getCurrentPrice() {
                return Math.floor(this.basePrice * Math.pow(this.priceMultiplier, this.owned));
            }
        },
        galaxy: {
            owned: 0,
            basePrice: 100000,
            priceMultiplier: 1.15,
            power: 1000,
            getCurrentPrice() {
                return Math.floor(this.basePrice * Math.pow(this.priceMultiplier, this.owned));
            }
        },
        universe: {
            owned: 0,
            basePrice: 1000000,
            priceMultiplier: 1.15,
            power: 5000,
            getCurrentPrice() {
                return Math.floor(this.basePrice * Math.pow(this.priceMultiplier, this.owned));
            }
        },
        dimension: {
            owned: 0,
            basePrice: 10000000,
            priceMultiplier: 1.15,
            power: 25000,
            getCurrentPrice() {
                return Math.floor(this.basePrice * Math.pow(this.priceMultiplier, this.owned));
            }
        },
        time: {
            owned: 0,
            basePrice: 100000000,
            priceMultiplier: 1.15,
            power: 100000,
            getCurrentPrice() {
                return Math.floor(this.basePrice * Math.pow(this.priceMultiplier, this.owned));
            }
        },
        god: {
            owned: 0,
            basePrice: 1000000000,
            priceMultiplier: 1.15,
            power: 500000,
            getCurrentPrice() {
                return Math.floor(this.basePrice * Math.pow(this.priceMultiplier, this.owned));
            }
        },
        infinity: {
            owned: 0,
            basePrice: 10000000000,
            priceMultiplier: 1.15,
            power: 2000000,
            getCurrentPrice() {
                return Math.floor(this.basePrice * Math.pow(this.priceMultiplier, this.owned));
            }
        },
        blackhole: {
            owned: 0,
            basePrice: 100000000000,
            priceMultiplier: 1.15,
            power: 10000000,
            getCurrentPrice() {
                return Math.floor(this.basePrice * Math.pow(this.priceMultiplier, this.owned));
            }
        },
        bigbang: {
            owned: 0,
            basePrice: 1000000000000,
            priceMultiplier: 1.15,
            power: 50000000,
            getCurrentPrice() {
                return Math.floor(this.basePrice * Math.pow(this.priceMultiplier, this.owned));
            }
        },
        omnipotent: {
            owned: 0,
            basePrice: 10000000000000,
            priceMultiplier: 1.15,
            power: 250000000,
            getCurrentPrice() {
                return Math.floor(this.basePrice * Math.pow(this.priceMultiplier, this.owned));
            }
        },
        alien: {
            owned: 0,
            basePrice: 100000000000000,
            priceMultiplier: 1.15,
            power: 1000000000,
            getCurrentPrice() {
                return Math.floor(this.basePrice * Math.pow(this.priceMultiplier, this.owned));
            }
        },
        wizard: {
            owned: 0,
            basePrice: 1000000000000000,
            priceMultiplier: 1.15,
            power: 5000000000,
            getCurrentPrice() {
                return Math.floor(this.basePrice * Math.pow(this.priceMultiplier, this.owned));
            }
        },
        dragon: {
            owned: 0,
            basePrice: 10000000000000000,
            priceMultiplier: 1.15,
            power: 25000000000,
            getCurrentPrice() {
                return Math.floor(this.basePrice * Math.pow(this.priceMultiplier, this.owned));
            }
        },
        phoenix: {
            owned: 0,
            basePrice: 100000000000000000,
            priceMultiplier: 1.15,
            power: 100000000000,
            getCurrentPrice() {
                return Math.floor(this.basePrice * Math.pow(this.priceMultiplier, this.owned));
            }
        },
        cosmic: {
            owned: 0,
            basePrice: 1000000000000000000,
            priceMultiplier: 1.15,
            power: 500000000000,
            getCurrentPrice() {
                return Math.floor(this.basePrice * Math.pow(this.priceMultiplier, this.owned));
            }
        }
    }
};

// Elementos do DOM
const elements = {
    potatoButton: document.getElementById('potatoButton'),
    clickEffect: document.getElementById('clickEffect'),
    totalPotatoes: document.getElementById('totalPotatoes'),
    perSecond: document.getElementById('perSecond'),
    perClick: document.getElementById('perClick')
};

// ============================================
// FUNÇÕES PRINCIPAIS
// ============================================

/**
 * Inicializa o jogo
 */
function initGame() {
    loadGame();
    updateUI();
    startAutoProduction();
    setupEventListeners();
    startMysteryTimer();
    
    // Salvar automaticamente a cada 5 segundos
    setInterval(saveGame, 5000);
    
    console.log('🥔 Batata Clicker iniciado!');
}

/**
 * Configura os event listeners
 */
function setupEventListeners() {
    elements.potatoButton.addEventListener('click', clickPotato);
    document.getElementById('mysteryDvd').addEventListener('click', clickMystery);
}

/**
 * Processa o clique na batata
 */
function clickPotato(event) {
    // Adiciona batatas baseado no poder de clique
    gameState.potatoes += gameState.clickPower;
    
    // Animação da batata
    elements.potatoButton.classList.add('clicked');
    setTimeout(() => {
        elements.potatoButton.classList.remove('clicked');
    }, 300);
    
    // Efeito visual do clique
    showClickEffect(event, gameState.clickPower);
    
    // Atualiza a interface
    updateUI();
}

/**
 * Mostra efeito visual do clique
 */
function showClickEffect(event, value) {
    const effect = elements.clickEffect;
    const rect = elements.potatoButton.getBoundingClientRect();
    
    // Posiciona o efeito onde foi clicado
    effect.style.left = (event.clientX - rect.left) + 'px';
    effect.style.top = (event.clientY - rect.top) + 'px';
    effect.textContent = `+${formatNumber(value)}`;
    
    // Adiciona classe para animação
    effect.classList.remove('show');
    void effect.offsetWidth; // Force reflow
    effect.classList.add('show');
    
    // Remove a classe após a animação
    setTimeout(() => {
        effect.classList.remove('show');
    }, 1000);
}

/**
 * Compra um upgrade
 */
function buyUpgrade(type) {
    const upgrade = gameState.upgrades[type];
    const price = upgrade.getCurrentPrice();
    
    // Verifica se tem batatas suficientes
    if (gameState.potatoes >= price) {
        gameState.potatoes -= price;
        upgrade.owned++;
        
        // Atualiza os poderes
        if (type === 'click') {
            gameState.clickPower = 1 + (upgrade.owned * upgrade.power);
        } else {
            calculatePerSecond();
        }
        
        // Feedback visual
        playPurchaseAnimation(type);
        
        updateUI();
        saveGame();
    }
}

/**
 * Animação de compra
 */
function playPurchaseAnimation(type) {
    const card = document.getElementById(`${type}Upgrade`);
    card.style.transform = 'scale(1.05)';
    setTimeout(() => {
        card.style.transform = '';
    }, 200);
}

/**
 * Calcula produção por segundo
 */
function calculatePerSecond() {
    let total = 0;
    
    total += gameState.upgrades.auto.owned * gameState.upgrades.auto.power;
    total += gameState.upgrades.farm.owned * gameState.upgrades.farm.power;
    total += gameState.upgrades.factory.owned * gameState.upgrades.factory.power;
    total += gameState.upgrades.planet.owned * gameState.upgrades.planet.power;
    total += gameState.upgrades.galaxy.owned * gameState.upgrades.galaxy.power;
    total += gameState.upgrades.universe.owned * gameState.upgrades.universe.power;
    total += gameState.upgrades.dimension.owned * gameState.upgrades.dimension.power;
    total += gameState.upgrades.time.owned * gameState.upgrades.time.power;
    total += gameState.upgrades.god.owned * gameState.upgrades.god.power;
    total += gameState.upgrades.infinity.owned * gameState.upgrades.infinity.power;
    total += gameState.upgrades.blackhole.owned * gameState.upgrades.blackhole.power;
    total += gameState.upgrades.bigbang.owned * gameState.upgrades.bigbang.power;
    total += gameState.upgrades.omnipotent.owned * gameState.upgrades.omnipotent.power;
    total += gameState.upgrades.alien.owned * gameState.upgrades.alien.power;
    total += gameState.upgrades.wizard.owned * gameState.upgrades.wizard.power;
    total += gameState.upgrades.dragon.owned * gameState.upgrades.dragon.power;
    total += gameState.upgrades.phoenix.owned * gameState.upgrades.phoenix.power;
    total += gameState.upgrades.cosmic.owned * gameState.upgrades.cosmic.power;
    
    gameState.perSecond = total;
}

/**
 * Inicia a produção automática
 */
function startAutoProduction() {
    setInterval(() => {
        if (gameState.perSecond > 0) {
            // Produz batatas a cada 100ms (10 vezes por segundo)
            gameState.potatoes += gameState.perSecond / 10;
            updateUI();
        }
    }, 100);
}

/**
 * Atualiza toda a interface
 */
function updateUI() {
    // Atualiza estatísticas principais
    elements.totalPotatoes.textContent = formatNumber(Math.floor(gameState.potatoes));
    elements.perSecond.textContent = formatNumber(gameState.perSecond);
    elements.perClick.textContent = formatNumber(gameState.clickPower);
    
    // Atualiza cada upgrade
    updateUpgradeUI('click');
    updateUpgradeUI('auto');
    updateUpgradeUI('farm');
    updateUpgradeUI('factory');
    updateUpgradeUI('planet');
    updateUpgradeUI('galaxy');
    updateUpgradeUI('universe');
    updateUpgradeUI('dimension');
    updateUpgradeUI('time');
    updateUpgradeUI('god');
    updateUpgradeUI('infinity');
    updateUpgradeUI('blackhole');
    updateUpgradeUI('bigbang');
    updateUpgradeUI('omnipotent');
    updateUpgradeUI('alien');
    updateUpgradeUI('wizard');
    updateUpgradeUI('dragon');
    updateUpgradeUI('phoenix');
    updateUpgradeUI('cosmic');
}

/**
 * Atualiza a UI de um upgrade específico
 */
function updateUpgradeUI(type) {
    const upgrade = gameState.upgrades[type];
    const price = upgrade.getCurrentPrice();
    const canAfford = gameState.potatoes >= price;
    
    // Atualiza preço
    document.getElementById(`${type}UpgradePrice`).textContent = formatNumber(price);
    
    // Atualiza quantidade possuída
    document.getElementById(`${type}UpgradeOwned`).textContent = formatNumber(upgrade.owned);
    
    // Atualiza botão
    const button = document.querySelector(`#${type}Upgrade .buy-button`);
    button.disabled = !canAfford;
    
    // Atualiza card
    const card = document.getElementById(`${type}Upgrade`);
    if (!canAfford) {
        card.classList.add('disabled');
    } else {
        card.classList.remove('disabled');
    }
}

/**
 * Formata números grandes
 */
function formatNumber(num) {
    if (num < 1000) return Math.floor(num).toString();
    if (num < 1000000) return (num / 1000).toFixed(1) + 'K';
    if (num < 1000000000) return (num / 1000000).toFixed(1) + 'M';
    if (num < 1000000000000) return (num / 1000000000).toFixed(1) + 'B';
    if (num < 1000000000000000) return (num / 1000000000000).toFixed(1) + 'T';
    if (num < 1000000000000000000) return (num / 1000000000000000).toFixed(1) + 'Qa';
    if (num < 1e21) return (num / 1e18).toFixed(1) + 'Qi';
    if (num < 1e24) return (num / 1e21).toFixed(1) + 'Sx';
    if (num < 1e27) return (num / 1e24).toFixed(1) + 'Sp';
    if (num < 1e30) return (num / 1e27).toFixed(1) + 'Oc';
    if (num < 1e33) return (num / 1e30).toFixed(1) + 'No';
    if (num < 1e36) return (num / 1e33).toFixed(1) + 'Dc';
    return (num / 1e36).toFixed(1) + 'Ud';
}

// ============================================
// SISTEMA DE SALVAMENTO
// ============================================

/**
 * Salva o progresso do jogo
 */
function saveGame() {
    const saveData = {
        potatoes: gameState.potatoes,
        clickPower: gameState.clickPower,
        perSecond: gameState.perSecond,
        upgrades: {
            click: { owned: gameState.upgrades.click.owned },
            auto: { owned: gameState.upgrades.auto.owned },
            farm: { owned: gameState.upgrades.farm.owned },
            factory: { owned: gameState.upgrades.factory.owned },
            planet: { owned: gameState.upgrades.planet.owned }
        },
        timestamp: Date.now()
    };
    
    localStorage.setItem('potatoClickerSave', JSON.stringify(saveData));
}

/**
 * Carrega o progresso do jogo
 */
function loadGame() {
    const savedData = localStorage.getItem('potatoClickerSave');
    
    if (savedData) {
        try {
            const data = JSON.parse(savedData);
            
            // Restaura valores
            gameState.potatoes = data.potatoes || 0;
            gameState.clickPower = data.clickPower || 1;
            gameState.perSecond = data.perSecond || 0;
            
            // Restaura upgrades
            if (data.upgrades) {
                Object.keys(data.upgrades).forEach(key => {
                    if (gameState.upgrades[key]) {
                        gameState.upgrades[key].owned = data.upgrades[key].owned || 0;
                    }
                });
            }
            
            // Recalcula produção
            calculatePerSecond();
            
            // Calcula batatas produzidas enquanto estava offline
            if (data.timestamp) {
                const offlineTime = Date.now() - data.timestamp;
                const offlineSeconds = Math.floor(offlineTime / 1000);
                const offlinePotatoes = gameState.perSecond * offlineSeconds;
                
                if (offlinePotatoes > 0) {
                    gameState.potatoes += offlinePotatoes;
                    showOfflineProduction(offlinePotatoes, offlineSeconds);
                }
            }
            
            console.log('✅ Progresso carregado com sucesso!');
        } catch (error) {
            console.error('❌ Erro ao carregar progresso:', error);
        }
    } else {
        console.log('🆕 Novo jogo iniciado!');
    }
}

/**
 * Mostra produção offline
 */
function showOfflineProduction(potatoes, seconds) {
    if (seconds > 60) {
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        
        let timeText = '';
        if (hours > 0) {
            timeText = `${hours}h ${minutes % 60}m`;
        } else {
            timeText = `${minutes}m`;
        }
        
        console.log(`🥔 Você ganhou ${formatNumber(potatoes)} batatas enquanto estava offline! (${timeText})`);
    }
}

/**
 * Reseta o jogo completamente
 */
function resetGame() {
    if (confirm('Tem certeza que deseja resetar todo o progresso?')) {
        // Zera tudo
        gameState.potatoes = 0;
        gameState.clickPower = 1;
        gameState.perSecond = 0;
        gameState.mysteryActive = false;
        
        // Zera todos os upgrades
        Object.keys(gameState.upgrades).forEach(key => {
            gameState.upgrades[key].owned = 0;
        });
        
        // Remove do localStorage
        localStorage.removeItem('potatoClickerSave');
        
        // Atualiza a interface
        updateUI();
        
        console.log('🔄 Jogo resetado!');
    }
}

// ============================================
// INICIALIZAÇÃO
// ============================================

// Inicia o jogo quando a página carregar
window.addEventListener('DOMContentLoaded', initGame);

// Salva antes de fechar a página
window.addEventListener('beforeunload', saveGame);

// Torna a função de reset global para debug
window.resetGame = resetGame;

// ============================================
// SISTEMA DE MISTÉRIO DVD
// ============================================

const questions = [
    // Perguntas de matemática
    { q: "Quanto é 8 × 7?", a: "56", options: ["56", "54", "63", "49"] },
    { q: "Quanto é 12 + 15?", a: "27", options: ["27", "25", "30", "28"] },
    { q: "Quanto é 9 × 6?", a: "54", options: ["54", "48", "56", "63"] },
    { q: "Quanto é 100 - 37?", a: "63", options: ["63", "73", "67", "57"] },
    { q: "Quanto é 15 × 4?", a: "60", options: ["60", "55", "65", "50"] },
    { q: "Quanto é 144 ÷ 12?", a: "12", options: ["12", "14", "10", "16"] },
    { q: "Quanto é 7 × 8?", a: "56", options: ["56", "54", "48", "64"] },
    { q: "Quanto é 25 + 38?", a: "63", options: ["63", "73", "53", "68"] },
    
    // Perguntas de história
    { q: "Em que ano o Brasil foi descoberto?", a: "1500", options: ["1500", "1492", "1600", "1450"] },
    { q: "Quem descobriu o Brasil?", a: "Pedro Álvares Cabral", options: ["Pedro Álvares Cabral", "Cristóvão Colombo", "Vasco da Gama", "Fernand de Magalhães"] },
    { q: "Qual foi a primeira capital do Brasil?", a: "Salvador", options: ["Salvador", "Rio de Janeiro", "São Paulo", "Brasília"] },
    { q: "Em que ano o Brasil se tornou independente?", a: "1822", options: ["1822", "1889", "1500", "1808"] },
    { q: "Quem proclamou a independência do Brasil?", a: "Dom Pedro I", options: ["Dom Pedro I", "Dom Pedro II", "Tiradentes", "Getúlio Vargas"] },
    { q: "Em que ano acabou a escravidão no Brasil?", a: "1888", options: ["1888", "1822", "1889", "1850"] },
    { q: "Quem foi o primeiro presidente do Brasil?", a: "Deodoro da Fonseca", options: ["Deodoro da Fonseca", "Floriano Peixoto", "Getúlio Vargas", "Juscelino Kubitschek"] },
    { q: "Em que ano foi inaugurada Brasília?", a: "1960", options: ["1960", "1950", "1970", "1945"] },
    { q: "Quem pintou a Mona Lisa?", a: "Leonardo da Vinci", options: ["Leonardo da Vinci", "Michelangelo", "Rafael", "Donatello"] },
    { q: "Em que ano começou a Segunda Guerra Mundial?", a: "1939", options: ["1939", "1914", "1945", "1941"] },
    { q: "Qual país construiu a Grande Muralha?", a: "China", options: ["China", "Japão", "Coréia", "Índia"] },
    { q: "Quem foi o primeiro homem a pisar na Lua?", a: "Neil Armstrong", options: ["Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "Alan Shepard"] }
];

let mysteryDvd = null;
let mysteryX = 0;
let mysteryY = 0;
let mysterySpeedX = 2;
let mysterySpeedY = 2;
let mysteryAnimationFrame = null;
let currentQuestion = null;

function startMysteryTimer() {
    setInterval(() => {
        if (!gameState.mysteryActive && Math.random() < 0.10) {
            showMystery();
        }
    }, 60000); // Verifica a cada 1 minuto com 10% de chance
}

function showMystery() {
    gameState.mysteryActive = true;
    mysteryDvd = document.getElementById('mysteryDvd');
    mysteryDvd.style.display = 'block';
    
    // Posição inicial aleatória
    mysteryX = Math.random() * (window.innerWidth - 200);
    mysteryY = Math.random() * (window.innerHeight - 200);
    
    // Velocidade reduzida
    mysterySpeedX = (Math.random() > 0.5 ? 1 : -1) * (0.5 + Math.random() * 0.5);
    mysterySpeedY = (Math.random() > 0.5 ? 1 : -1) * (0.5 + Math.random() * 0.5);
    
    animateMystery();
}

function animateMystery() {
    if (!gameState.mysteryActive) return;
    
    mysteryX += mysterySpeedX;
    mysteryY += mysterySpeedY;
    
    const maxX = window.innerWidth - 200;
    const maxY = window.innerHeight - 200;
    
    // Bate nas bordas
    if (mysteryX <= 0 || mysteryX >= maxX) {
        mysterySpeedX *= -1;
        mysteryX = Math.max(0, Math.min(mysteryX, maxX));
    }
    if (mysteryY <= 0 || mysteryY >= maxY) {
        mysterySpeedY *= -1;
        mysteryY = Math.max(0, Math.min(mysteryY, maxY));
    }
    
    mysteryDvd.style.left = mysteryX + 'px';
    mysteryDvd.style.top = mysteryY + 'px';
    
    mysteryAnimationFrame = requestAnimationFrame(animateMystery);
}

function clickMystery() {
    if (!gameState.mysteryActive) return;
    
    cancelAnimationFrame(mysteryAnimationFrame);
    mysteryDvd.style.display = 'none';
    
    // Seleciona uma pergunta aleatória
    currentQuestion = questions[Math.floor(Math.random() * questions.length)];
    
    // Embaralha as opções
    const shuffledOptions = [...currentQuestion.options].sort(() => Math.random() - 0.5);
    
    // Mostra o modal com a pergunta
    document.getElementById('mysteryQuestion').textContent = currentQuestion.q;
    
    const buttonsContainer = document.getElementById('mysteryButtons');
    buttonsContainer.innerHTML = '';
    
    shuffledOptions.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'mystery-btn';
        btn.textContent = option;
        btn.onclick = () => answerMystery(option);
        buttonsContainer.appendChild(btn);
    });
    
    document.getElementById('mysteryModal').style.display = 'flex';
}

function answerMystery(answer) {
    document.getElementById('mysteryModal').style.display = 'none';
    
    if (answer === currentQuestion.a) {
        // Dobra o dinheiro (adiciona o valor atual)
        gameState.potatoes *= 2;
        updateUI();
        saveGame();
    }
    
    gameState.mysteryActive = false;
}

window.answerMystery = answerMystery;

// Função para abrir/fechar loja
function toggleShop() {
    const shop = document.getElementById('shop');
    shop.classList.toggle('open');
}

window.toggleShop = toggleShop;