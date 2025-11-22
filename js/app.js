// Estado Global da Aplicação
const AppState = {
    modalClienteData: null,
    pickupClienteData: null,
    sistemaData: null,
    modalClienteWorkbook: null,
    pickupClienteWorkbook: null,
    sistemaWorkbook: null,
    configColunas: {
        modal: { house: '', aereo: '', maritimo: '' },
        pickup: { house: '', valor: '' },
        sistema: { house: '', aereo: '', maritimo: '' }
    },
    modaisAtivos: {
        aereo: true,
        maritimo: true
    },
    consolidado: {
        aereo: {},
        maritimo: {}
    },
    comparacao: {
        aereo: [],
        maritimo: []
    }
};

// ============================================
// INICIALIZAÇÃO
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    setupUploadHandlers();
    setupTabHandlers();
    setupProcessButton();
    setupDownloadButton();
    setupResetButton();
}

// ============================================
// HANDLERS DE UPLOAD
// ============================================

function setupUploadHandlers() {
    // Upload Modal Cliente
    setupFileUpload('dropzoneModalCliente', 'fileModalCliente', 'statusModalCliente', handleModalClienteFile);
    
    // Upload Pickup Cliente
    setupFileUpload('dropzonePickupCliente', 'filePickupCliente', 'statusPickupCliente', handlePickupClienteFile);
    
    // Upload Sistema
    setupFileUpload('dropzoneSistema', 'fileSistema', 'statusSistema', handleSistemaFile);
}

function setupFileUpload(dropzoneId, inputId, statusId, callback) {
    const dropzone = document.getElementById(dropzoneId);
    const input = document.getElementById(inputId);
    const status = document.getElementById(statusId);

    // Click para abrir seletor
    dropzone.addEventListener('click', () => input.click());

    // Drag & Drop
    dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
    });

    dropzone.addEventListener('dragleave', () => {
        dropzone.classList.remove('dragover');
    });

    dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        const file = e.dataTransfer.files[0];
        if (file) handleFile(file, status, callback);
    });

    // Input change
    input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleFile(file, status, callback);
    });
}

function handleFile(file, statusElement, callback) {
    // Validar tipo de arquivo
    const validTypes = [
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/vnd.ms-excel',
        'text/csv'
    ];
    
    if (!validTypes.includes(file.type) && !file.name.match(/\.(xlsx|xls|csv)$/i)) {
        alert('Por favor, selecione um arquivo Excel (.xlsx, .xls) ou CSV.');
        return;
    }

    // Mostrar status de sucesso
    statusElement.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <strong>${file.name}</strong> carregado!
    `;
    statusElement.classList.add('success');

    // Ler arquivo
    const reader = new FileReader();
    reader.onload = (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        callback(workbook, file.name);
        checkAllFilesLoaded();
    };
    reader.readAsArrayBuffer(file);
}

function handleModalClienteFile(workbook, filename) {
    AppState.modalClienteWorkbook = workbook;
    AppState.modalClienteData = extractSheetData(workbook);
    console.log('📄 Planilha Modal Cliente carregada:', filename);
}

function handlePickupClienteFile(workbook, filename) {
    AppState.pickupClienteWorkbook = workbook;
    AppState.pickupClienteData = extractSheetData(workbook);
    console.log('🚚 Planilha Pickup Cliente carregada:', filename);
}

function handleSistemaFile(workbook, filename) {
    AppState.sistemaWorkbook = workbook;
    AppState.sistemaData = extractSheetData(workbook);
    console.log('💾 Planilha Sistema carregada:', filename);
}

function extractSheetData(workbook) {
    const firstSheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[firstSheetName];
    return XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: '' });
}

// ============================================
// CONFIGURAÇÃO DE COLUNAS
// ============================================

function checkAllFilesLoaded() {
    if (AppState.modalClienteData && AppState.pickupClienteData && AppState.sistemaData) {
        showConfigSection();
    }
}

function showConfigSection() {
    const configSection = document.getElementById('configSection');
    configSection.style.display = 'block';
    
    // Preencher selects com headers de cada planilha
    populateConfigSelects();
    
    // Tentar detectar colunas automaticamente
    autoDetectColumns();
    
    // Scroll suave para config
    configSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function populateConfigSelects() {
    // Modal Cliente
    const modalHeaders = AppState.modalClienteData[0];
    populateSelect('colModalHouse', modalHeaders);
    populateSelect('colModalAereo', modalHeaders);
    populateSelect('colModalMaritimo', modalHeaders);
    
    // Pickup Cliente
    const pickupHeaders = AppState.pickupClienteData[0];
    populateSelect('colPickupHouse', pickupHeaders);
    populateSelect('colPickupValor', pickupHeaders);
    
    // Sistema
    const sistemaHeaders = AppState.sistemaData[0];
    populateSelect('colSistemaHouse', sistemaHeaders);
    populateSelect('colSistemaAereo', sistemaHeaders);
    populateSelect('colSistemaMaritimo', sistemaHeaders);
}

function populateSelect(selectId, headers) {
    const select = document.getElementById(selectId);
    select.innerHTML = '<option value="">Selecione...</option>';
    
    headers.forEach((header, index) => {
        const option = document.createElement('option');
        option.value = index;
        option.textContent = header || `Coluna ${index + 1}`;
        select.appendChild(option);
    });
}

function autoDetectColumns() {
    const patterns = {
        house: /house|hawb|número|numero|código|codigo/i,
        aereo: /aer[eé]o|air|avião|aviao/i,
        maritimo: /mar[ií]timo|sea|navio|ocean/i,
        pickup: /pickup|coleta|pick-up|pick up|valor/i
    };

    // Auto-detect Modal Cliente
    const modalHeaders = AppState.modalClienteData[0];
    modalHeaders.forEach((header, index) => {
        const headerStr = String(header).toLowerCase();
        if (patterns.house.test(headerStr)) {
            document.getElementById('colModalHouse').value = index;
        }
        if (patterns.aereo.test(headerStr)) {
            document.getElementById('colModalAereo').value = index;
        }
        if (patterns.maritimo.test(headerStr)) {
            document.getElementById('colModalMaritimo').value = index;
        }
    });

    // Auto-detect Pickup Cliente
    const pickupHeaders = AppState.pickupClienteData[0];
    pickupHeaders.forEach((header, index) => {
        const headerStr = String(header).toLowerCase();
        if (patterns.house.test(headerStr)) {
            document.getElementById('colPickupHouse').value = index;
        }
        if (patterns.pickup.test(headerStr)) {
            document.getElementById('colPickupValor').value = index;
        }
    });

    // Auto-detect Sistema
    const sistemaHeaders = AppState.sistemaData[0];
    sistemaHeaders.forEach((header, index) => {
        const headerStr = String(header).toLowerCase();
        if (patterns.house.test(headerStr)) {
            document.getElementById('colSistemaHouse').value = index;
        }
        if (patterns.aereo.test(headerStr)) {
            document.getElementById('colSistemaAereo').value = index;
        }
        if (patterns.maritimo.test(headerStr)) {
            document.getElementById('colSistemaMaritimo').value = index;
        }
    });
}

// ============================================
// PROCESSAMENTO
// ============================================

function setupProcessButton() {
    document.getElementById('btnProcessar').addEventListener('click', processarPlanilhas);
}

function processarPlanilhas() {
    // Obter seleção de modais
    AppState.modaisAtivos = {
        aereo: document.getElementById('checkAereo').checked,
        maritimo: document.getElementById('checkMaritimo').checked
    };

    // Validar se pelo menos um modal foi selecionado
    if (!AppState.modaisAtivos.aereo && !AppState.modaisAtivos.maritimo) {
        alert('Por favor, selecione pelo menos um modal (Aéreo ou Marítimo) para processar!');
        return;
    }

    // Obter configuração de colunas
    AppState.configColunas = {
        modal: {
            house: parseInt(document.getElementById('colModalHouse').value),
            aereo: parseInt(document.getElementById('colModalAereo').value),
            maritimo: parseInt(document.getElementById('colModalMaritimo').value)
        },
        pickup: {
            house: parseInt(document.getElementById('colPickupHouse').value),
            valor: parseInt(document.getElementById('colPickupValor').value)
        },
        sistema: {
            house: parseInt(document.getElementById('colSistemaHouse').value),
            aereo: parseInt(document.getElementById('colSistemaAereo').value),
            maritimo: parseInt(document.getElementById('colSistemaMaritimo').value)
        }
    };

    // Validar seleção
    if (isNaN(AppState.configColunas.modal.house) || 
        isNaN(AppState.configColunas.pickup.house) || 
        isNaN(AppState.configColunas.sistema.house)) {
        alert('Por favor, selecione pelo menos a coluna House em todas as planilhas!');
        return;
    }

    // Mostrar loading
    showLoading(true);

    // Processar com pequeno delay para UI atualizar
    setTimeout(() => {
        try {
            // Etapa 1: Consolidar planilhas do cliente (Modal + Pickup)
            consolidarPlanilhasCliente();
            
            // Etapa 2: Comparar com sistema
            compararComSistema();
            
            // Mostrar resultados
            showConsolidationSection();
            showComparisonSection();
            
            // Scroll suave para resultados
            document.getElementById('consolidationSection').scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        } catch (error) {
            console.error('Erro ao processar planilhas:', error);
            alert('Erro ao processar planilhas. Verifique o formato dos dados e tente novamente.\n\nDetalhes: ' + error.message);
        } finally {
            showLoading(false);
        }
    }, 100);
}

// ============================================
// CONSOLIDAÇÃO - CLIENTE (MODAL + PICKUP)
// ============================================

function consolidarPlanilhasCliente() {
    console.log('🔄 Iniciando consolidação das planilhas do cliente...');
    
    const { modal, pickup } = AppState.configColunas;
    const modalData = AppState.modalClienteData;
    const pickupData = AppState.pickupClienteData;
    
    // PASSO 1: Processar e somar houses duplicados na planilha Modal
    const modalConsolidado = {};
    
    for (let i = 1; i < modalData.length; i++) {
        const row = modalData[i];
        const houseCode = String(row[modal.house] || '').trim();
        
        if (!houseCode) continue;
        
        const valorAereo = parseFloat(row[modal.aereo]) || 0;
        const valorMaritimo = parseFloat(row[modal.maritimo]) || 0;

        if (!modalConsolidado[houseCode]) {
            modalConsolidado[houseCode] = {
                house: houseCode,
                aereo: 0,
                maritimo: 0,
                ocorrenciasModal: 0
            };
        }
        
        modalConsolidado[houseCode].aereo += valorAereo;
        modalConsolidado[houseCode].maritimo += valorMaritimo;
        modalConsolidado[houseCode].ocorrenciasModal++;
    }

    // PASSO 2: Processar e somar houses duplicados na planilha Pickup
    const pickupConsolidado = {};
    
    for (let i = 1; i < pickupData.length; i++) {
        const row = pickupData[i];
        const houseCode = String(row[pickup.house] || '').trim();
        
        if (!houseCode) continue;
        
        const valorPickup = parseFloat(row[pickup.valor]) || 0;

        if (!pickupConsolidado[houseCode]) {
            pickupConsolidado[houseCode] = {
                house: houseCode,
                pickup: 0,
                ocorrenciasPickup: 0
            };
        }
        
        pickupConsolidado[houseCode].pickup += valorPickup;
        pickupConsolidado[houseCode].ocorrenciasPickup++;
    }

    // PASSO 3: Combinar Modal + Pickup por House
    const consolidadoAereo = {};
    const consolidadoMaritimo = {};

    // Processar houses do Modal
    Object.values(modalConsolidado).forEach(modalItem => {
        const houseCode = modalItem.house;
        const pickupItem = pickupConsolidado[houseCode] || { pickup: 0, ocorrenciasPickup: 0 };

        // Consolidar Aéreo (apenas se modal aéreo estiver ativo)
        if (AppState.modaisAtivos.aereo && (modalItem.aereo > 0 || pickupItem.pickup > 0)) {
            consolidadoAereo[houseCode] = {
                house: houseCode,
                valorModal: modalItem.aereo,
                valorPickup: pickupItem.pickup,
                totalConsolidado: modalItem.aereo + pickupItem.pickup,
                ocorrenciasModal: modalItem.ocorrenciasModal,
                ocorrenciasPickup: pickupItem.ocorrenciasPickup
            };
        }

        // Consolidar Marítimo (apenas se modal marítimo estiver ativo)
        if (AppState.modaisAtivos.maritimo && (modalItem.maritimo > 0 || pickupItem.pickup > 0)) {
            consolidadoMaritimo[houseCode] = {
                house: houseCode,
                valorModal: modalItem.maritimo,
                valorPickup: pickupItem.pickup,
                totalConsolidado: modalItem.maritimo + pickupItem.pickup,
                ocorrenciasModal: modalItem.ocorrenciasModal,
                ocorrenciasPickup: pickupItem.ocorrenciasPickup
            };
        }
    });

    // PASSO 4: Verificar se há houses no Pickup que não estão no Modal
    Object.keys(pickupConsolidado).forEach(houseCode => {
        if (!modalConsolidado[houseCode] && pickupConsolidado[houseCode].pickup > 0) {
            console.warn(`⚠️ House ${houseCode} existe no Pickup mas não no Modal`);
            
            // Adicionar apenas com pickup (modal = 0) - apenas se modal aéreo estiver ativo
            if (AppState.modaisAtivos.aereo && !consolidadoAereo[houseCode]) {
                consolidadoAereo[houseCode] = {
                    house: houseCode,
                    valorModal: 0,
                    valorPickup: pickupConsolidado[houseCode].pickup,
                    totalConsolidado: pickupConsolidado[houseCode].pickup,
                    ocorrenciasModal: 0,
                    ocorrenciasPickup: pickupConsolidado[houseCode].ocorrenciasPickup
                };
            }
        }
    });

    // Salvar no estado
    AppState.consolidado.aereo = consolidadoAereo;
    AppState.consolidado.maritimo = consolidadoMaritimo;

    console.log('✅ Consolidação concluída:', {
        aereo: Object.keys(consolidadoAereo).length + ' houses',
        maritimo: Object.keys(consolidadoMaritimo).length + ' houses'
    });
}

// ============================================
// COMPARAÇÃO COM SISTEMA
// ============================================

function compararComSistema() {
    console.log('🔄 Iniciando comparação com sistema...');
    
    const { sistema } = AppState.configColunas;
    const dataSistema = AppState.sistemaData;
    
    // Criar índice da planilha do sistema
    const sistemaIndex = {};
    for (let i = 1; i < dataSistema.length; i++) {
        const row = dataSistema[i];
        const houseCode = String(row[sistema.house] || '').trim();
        if (houseCode) {
            sistemaIndex[houseCode] = {
                aereo: parseFloat(row[sistema.aereo]) || 0,
                maritimo: parseFloat(row[sistema.maritimo]) || 0
            };
        }
    }

    // Comparar Aéreo (apenas se estiver ativo)
    const comparacaoAereo = [];
    if (AppState.modaisAtivos.aereo) {
        Object.values(AppState.consolidado.aereo).forEach(clienteItem => {
        const sistemaItem = sistemaIndex[clienteItem.house];
        const valorSistema = sistemaItem ? sistemaItem.aereo : 0;
        const diferenca = clienteItem.totalConsolidado - valorSistema;
        const percentual = valorSistema > 0 
            ? ((diferenca / valorSistema) * 100) 
            : (clienteItem.totalConsolidado > 0 ? 100 : 0);

        comparacaoAereo.push({
            house: clienteItem.house,
            valorCliente: clienteItem.totalConsolidado,
            valorModal: clienteItem.valorModal,
            valorPickup: clienteItem.valorPickup,
            valorSistema: valorSistema,
            diferenca: diferenca,
            percentual: percentual,
            status: getStatusFromDiferenca(diferenca, valorSistema)
        });
    });

    // Adicionar houses que existem no sistema mas não no cliente
    Object.keys(sistemaIndex).forEach(houseCode => {
        if (!AppState.consolidado.aereo[houseCode] && sistemaIndex[houseCode].aereo > 0) {
            comparacaoAereo.push({
                house: houseCode,
                valorCliente: 0,
                valorModal: 0,
                valorPickup: 0,
                valorSistema: sistemaIndex[houseCode].aereo,
                diferenca: -sistemaIndex[houseCode].aereo,
                percentual: -100,
                status: 'error'
            });
        }
    });
    }

    // Comparar Marítimo (apenas se estiver ativo)
    const comparacaoMaritimo = [];
    if (AppState.modaisAtivos.maritimo) {
        Object.values(AppState.consolidado.maritimo).forEach(clienteItem => {
        const sistemaItem = sistemaIndex[clienteItem.house];
        const valorSistema = sistemaItem ? sistemaItem.maritimo : 0;
        const diferenca = clienteItem.totalConsolidado - valorSistema;
        const percentual = valorSistema > 0 
            ? ((diferenca / valorSistema) * 100) 
            : (clienteItem.totalConsolidado > 0 ? 100 : 0);

        comparacaoMaritimo.push({
            house: clienteItem.house,
            valorCliente: clienteItem.totalConsolidado,
            valorModal: clienteItem.valorModal,
            valorPickup: clienteItem.valorPickup,
            valorSistema: valorSistema,
            diferenca: diferenca,
            percentual: percentual,
            status: getStatusFromDiferenca(diferenca, valorSistema)
        });
    });

    // Adicionar houses que existem no sistema mas não no cliente
    Object.keys(sistemaIndex).forEach(houseCode => {
        if (!AppState.consolidado.maritimo[houseCode] && sistemaIndex[houseCode].maritimo > 0) {
            comparacaoMaritimo.push({
                house: houseCode,
                valorCliente: 0,
                valorModal: 0,
                valorPickup: 0,
                valorSistema: sistemaIndex[houseCode].maritimo,
                diferenca: -sistemaIndex[houseCode].maritimo,
                percentual: -100,
                status: 'error'
            });
        }
    });
    }

    AppState.comparacao.aereo = comparacaoAereo;
    AppState.comparacao.maritimo = comparacaoMaritimo;

    console.log('✅ Comparação concluída:', {
        aereo: comparacaoAereo.length + ' comparações',
        maritimo: comparacaoMaritimo.length + ' comparações'
    });
}

function getStatusFromDiferenca(diferenca, valorBase) {
    if (valorBase === 0 && diferenca === 0) return 'ok';
    if (Math.abs(diferenca) < 0.01) return 'ok';
    
    const absPercentual = Math.abs((diferenca / valorBase) * 100);
    if (absPercentual <= 5) return 'warning';
    return 'error';
}

// ============================================
// EXIBIÇÃO DE RESULTADOS - CONSOLIDAÇÃO
// ============================================

function showConsolidationSection() {
    const section = document.getElementById('consolidationSection');
    section.style.display = 'block';
    
    // Mostrar/ocultar tabs baseado nos modais ativos
    const tabAereoBtn = document.querySelector('[data-tab="aereo"]');
    const tabMaritimoBtn = document.querySelector('[data-tab="maritimo"]');
    const tabAereoContent = document.getElementById('tabAereo');
    const tabMaritimoContent = document.getElementById('tabMaritimo');

    if (AppState.modaisAtivos.aereo && AppState.modaisAtivos.maritimo) {
        // Ambos ativos - mostrar tudo
        tabAereoBtn.style.display = 'flex';
        tabMaritimoBtn.style.display = 'flex';
        tabAereoBtn.classList.add('active');
        tabAereoContent.classList.add('active');
        tabMaritimoContent.classList.remove('active');
    } else if (AppState.modaisAtivos.aereo) {
        // Só aéreo - ocultar tab marítimo
        tabAereoBtn.style.display = 'flex';
        tabMaritimoBtn.style.display = 'none';
        tabAereoBtn.classList.add('active');
        tabAereoContent.classList.add('active');
        tabMaritimoContent.classList.remove('active');
    } else if (AppState.modaisAtivos.maritimo) {
        // Só marítimo - ocultar tab aéreo
        tabAereoBtn.style.display = 'none';
        tabMaritimoBtn.style.display = 'flex';
        tabMaritimoBtn.classList.add('active');
        tabMaritimoContent.classList.add('active');
        tabAereoContent.classList.remove('active');
    }
    
    updateConsolidationStats();
    renderConsolidationTables();
}

function updateConsolidationStats() {
    const aereoData = Object.values(AppState.consolidado.aereo);
    const maritimoData = Object.values(AppState.consolidado.maritimo);

    // Stats Aéreo
    const totalHousesAereo = aereoData.length;
    const totalDuplicadosAereo = aereoData.filter(item => 
        item.ocorrenciasModal > 1 || item.ocorrenciasPickup > 1
    ).length;
    const totalValorAereo = aereoData.reduce((sum, item) => sum + item.totalConsolidado, 0);

    document.getElementById('totalHousesAereo').textContent = totalHousesAereo;
    document.getElementById('totalDuplicadosAereo').textContent = totalDuplicadosAereo;
    document.getElementById('totalValorAereo').textContent = formatCurrency(totalValorAereo);

    // Stats Marítimo
    const totalHousesMaritimo = maritimoData.length;
    const totalDuplicadosMaritimo = maritimoData.filter(item => 
        item.ocorrenciasModal > 1 || item.ocorrenciasPickup > 1
    ).length;
    const totalValorMaritimo = maritimoData.reduce((sum, item) => sum + item.totalConsolidado, 0);

    document.getElementById('totalHousesMaritimo').textContent = totalHousesMaritimo;
    document.getElementById('totalDuplicadosMaritimo').textContent = totalDuplicadosMaritimo;
    document.getElementById('totalValorMaritimo').textContent = formatCurrency(totalValorMaritimo);
}

function renderConsolidationTables() {
    // Renderizar Aéreo
    const tbodyAereo = document.querySelector('#tableAereoConsolidado tbody');
    tbodyAereo.innerHTML = '';
    
    let totalModalAereo = 0;
    let totalPickupAereo = 0;
    let totalConsolidadoAereo = 0;
    
    Object.values(AppState.consolidado.aereo)
        .sort((a, b) => a.house.localeCompare(b.house))
        .forEach(item => {
            const row = document.createElement('tr');
            if (item.ocorrenciasModal > 1 || item.ocorrenciasPickup > 1) {
                row.classList.add('house-duplicado');
            }
            row.innerHTML = `
                <td><strong>${item.house}</strong></td>
                <td>${formatCurrency(item.valorModal)}</td>
                <td>${formatCurrency(item.valorPickup)}</td>
                <td><strong>${formatCurrency(item.totalConsolidado)}</strong></td>
                <td>
                    ${item.ocorrenciasModal > 1 ? `Modal: ${item.ocorrenciasModal}x` : ''}
                    ${item.ocorrenciasPickup > 1 ? ` | Pickup: ${item.ocorrenciasPickup}x` : ''}
                    ${item.ocorrenciasModal === 1 && item.ocorrenciasPickup <= 1 ? '1x' : ''}
                </td>
            `;
            tbodyAereo.appendChild(row);
            
            // Somar para o total
            totalModalAereo += item.valorModal;
            totalPickupAereo += item.valorPickup;
            totalConsolidadoAereo += item.totalConsolidado;
        });
    
    // Adicionar linha de TOTAL
    const totalRowAereo = document.createElement('tr');
    totalRowAereo.classList.add('total-row');
    totalRowAereo.innerHTML = `
        <td><strong>TOTAL</strong></td>
        <td><strong>${formatCurrency(totalModalAereo)}</strong></td>
        <td><strong>${formatCurrency(totalPickupAereo)}</strong></td>
        <td><strong>${formatCurrency(totalConsolidadoAereo)}</strong></td>
        <td></td>
    `;
    tbodyAereo.appendChild(totalRowAereo);

    // Renderizar Marítimo
    const tbodyMaritimo = document.querySelector('#tableMaritimoConsolidado tbody');
    tbodyMaritimo.innerHTML = '';
    
    let totalModalMaritimo = 0;
    let totalPickupMaritimo = 0;
    let totalConsolidadoMaritimo = 0;
    
    Object.values(AppState.consolidado.maritimo)
        .sort((a, b) => a.house.localeCompare(b.house))
        .forEach(item => {
            const row = document.createElement('tr');
            if (item.ocorrenciasModal > 1 || item.ocorrenciasPickup > 1) {
                row.classList.add('house-duplicado');
            }
            row.innerHTML = `
                <td><strong>${item.house}</strong></td>
                <td>${formatCurrency(item.valorModal)}</td>
                <td>${formatCurrency(item.valorPickup)}</td>
                <td><strong>${formatCurrency(item.totalConsolidado)}</strong></td>
                <td>
                    ${item.ocorrenciasModal > 1 ? `Modal: ${item.ocorrenciasModal}x` : ''}
                    ${item.ocorrenciasPickup > 1 ? ` | Pickup: ${item.ocorrenciasPickup}x` : ''}
                    ${item.ocorrenciasModal === 1 && item.ocorrenciasPickup <= 1 ? '1x' : ''}
                </td>
            `;
            tbodyMaritimo.appendChild(row);
            
            // Somar para o total
            totalModalMaritimo += item.valorModal;
            totalPickupMaritimo += item.valorPickup;
            totalConsolidadoMaritimo += item.totalConsolidado;
        });
    
    // Adicionar linha de TOTAL
    const totalRowMaritimo = document.createElement('tr');
    totalRowMaritimo.classList.add('total-row');
    totalRowMaritimo.innerHTML = `
        <td><strong>TOTAL</strong></td>
        <td><strong>${formatCurrency(totalModalMaritimo)}</strong></td>
        <td><strong>${formatCurrency(totalPickupMaritimo)}</strong></td>
        <td><strong>${formatCurrency(totalConsolidadoMaritimo)}</strong></td>
        <td></td>
    `;
    tbodyMaritimo.appendChild(totalRowMaritimo);
}

// ============================================
// EXIBIÇÃO DE RESULTADOS - COMPARAÇÃO
// ============================================

function showComparisonSection() {
    const section = document.getElementById('comparisonSection');
    section.style.display = 'block';
    
    // Mostrar/ocultar tabs baseado nos modais ativos
    const tabCompAereoBtn = document.querySelector('[data-tab="compAereo"]');
    const tabCompMaritimoBtn = document.querySelector('[data-tab="compMaritimo"]');
    const tabCompAereoContent = document.getElementById('tabCompAereo');
    const tabCompMaritimoContent = document.getElementById('tabCompMaritimo');

    if (AppState.modaisAtivos.aereo && AppState.modaisAtivos.maritimo) {
        // Ambos ativos - mostrar tudo
        tabCompAereoBtn.style.display = 'flex';
        tabCompMaritimoBtn.style.display = 'flex';
        tabCompAereoBtn.classList.add('active');
        tabCompAereoContent.classList.add('active');
        tabCompMaritimoContent.classList.remove('active');
    } else if (AppState.modaisAtivos.aereo) {
        // Só aéreo - ocultar tab marítimo
        tabCompAereoBtn.style.display = 'flex';
        tabCompMaritimoBtn.style.display = 'none';
        tabCompAereoBtn.classList.add('active');
        tabCompAereoContent.classList.add('active');
        tabCompMaritimoContent.classList.remove('active');
    } else if (AppState.modaisAtivos.maritimo) {
        // Só marítimo - ocultar tab aéreo
        tabCompAereoBtn.style.display = 'none';
        tabCompMaritimoBtn.style.display = 'flex';
        tabCompMaritimoBtn.classList.add('active');
        tabCompMaritimoContent.classList.add('active');
        tabCompAereoContent.classList.remove('active');
    }
    
    updateComparisonDashboard();
    renderComparisonTables();
}

function updateComparisonDashboard() {
    const allComparisons = [
        ...AppState.comparacao.aereo,
        ...AppState.comparacao.maritimo
    ];

    const totalOk = allComparisons.filter(item => item.status === 'ok').length;
    const totalWarning = allComparisons.filter(item => item.status === 'warning').length;
    const totalError = allComparisons.filter(item => item.status === 'error').length;
    const totalDiferenca = allComparisons.reduce((sum, item) => sum + Math.abs(item.diferenca), 0);

    document.getElementById('totalOk').textContent = totalOk;
    document.getElementById('totalWarning').textContent = totalWarning;
    document.getElementById('totalError').textContent = totalError;
    document.getElementById('totalDiferenca').textContent = formatCurrency(totalDiferenca);
}

function renderComparisonTables() {
    // Renderizar Comparação Aéreo
    const tbodyCompAereo = document.querySelector('#tableCompAereo tbody');
    tbodyCompAereo.innerHTML = '';
    
    let totalClienteAereo = 0;
    let totalSistemaAereo = 0;
    let totalDiferencaAereo = 0;
    
    AppState.comparacao.aereo
        .sort((a, b) => Math.abs(b.diferenca) - Math.abs(a.diferenca))
        .forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${item.house}</strong></td>
                <td>${formatCurrency(item.valorCliente)}</td>
                <td><small>Modal: ${formatCurrency(item.valorModal)}<br>Pickup: ${formatCurrency(item.valorPickup)}</small></td>
                <td>${formatCurrency(item.valorSistema)}</td>
                <td class="${item.diferenca > 0 ? 'valor-positivo' : item.diferenca < 0 ? 'valor-negativo' : 'valor-neutro'}">
                    ${formatCurrency(item.diferenca)}
                </td>
                <td>${item.percentual.toFixed(2)}%</td>
                <td>${getStatusBadge(item.status)}</td>
            `;
            tbodyCompAereo.appendChild(row);
            
            // Somar para o total
            totalClienteAereo += item.valorCliente;
            totalSistemaAereo += item.valorSistema;
            totalDiferencaAereo += item.diferenca;
        });
    
    // Adicionar linha de TOTAL
    const totalRowCompAereo = document.createElement('tr');
    totalRowCompAereo.classList.add('total-row');
    const percentualTotalAereo = totalSistemaAereo > 0 ? ((totalDiferencaAereo / totalSistemaAereo) * 100) : 0;
    totalRowCompAereo.innerHTML = `
        <td><strong>TOTAL</strong></td>
        <td><strong>${formatCurrency(totalClienteAereo)}</strong></td>
        <td></td>
        <td><strong>${formatCurrency(totalSistemaAereo)}</strong></td>
        <td class="${totalDiferencaAereo > 0 ? 'valor-positivo' : totalDiferencaAereo < 0 ? 'valor-negativo' : 'valor-neutro'}">
            <strong>${formatCurrency(totalDiferencaAereo)}</strong>
        </td>
        <td><strong>${percentualTotalAereo.toFixed(2)}%</strong></td>
        <td></td>
    `;
    tbodyCompAereo.appendChild(totalRowCompAereo);

    // Renderizar Comparação Marítimo
    const tbodyCompMaritimo = document.querySelector('#tableCompMaritimo tbody');
    tbodyCompMaritimo.innerHTML = '';
    
    let totalClienteMaritimo = 0;
    let totalSistemaMaritimo = 0;
    let totalDiferencaMaritimo = 0;
    
    AppState.comparacao.maritimo
        .sort((a, b) => Math.abs(b.diferenca) - Math.abs(a.diferenca))
        .forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${item.house}</strong></td>
                <td>${formatCurrency(item.valorCliente)}</td>
                <td><small>Modal: ${formatCurrency(item.valorModal)}<br>Pickup: ${formatCurrency(item.valorPickup)}</small></td>
                <td>${formatCurrency(item.valorSistema)}</td>
                <td class="${item.diferenca > 0 ? 'valor-positivo' : item.diferenca < 0 ? 'valor-negativo' : 'valor-neutro'}">
                    ${formatCurrency(item.diferenca)}
                </td>
                <td>${item.percentual.toFixed(2)}%</td>
                <td>${getStatusBadge(item.status)}</td>
            `;
            tbodyCompMaritimo.appendChild(row);
            
            // Somar para o total
            totalClienteMaritimo += item.valorCliente;
            totalSistemaMaritimo += item.valorSistema;
            totalDiferencaMaritimo += item.diferenca;
        });
    
    // Adicionar linha de TOTAL
    const totalRowCompMaritimo = document.createElement('tr');
    totalRowCompMaritimo.classList.add('total-row');
    const percentualTotalMaritimo = totalSistemaMaritimo > 0 ? ((totalDiferencaMaritimo / totalSistemaMaritimo) * 100) : 0;
    totalRowCompMaritimo.innerHTML = `
        <td><strong>TOTAL</strong></td>
        <td><strong>${formatCurrency(totalClienteMaritimo)}</strong></td>
        <td></td>
        <td><strong>${formatCurrency(totalSistemaMaritimo)}</strong></td>
        <td class="${totalDiferencaMaritimo > 0 ? 'valor-positivo' : totalDiferencaMaritimo < 0 ? 'valor-negativo' : 'valor-neutro'}">
            <strong>${formatCurrency(totalDiferencaMaritimo)}</strong>
        </td>
        <td><strong>${percentualTotalMaritimo.toFixed(2)}%</strong></td>
        <td></td>
    `;
    tbodyCompMaritimo.appendChild(totalRowCompMaritimo);
}

function getStatusBadge(status) {
    const badges = {
        ok: '<span class="status-badge status-ok"><i class="fas fa-check-circle"></i> OK</span>',
        warning: '<span class="status-badge status-warning"><i class="fas fa-exclamation-triangle"></i> Atenção</span>',
        error: '<span class="status-badge status-error"><i class="fas fa-times-circle"></i> Divergência</span>'
    };
    return badges[status] || '';
}

// ============================================
// DOWNLOAD EXCEL
// ============================================

function setupDownloadButton() {
    document.getElementById('btnDownload').addEventListener('click', downloadExcel);
}

function downloadExcel() {
    try {
        // Criar novo workbook
        const wb = XLSX.utils.book_new();

        // Aba 1: Consolidação Aéreo (apenas se estiver ativo)
        if (AppState.modaisAtivos.aereo) {
            // Calcular totais
            const aereoItems = Object.values(AppState.consolidado.aereo);
            const totalModalAereo = aereoItems.reduce((sum, item) => sum + item.valorModal, 0);
            const totalPickupAereo = aereoItems.reduce((sum, item) => sum + item.valorPickup, 0);
            const totalConsolidadoAereo = aereoItems.reduce((sum, item) => sum + item.totalConsolidado, 0);
            
            const wsAereoData = [
                ['House', 'Valor Modal', 'Valor Pickup', 'Total Consolidado', 'Ocorrências'],
                ...aereoItems.map(item => [
                    item.house,
                    item.valorModal,
                    item.valorPickup,
                    item.totalConsolidado,
                    `Modal: ${item.ocorrenciasModal}x | Pickup: ${item.ocorrenciasPickup}x`
                ]),
                ['TOTAL', totalModalAereo, totalPickupAereo, totalConsolidadoAereo, '']
            ];
            const wsAereo = XLSX.utils.aoa_to_sheet(wsAereoData);
            XLSX.utils.book_append_sheet(wb, wsAereo, 'Consolidado Aéreo');
        }

        // Aba 2: Consolidação Marítimo (apenas se estiver ativo)
        if (AppState.modaisAtivos.maritimo) {
            // Calcular totais
            const maritimoItems = Object.values(AppState.consolidado.maritimo);
            const totalModalMaritimo = maritimoItems.reduce((sum, item) => sum + item.valorModal, 0);
            const totalPickupMaritimo = maritimoItems.reduce((sum, item) => sum + item.valorPickup, 0);
            const totalConsolidadoMaritimo = maritimoItems.reduce((sum, item) => sum + item.totalConsolidado, 0);
            
            const wsMaritimoData = [
                ['House', 'Valor Modal', 'Valor Pickup', 'Total Consolidado', 'Ocorrências'],
                ...maritimoItems.map(item => [
                    item.house,
                    item.valorModal,
                    item.valorPickup,
                    item.totalConsolidado,
                    `Modal: ${item.ocorrenciasModal}x | Pickup: ${item.ocorrenciasPickup}x`
                ]),
                ['TOTAL', totalModalMaritimo, totalPickupMaritimo, totalConsolidadoMaritimo, '']
            ];
            const wsMaritimo = XLSX.utils.aoa_to_sheet(wsMaritimoData);
            XLSX.utils.book_append_sheet(wb, wsMaritimo, 'Consolidado Marítimo');
        }

        // Aba 3: Comparação Aéreo (apenas se estiver ativo)
        if (AppState.modaisAtivos.aereo) {
            // Calcular totais
            const totalClienteCompAereo = AppState.comparacao.aereo.reduce((sum, item) => sum + item.valorCliente, 0);
            const totalSistemaCompAereo = AppState.comparacao.aereo.reduce((sum, item) => sum + item.valorSistema, 0);
            const totalDiferencaCompAereo = AppState.comparacao.aereo.reduce((sum, item) => sum + item.diferenca, 0);
            const percentualTotalCompAereo = totalSistemaCompAereo > 0 ? ((totalDiferencaCompAereo / totalSistemaCompAereo) * 100) : 0;
            
            const wsCompAereoData = [
                ['House', 'Valor Cliente', 'Valor Modal', 'Valor Pickup', 'Valor Sistema', 'Diferença', 'Percentual', 'Status'],
                ...AppState.comparacao.aereo.map(item => [
                    item.house,
                    item.valorCliente,
                    item.valorModal,
                    item.valorPickup,
                    item.valorSistema,
                    item.diferenca,
                    item.percentual.toFixed(2) + '%',
                    item.status.toUpperCase()
                ]),
                ['TOTAL', totalClienteCompAereo, '', '', totalSistemaCompAereo, totalDiferencaCompAereo, percentualTotalCompAereo.toFixed(2) + '%', '']
            ];
            const wsCompAereo = XLSX.utils.aoa_to_sheet(wsCompAereoData);
            XLSX.utils.book_append_sheet(wb, wsCompAereo, 'Comparação Aéreo');
        }

        // Aba 4: Comparação Marítimo (apenas se estiver ativo)
        if (AppState.modaisAtivos.maritimo) {
            // Calcular totais
            const totalClienteCompMaritimo = AppState.comparacao.maritimo.reduce((sum, item) => sum + item.valorCliente, 0);
            const totalSistemaCompMaritimo = AppState.comparacao.maritimo.reduce((sum, item) => sum + item.valorSistema, 0);
            const totalDiferencaCompMaritimo = AppState.comparacao.maritimo.reduce((sum, item) => sum + item.diferenca, 0);
            const percentualTotalCompMaritimo = totalSistemaCompMaritimo > 0 ? ((totalDiferencaCompMaritimo / totalSistemaCompMaritimo) * 100) : 0;
            
            const wsCompMaritimoData = [
                ['House', 'Valor Cliente', 'Valor Modal', 'Valor Pickup', 'Valor Sistema', 'Diferença', 'Percentual', 'Status'],
                ...AppState.comparacao.maritimo.map(item => [
                    item.house,
                    item.valorCliente,
                    item.valorModal,
                    item.valorPickup,
                    item.valorSistema,
                    item.diferenca,
                    item.percentual.toFixed(2) + '%',
                    item.status.toUpperCase()
                ]),
                ['TOTAL', totalClienteCompMaritimo, '', '', totalSistemaCompMaritimo, totalDiferencaCompMaritimo, percentualTotalCompMaritimo.toFixed(2) + '%', '']
            ];
            const wsCompMaritimo = XLSX.utils.aoa_to_sheet(wsCompMaritimoData);
            XLSX.utils.book_append_sheet(wb, wsCompMaritimo, 'Comparação Marítimo');
        }

        // Aba 5: Resumo
        const modaisProcessados = [];
        if (AppState.modaisAtivos.aereo) modaisProcessados.push('Aéreo');
        if (AppState.modaisAtivos.maritimo) modaisProcessados.push('Marítimo');

        const resumoData = [
            ['RESUMO DA ANÁLISE - COMPARAÇÃO DE PLANILHAS'],
            [''],
            ['MODAIS PROCESSADOS'],
            ['Modais:', modaisProcessados.join(' e ')],
            [''],
            ['ARQUIVOS PROCESSADOS'],
            ['1. Planilha Modal Cliente - Valores de ' + modaisProcessados.join('/')],
            ['2. Planilha Pickup Cliente - Valores de Coleta'],
            ['3. Planilha Sistema - Valores Consolidados'],
            [''],
            ['CONSOLIDAÇÃO CLIENTE (MODAL + PICKUP)']
        ];

        if (AppState.modaisAtivos.aereo) {
            resumoData.push(
                ['Modal Aéreo - Total Houses:', Object.keys(AppState.consolidado.aereo).length],
                ['Modal Aéreo - Houses com Duplicados:', Object.values(AppState.consolidado.aereo).filter(i => i.ocorrenciasModal > 1 || i.ocorrenciasPickup > 1).length]
            );
        }

        if (AppState.modaisAtivos.maritimo) {
            resumoData.push(
                ['Modal Marítimo - Total Houses:', Object.keys(AppState.consolidado.maritimo).length],
                ['Modal Marítimo - Houses com Duplicados:', Object.values(AppState.consolidado.maritimo).filter(i => i.ocorrenciasModal > 1 || i.ocorrenciasPickup > 1).length]
            );
        }

        const todasComparacoes = [
            ...(AppState.modaisAtivos.aereo ? AppState.comparacao.aereo : []),
            ...(AppState.modaisAtivos.maritimo ? AppState.comparacao.maritimo : [])
        ];

        resumoData.push(
            [''],
            ['COMPARAÇÃO CLIENTE VS SISTEMA'],
            ['Valores Corretos (OK):', todasComparacoes.filter(i => i.status === 'ok').length],
            ['Pequenas Diferenças (≤5%):', todasComparacoes.filter(i => i.status === 'warning').length],
            ['Grandes Diferenças (>5%):', todasComparacoes.filter(i => i.status === 'error').length],
            ['Total de Diferenças (R$):', todasComparacoes.reduce((sum, i) => sum + Math.abs(i.diferenca), 0).toFixed(2)],
            [''],
            ['Data da Análise:', new Date().toLocaleString('pt-BR')],
            ['Sistema:', 'Comparador de Planilhas - Freight Forwarding']
        );

        const wsResumo = XLSX.utils.aoa_to_sheet(resumoData);
        XLSX.utils.book_append_sheet(wb, wsResumo, 'Resumo');

        // Gerar arquivo e fazer download
        const timestamp = new Date().toISOString().slice(0, 10);
        const modaisNome = [];
        if (AppState.modaisAtivos.aereo) modaisNome.push('Aereo');
        if (AppState.modaisAtivos.maritimo) modaisNome.push('Maritimo');
        const nomeArquivo = `Comparacao_${modaisNome.join('_')}_${timestamp}.xlsx`;
        
        XLSX.writeFile(wb, nomeArquivo);

        const abasGeradas = [];
        if (AppState.modaisAtivos.aereo) abasGeradas.push('Aéreo (2 abas)');
        if (AppState.modaisAtivos.maritimo) abasGeradas.push('Marítimo (2 abas)');
        
        alert(`✅ Planilha Excel gerada com sucesso!\n\n📄 Abas incluídas:\n${abasGeradas.join('\n')}\n+ Resumo`);
    } catch (error) {
        console.error('Erro ao gerar Excel:', error);
        alert('Erro ao gerar arquivo Excel. Tente novamente.');
    }
}

// ============================================
// RESET
// ============================================

function setupResetButton() {
    document.getElementById('btnReset').addEventListener('click', resetApp);
}

function resetApp() {
    if (confirm('Deseja iniciar uma nova análise? Os dados atuais serão perdidos.')) {
        // Limpar estado
        AppState.modalClienteData = null;
        AppState.pickupClienteData = null;
        AppState.sistemaData = null;
        AppState.modalClienteWorkbook = null;
        AppState.pickupClienteWorkbook = null;
        AppState.sistemaWorkbook = null;
        AppState.consolidado = { aereo: {}, maritimo: {} };
        AppState.comparacao = { aereo: [], maritimo: [] };

        // Limpar UI
        ['statusModalCliente', 'statusPickupCliente', 'statusSistema'].forEach(id => {
            const el = document.getElementById(id);
            el.innerHTML = '';
            el.classList.remove('success');
        });
        
        ['fileModalCliente', 'filePickupCliente', 'fileSistema'].forEach(id => {
            document.getElementById(id).value = '';
        });
        
        document.getElementById('configSection').style.display = 'none';
        document.getElementById('consolidationSection').style.display = 'none';
        document.getElementById('comparisonSection').style.display = 'none';

        // Scroll para topo
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// ============================================
// HANDLERS DE TABS
// ============================================

function setupTabHandlers() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.getAttribute('data-tab');
            const parent = button.closest('.card-body');
            
            // Desativar todos os botões e conteúdos no mesmo contexto
            parent.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            parent.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
            
            // Ativar o botão clicado
            button.classList.add('active');
            
            // Ativar o conteúdo correspondente
            const tabContent = parent.querySelector(`#tab${tabName.charAt(0).toUpperCase() + tabName.slice(1)}`);
            if (tabContent) {
                tabContent.classList.add('active');
            }
        });
    });
}

// ============================================
// UTILITÁRIOS
// ============================================

function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

function showLoading(show) {
    const loading = document.getElementById('loadingIndicator');
    loading.style.display = show ? 'block' : 'none';
}

// ============================================
// LOG INICIAL
// ============================================

console.log('🚀 Sistema de Comparação de Planilhas carregado!');
console.log('📊 Fluxo: Modal Cliente + Pickup Cliente → Consolidado → Comparação com Sistema');
console.log('✨ Pronto para processar dados de logística');
