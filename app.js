const CHECKLIST_PADRAO = [

    { id: 1, categoria: 'Estrutura Geral', nome: 'Todas as classes necessárias estão presentes', importancia: 'Alta' },
    { id: 2, categoria: 'Estrutura Geral', nome: 'Classes desnecessárias foram removidas', importancia: 'Média' },
    { id: 3, categoria: 'Estrutura Geral', nome: 'Nomes das classes fazem sentido (PascalCase)', importancia: 'Alta' },
    { id: 4, categoria: 'Estrutura Geral', nome: 'Atributos e métodos têm nomes claros', importancia: 'Alta' },
    
    { id: 5, categoria: 'Atributos', nome: 'Cada atributo tem tipo definido', importancia: 'Alta' },
    { id: 6, categoria: 'Atributos', nome: 'Não há atributos duplicados', importancia: 'Média' },
    { id: 7, categoria: 'Atributos', nome: 'Não existe atributo que deveria ser um método', importancia: 'Alta' },
    { id: 8, categoria: 'Atributos', nome: 'Visibilidade correta (+, -, #)', importancia: 'Alta' },
    
    { id: 9, categoria: 'Métodos', nome: 'Métodos têm propósito claro', importancia: 'Alta' },
    { id: 10, categoria: 'Métodos', nome: 'Assinaturas completas (nome, parâmetros, retorno)', importancia: 'Alta' },
    { id: 11, categoria: 'Métodos', nome: 'Métodos não fazem coisas que não pertencem à classe', importancia: 'Alta' },
    { id: 12, categoria: 'Métodos', nome: 'Visibilidade dos métodos está correta', importancia: 'Média' },
    
    { id: 13, categoria: 'Relacionamentos', nome: 'Tipos de relacionamento corretos', importancia: 'Alta' },
    { id: 14, categoria: 'Relacionamentos', nome: 'Multiplicidades corretas (1..*, 0..1 etc.)', importancia: 'Alta' },
    { id: 15, categoria: 'Relacionamentos', nome: 'Direcionalidade clara quando necessário', importancia: 'Média' },
    { id: 16, categoria: 'Relacionamentos', nome: 'Não há relacionamentos em excesso', importancia: 'Alta' },
    
    { id: 17, categoria: 'Herança e Polimorfismo', nome: 'Heranças fazem sentido (is-a)', importancia: 'Alta' },
    { id: 18, categoria: 'Herança e Polimorfismo', nome: 'Não há herança apenas para reuso de código', importancia: 'Alta' },
    { id: 19, categoria: 'Herança e Polimorfismo', nome: 'Classes abstratas marcadas corretamente', importancia: 'Média' },
    { id: 20, categoria: 'Herança e Polimorfismo', nome: 'Interfaces separadas de classes concretas', importancia: 'Média' },
    
    { id: 21, categoria: 'Encapsulamento', nome: 'Atributos privados sempre que possível', importancia: 'Alta' },
    { id: 22, categoria: 'Encapsulamento', nome: 'Getters e setters somente quando necessários', importancia: 'Média' },
    { id: 23, categoria: 'Encapsulamento', nome: 'Regras de negócio dentro da classe correta', importancia: 'Alta' },
    
    { id: 24, categoria: 'Consistência e Legibilidade', nome: 'Diagrama organizado visualmente', importancia: 'Média' },
    { id: 25, categoria: 'Consistência e Legibilidade', nome: 'Linhas não se cruzam desnecessariamente', importancia: 'Baixa' },
    { id: 26, categoria: 'Consistência e Legibilidade', nome: 'Classes alinhadas e bem distribuídas', importancia: 'Baixa' },
    { id: 27, categoria: 'Consistência e Legibilidade', nome: 'Notação UML usada corretamente', importancia: 'Média' },
    
    { id: 28, categoria: 'Coesão e Acoplamento', nome: 'Cada classe tem uma única responsabilidade', importancia: 'Alta' },
    { id: 29, categoria: 'Coesão e Acoplamento', nome: 'Não existem classes "Deus"', importancia: 'Alta' },
    { id: 30, categoria: 'Coesão e Acoplamento', nome: 'Acoplamento baixo entre classes', importancia: 'Alta' },
    { id: 31, categoria: 'Coesão e Acoplamento', nome: 'Dependências justificadas', importancia: 'Média' },
    
    { id: 32, categoria: 'Revisão Final', nome: 'O diagrama corresponde aos requisitos', importancia: 'Alta' },
    { id: 33, categoria: 'Revisão Final', nome: 'Nenhuma funcionalidade importante ficou faltando', importancia: 'Alta' },
    { id: 34, categoria: 'Revisão Final', nome: 'Diagrama atualizado com as mudanças', importancia: 'Alta' },
    { id: 35, categoria: 'Revisão Final', nome: 'Revisado por outra pessoa', importancia: 'Média' },
];

let app = {
    auditorias: [],
    naoConformidades: [],
    auditoriaAtual: null,
    respostasAtual: {}
};


function salvarDados() {
    localStorage.setItem('auditoria_app', JSON.stringify(app));
}

function carregarDados() {
    const dados = localStorage.getItem('auditoria_app');
    if (dados) {
        app = JSON.parse(dados);
    }
}



document.addEventListener('DOMContentLoaded', () => {
    carregarDados();
    inicializarEventos();
    definirDataAtual();
    renderizarAuditorias();
    renderizarNaoConformidades();
    renderizarRelatorios();
});

function inicializarEventos() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', alterarAba);
    });

    document.getElementById('nova-auditoria-btn').addEventListener('click', abrirModalNovaAuditoria);
    document.getElementById('cancel-auditoria').addEventListener('click', fecharModal);
    document.getElementById('cancel-checklist').addEventListener('click', fecharModal);
    document.getElementById('close-detalhes').addEventListener('click', fecharModal);
    
    document.querySelectorAll('.close-btn').forEach(btn => {
        btn.addEventListener('click', fecharModal);
    });

    document.getElementById('form-nova-auditoria').addEventListener('submit', criarNovaAuditoria);

    document.getElementById('salvar-auditoria').addEventListener('click', salvarRespostasAuditoria);

    document.getElementById('status-filter').addEventListener('change', renderizarNaoConformidades);

    document.getElementById('enviar-email-btn').addEventListener('click', enviarEmailNaoConformidades);

    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                fecharModal();
            }
        });
    });
}

function definirDataAtual() {
    const hoje = new Date().toISOString().split('T')[0];
    document.getElementById('auditoria-data').value = hoje;
}


function alterarAba(e) {
    const nomeAba = e.target.dataset.tab;
    
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    e.target.classList.add('active');
    document.getElementById(nomeAba + '-tab').classList.add('active');
}

function abrirModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function fecharModal(e) {
    if (e && e.target.closest('.modal')) {
        document.querySelectorAll('.modal').forEach(modal => modal.classList.remove('active'));
    } else {
        document.querySelectorAll('.modal').forEach(modal => modal.classList.remove('active'));
    }
    app.auditoriaAtual = null;
    app.respostasAtual = {};
}

function abrirModalNovaAuditoria() {
    document.getElementById('form-nova-auditoria').reset();
    definirDataAtual();
    abrirModal('modal-nova-auditoria');
}

function criarNovaAuditoria(e) {
    e.preventDefault();

    const auditoria = {
        id: Date.now(),
        nome: document.getElementById('auditoria-nome').value,
        data: document.getElementById('auditoria-data').value,
        responsavel: document.getElementById('auditoria-responsavel').value,
        email: document.getElementById('auditoria-email').value,
        dataCriacao: new Date().toLocaleString('pt-BR'),
        status: 'em-progresso',
        respostas: null,
        percentualAderencia: null
    };

    app.auditorias.push(auditoria);
    salvarDados();
    renderizarAuditorias();
    fecharModal();

    setTimeout(() => {
        executarAuditoria(auditoria.id);
    }, 100);
}

function executarAuditoria(auditoriaId) {
    const auditoria = app.auditorias.find(a => a.id === auditoriaId);
    if (!auditoria) return;

    app.auditoriaAtual = auditoria;
    app.respostasAtual = auditoria.respostas || {};

    document.getElementById('modal-titulo-auditoria').textContent = `Executar Auditoria: ${auditoria.nome}`;
    renderizarChecklist();
    abrirModal('modal-executar-auditoria');
}

function renderizarChecklist() {
    const container = document.getElementById('checklist-container');
    container.innerHTML = '';

    CHECKLIST_PADRAO.forEach((item, index) => {
        const resposta = app.respostasAtual[item.id] || '';
        
        const html = `
            <div class="checklist-item">
                <div class="checklist-item-content">
                    <div class="checklist-item-title">${index + 1}. ${item.nome}</div>
                    <div>
                        <span class="checklist-item-category">${item.categoria}</span>
                        <span class="checklist-item-importance importance-${item.importancia.toLowerCase()}">${item.importancia}</span>
                    </div>
                    <div class="checklist-options">
                        <label>
                            <input type="radio" name="item-${item.id}" value="conforme" ${resposta === 'conforme' ? 'checked' : ''}>
                            Conforme
                        </label>
                        <label>
                            <input type="radio" name="item-${item.id}" value="nao-conforme" ${resposta === 'nao-conforme' ? 'checked' : ''}>
                            Não-Conforme
                        </label>
                        <label>
                            <input type="radio" name="item-${item.id}" value="na" ${resposta === 'na' ? 'checked' : ''}>
                            N/A
                        </label>
                    </div>
                </div>
            </div>
        `;
        
        container.innerHTML += html;
    });

    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            const itemId = parseInt(e.target.name.replace('item-', ''));
            app.respostasAtual[itemId] = e.target.value;
        });
    });
}

function salvarRespostasAuditoria() {
    if (Object.keys(app.respostasAtual).length === 0) {
        alert('Por favor, responda pelo menos um item do checklist');
        return;
    }

    const respostas = Object.values(app.respostasAtual);
    const conformes = respostas.filter(r => r === 'conforme').length;
    const aplicaveis = respostas.filter(r => r !== 'na').length;
    const percentual = aplicaveis > 0 ? Math.round((conformes / aplicaveis) * 100) : 0;

    app.auditoriaAtual.respostas = app.respostasAtual;
    app.auditoriaAtual.percentualAderencia = percentual;
    app.auditoriaAtual.status = 'concluída';
    app.auditoriaAtual.dataConclusao = new Date().toLocaleString('pt-BR');

    processarNaoConformidades(app.auditoriaAtual);

    salvarDados();
    renderizarAuditorias();
    renderizarNaoConformidades();
    renderizarRelatorios();
    fecharModal();

    alert(`Auditoria concluída! Aderência: ${percentual}%`);
}

function processarNaoConformidades(auditoria) {
    Object.entries(auditoria.respostas).forEach(([itemId, resposta]) => {
        if (resposta === 'nao-conforme') {
            const item = CHECKLIST_PADRAO.find(i => i.id === parseInt(itemId));
            if (item) {
                const existe = app.naoConformidades.some(nc => 
                    nc.auditoriaId === auditoria.id && 
                    nc.itemId === parseInt(itemId) && 
                    nc.status !== 'resolvida'
                );

                if (!existe) {
                    app.naoConformidades.push({
                        id: Date.now() + Math.random(),
                        auditoriaId: auditoria.id,
                        auditoriaNome: auditoria.nome,
                        itemId: parseInt(itemId),
                        itemNome: item.nome,
                        categoria: item.categoria,
                        importancia: item.importancia,
                        status: 'aberta',
                        dataCriacao: new Date().toLocaleString('pt-BR'),
                        descricao: '',
                        planoAcao: '',
                        responsavel: '',
                        dataPrevisao: '',
                        dataConclusao: null,
                        observacoes: ''
                    });
                }
            }
        }
    });
}

function renderizarAuditorias() {
    const container = document.getElementById('auditorias-list');
    
    if (app.auditorias.length === 0) {
        container.innerHTML = '<p class="empty-state">Nenhuma auditoria criada ainda</p>';
        return;
    }

    container.innerHTML = app.auditorias.map(auditoria => {
        const statusClass = auditoria.status === 'concluída' ? 'badge-success' : 'badge-info';
        const statusLabel = auditoria.status === 'concluída' ? 'Concluída' : 'Em Progresso';
        
        let conteudoPercentual = '';
        if (auditoria.percentualAderencia !== null) {
            const progressClass = auditoria.percentualAderencia >= 80 ? 'success' : 
                                 auditoria.percentualAderencia >= 60 ? 'warning' : 'danger';
            conteudoPercentual = `
                <div class="card-meta-item">
                    <span class="card-meta-label">Aderência</span>
                    <span class="card-meta-value">${auditoria.percentualAderencia}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill ${progressClass}" style="width: ${auditoria.percentualAderencia}%"></div>
                </div>
            `;
        }

        return `
            <div class="card">
                <div class="card-header">
                    <div>
                        <div class="card-title">${auditoria.nome}</div>
                        <div class="card-subtitle">${auditoria.dataCriacao}</div>
                    </div>
                    <span class="badge ${statusClass}">${statusLabel}</span>
                </div>
                <div class="card-meta">
                    <div class="card-meta-item">
                        <span class="card-meta-label">Responsável</span>
                        <span class="card-meta-value">${auditoria.responsavel}</span>
                    </div>
                    <div class="card-meta-item">
                        <span class="card-meta-label">Data Auditoria</span>
                        <span class="card-meta-value">${new Date(auditoria.data).toLocaleDateString('pt-BR')}</span>
                    </div>
                    <div class="card-meta-item">
                        <span class="card-meta-label">Email</span>
                        <span class="card-meta-value">${auditoria.email}</span>
                    </div>
                </div>
                ${conteudoPercentual}
                <div class="card-actions">
                    ${auditoria.status === 'em-progresso' ? `
                        <button class="btn btn-primary btn-sm" onclick="executarAuditoria(${auditoria.id})">Continuar Auditoria</button>
                    ` : `
                        <button class="btn btn-primary btn-sm" onclick="exibirDetalhesAuditoria(${auditoria.id})">Detalhes</button>
                    `}
                    <button class="btn btn-danger btn-sm" onclick="deletarAuditoria(${auditoria.id})">Excluir</button>
                </div>
            </div>
        `;
    }).join('');
}

function exibirDetalhesAuditoria(auditoriaId) {
    const auditoria = app.auditorias.find(a => a.id === auditoriaId);
    if (!auditoria || !auditoria.respostas) return;

    app.auditoriaAtual = auditoria;

    let html = `
        <div style="padding: var(--spacing-lg);">
            <h4 style="margin-bottom: var(--spacing-md); font-size: 1.1rem;">${auditoria.nome}</h4>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-lg); margin-bottom: var(--spacing-lg);">
                <div>
                    <span style="display: block; font-size: 0.75rem; color: var(--color-text-light); text-transform: uppercase; font-weight: 600;">Responsável</span>
                    <span style="display: block; font-size: 0.95rem; font-weight: 500;">${auditoria.responsavel}</span>
                </div>
                <div>
                    <span style="display: block; font-size: 0.75rem; color: var(--color-text-light); text-transform: uppercase; font-weight: 600;">Aderência</span>
                    <span style="display: block; font-size: 0.95rem; font-weight: 500;">${auditoria.percentualAderencia}%</span>
                </div>
            </div>

            <h5 style="margin: var(--spacing-lg) 0 var(--spacing-md); font-size: 1rem;">Resultados por Categoria</h5>
    `;

    const porCategoria = {};
    CHECKLIST_PADRAO.forEach(item => {
        if (!porCategoria[item.categoria]) {
            porCategoria[item.categoria] = { conforme: 0, naoConforme: 0, na: 0, total: 0 };
        }
        const resposta = auditoria.respostas[item.id];
        if (resposta === 'conforme') porCategoria[item.categoria].conforme++;
        else if (resposta === 'nao-conforme') porCategoria[item.categoria].naoConforme++;
        else if (resposta === 'na') porCategoria[item.categoria].na++;
        porCategoria[item.categoria].total++;
    });

    Object.entries(porCategoria).forEach(([categoria, dados]) => {
        const percentualCategoria = dados.total > dados.na ? 
            Math.round((dados.conforme / (dados.total - dados.na)) * 100) : 0;
        
        html += `
            <div style="margin-bottom: var(--spacing-lg); padding: var(--spacing-md); background-color: var(--color-bg); border-radius: var(--radius-md);">
                <div style="display: flex; justify-content: space-between; margin-bottom: var(--spacing-sm);">
                    <strong>${categoria}</strong>
                    <span style="color: var(--color-primary); font-weight: 600;">${percentualCategoria}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${percentualCategoria}%"></div>
                </div>
                <div style="font-size: 0.85rem; color: var(--color-text-light); margin-top: var(--spacing-sm);">
                    ${dados.conforme} conforme | ${dados.naoConforme} não-conforme | ${dados.na} N/A
                </div>
            </div>
        `;
    });

    document.getElementById('detalhes-auditoria').innerHTML = html;
    
    const temNaoConformidades = app.naoConformidades.some(nc => nc.auditoriaId === auditoriaId);
    const botaoEmail = document.getElementById('enviar-email-btn');
    if (temNaoConformidades) {
        botaoEmail.style.display = 'block';
    } else {
        botaoEmail.style.display = 'none';
    }

    abrirModal('modal-detalhes-auditoria');
}

function enviarEmailNaoConformidades() {
    if (!app.auditoriaAtual) return;

    const auditoria = app.auditoriaAtual;
    const ncsAuditoria = app.naoConformidades.filter(nc => nc.auditoriaId === auditoria.id);

    if (ncsAuditoria.length === 0) {
        alert('Nenhuma não-conformidade para enviar');
        return;
    }

    let conteudoEmail = `Relatório de Não-Conformidades - Auditoria: ${auditoria.nome}\n\n`;
    conteudoEmail += `Data: ${new Date().toLocaleDateString('pt-BR')}\n`;
    conteudoEmail += `Responsável: ${auditoria.responsavel}\n`;
    conteudoEmail += `Aderência: ${auditoria.percentualAderencia}%\n\n`;
    conteudoEmail += `ITENS NÃO-CONFORMES (${ncsAuditoria.length}):\n`;
    conteudoEmail += '='.repeat(60) + '\n\n';

    ncsAuditoria.forEach((nc, index) => {
        conteudoEmail += `${index + 1}. ${nc.itemNome}\n`;
        conteudoEmail += `   Categoria: ${nc.categoria}\n`;
        conteudoEmail += `   Importância: ${nc.importancia}\n`;
        conteudoEmail += `   Status: ${nc.status}\n`;
        conteudoEmail += `   Data: ${nc.dataCriacao}\n\n`;
    });

    const botao = document.getElementById('enviar-email-btn');
    const textoOriginal = botao.textContent;
    botao.textContent = "⏳ Enviando...";
    botao.disabled = true;

    fetch("https://formsubmit.co/ajax/" + auditoria.email, {
        method: "POST",
        headers: { 
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify({
            subject: `Relatório de Não-Conformidades - ${auditoria.nome}`,
            message: conteudoEmail
        })
    })
    .then(response => {
        if (response.ok) {
            alert(`✅ Email enviado com sucesso para ${auditoria.email}!`);
        } else {
            throw new Error("Erro ao enviar email");
        }
    })
    .catch(err => {
        console.error(err);
        alert("⚠️ Não foi possível enviar automaticamente.\n\nConteúdo do email:\n\n" + conteudoEmail);
    })
    .finally(() => {
        botao.textContent = textoOriginal;
        botao.disabled = false;
    });
}

function deletarAuditoria(auditoriaId) {
    if (confirm('Tem certeza que deseja excluir esta auditoria?')) {
        app.auditorias = app.auditorias.filter(a => a.id !== auditoriaId);
        app.naoConformidades = app.naoConformidades.filter(nc => nc.auditoriaId !== auditoriaId);
        salvarDados();
        renderizarAuditorias();
        renderizarNaoConformidades();
        renderizarRelatorios();
    }
}


function renderizarNaoConformidades() {
    const container = document.getElementById('nao-conformidades-list');
    const filtroStatus = document.getElementById('status-filter').value;

    let ncsFiltraradas = app.naoConformidades;
    if (filtroStatus) {
        ncsFiltraradas = ncsFiltraradas.filter(nc => nc.status === filtroStatus);
    }

    if (ncsFiltraradas.length === 0) {
        container.innerHTML = '<p class="empty-state">Nenhuma não-conformidade neste filtro</p>';
        return;
    }

    container.innerHTML = ncsFiltraradas.map(nc => {
        const statusBadge = {
            'aberta': 'badge-danger',
            'em-progresso': 'badge-warning',
            'resolvida': 'badge-success'
        };
        const statusLabel = {
            'aberta': 'Aberta',
            'em-progresso': 'Em Progresso',
            'resolvida': 'Resolvida'
        };

        return `
            <div class="card">
                <div class="card-header">
                    <div>
                        <div class="card-title">${nc.itemNome}</div>
                        <div class="card-subtitle">${nc.categoria} | Importância: ${nc.importancia}</div>
                    </div>
                    <span class="badge ${statusBadge[nc.status]}">${statusLabel[nc.status]}</span>
                </div>
                <div class="card-meta">
                    <div class="card-meta-item">
                        <span class="card-meta-label">Auditoria</span>
                        <span class="card-meta-value">${nc.auditoriaNome}</span>
                    </div>
                    <div class="card-meta-item">
                        <span class="card-meta-label">Data Criação</span>
                        <span class="card-meta-value">${nc.dataCriacao}</span>
                    </div>
                    <div class="card-meta-item">
                        <span class="card-meta-label">Responsável</span>
                        <span class="card-meta-value">${nc.responsavel || '-'}</span>
                    </div>
                </div>
                <div class="card-actions">
                    <button class="btn btn-primary btn-sm" onclick="editarNaoConformidade(${nc.id})">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="deletarNaoConformidade(${nc.id})">Excluir</button>
                </div>
            </div>
        `;
    }).join('');
}

function editarNaoConformidade(ncId) {
    const nc = app.naoConformidades.find(n => n.id === ncId);
    if (!nc) return;

    const novoResponsavel = prompt("Responsável pela não-conformidade:", nc.responsavel || "");
    if (novoResponsavel !== null) {
        nc.responsavel = novoResponsavel.trim();
    }

    const novoStatus = prompt('Novo status (aberta/em-progresso/resolvida):', nc.status);
    if (novoStatus && ['aberta', 'em-progresso', 'resolvida'].includes(novoStatus)) {
        nc.status = novoStatus;

        if (novoStatus === 'resolvida' && !nc.dataConclusao) {
            nc.dataConclusao = new Date().toLocaleString('pt-BR');
        }
    }

    salvarDados();
    renderizarNaoConformidades();
    renderizarRelatorios();
}

function deletarNaoConformidade(ncId) {
    if (confirm('Tem certeza que deseja excluir esta não-conformidade?')) {
        app.naoConformidades = app.naoConformidades.filter(nc => nc.id !== ncId);
        salvarDados();
        renderizarNaoConformidades();
        renderizarRelatorios();
    }
}



function renderizarRelatorios() {
    const container = document.getElementById('relatorios-container');

    if (app.auditorias.length === 0) {
        container.innerHTML = '<p class="empty-state">Realize auditorias para gerar relatórios</p>';
        return;
    }

    const auditoriasConcluidas = app.auditorias.filter(a => a.status === 'concluída');
    const mediaAderencia = auditoriasConcluidas.length > 0 ?
        Math.round(auditoriasConcluidas.reduce((sum, a) => sum + a.percentualAderencia, 0) / auditoriasConcluidas.length) : 0;

    const ncsAbertas = app.naoConformidades.filter(nc => nc.status === 'aberta').length;
    const ncsEmProgresso = app.naoConformidades.filter(nc => nc.status === 'em-progresso').length;
    const ncsResolvidas = app.naoConformidades.filter(nc => nc.status === 'resolvida').length;
    const totalNcs = app.naoConformidades.length;

    const categoriasComNCs = {};
    app.naoConformidades.forEach(nc => {
        if (!categoriasComNCs[nc.categoria]) categoriasComNCs[nc.categoria] = 0;
        categoriasComNCs[nc.categoria]++;
    });

    const itemsAlta = app.naoConformidades.filter(nc => nc.importancia === 'Alta').length;
    const itemsMedia = app.naoConformidades.filter(nc => nc.importancia === 'Média').length;
    const itemsBaixa = app.naoConformidades.filter(nc => nc.importancia === 'Baixa').length;

    let html = `
        <div class="report-grid">
            <div class="report-card">
                <h3>Auditorias Concluídas</h3>
                <div class="value">${auditoriasConcluidas.length}</div>
                <div class="unit">de ${app.auditorias.length}</div>
            </div>
            <div class="report-card">
                <h3>Média de Aderência</h3>
                <div class="value">${mediaAderencia}%</div>
            </div>
            <div class="report-card">
                <h3>Total de Não-Conformidades</h3>
                <div class="value">${totalNcs}</div>
            </div>
            <div class="report-card">
                <h3>Taxa de Resolução</h3>
                <div class="value">${totalNcs > 0 ? Math.round((ncsResolvidas / totalNcs) * 100) : 0}%</div>
                <div class="unit">${ncsResolvidas} resolvidas</div>
            </div>
        </div>

        <h3 style="margin: var(--spacing-2xl) 0 var(--spacing-lg); font-size: 1.125rem; font-weight: 600;">Status de Não-Conformidades</h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--spacing-lg); margin-bottom: var(--spacing-2xl);">
            <div class="card" style="text-align: center;">
                <div style="font-size: 2rem; font-weight: 700; color: var(--color-danger);">${ncsAbertas}</div>
                <div style="font-size: 0.9rem; color: var(--color-text-light); margin-top: var(--spacing-sm);">Abertas</div>
            </div>
            <div class="card" style="text-align: center;">
                <div style="font-size: 2rem; font-weight: 700; color: var(--color-warning);">${ncsEmProgresso}</div>
                <div style="font-size: 0.9rem; color: var(--color-text-light); margin-top: var(--spacing-sm);">Em Progresso</div>
            </div>
            <div class="card" style="text-align: center;">
                <div style="font-size: 2rem; font-weight: 700; color: var(--color-success);">${ncsResolvidas}</div>
                <div style="font-size: 0.9rem; color: var(--color-text-light); margin-top: var(--spacing-sm);">Resolvidas</div>
            </div>
        </div>

        <h3 style="margin: var(--spacing-2xl) 0 var(--spacing-lg); font-size: 1.125rem; font-weight: 600;">Não-Conformidades por Importância</h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--spacing-lg); margin-bottom: var(--spacing-2xl);">
            <div class="card" style="border-left: 4px solid var(--color-danger);">
                <div style="font-size: 0.75rem; text-transform: uppercase; color: var(--color-text-light); font-weight: 600; margin-bottom: var(--spacing-sm);">Importância Alta</div>
                <div style="font-size: 1.75rem; font-weight: 700; color: var(--color-danger);">${itemsAlta}</div>
            </div>
            <div class="card" style="border-left: 4px solid var(--color-warning);">
                <div style="font-size: 0.75rem; text-transform: uppercase; color: var(--color-text-light); font-weight: 600; margin-bottom: var(--spacing-sm);">Importância Média</div>
                <div style="font-size: 1.75rem; font-weight: 700; color: var(--color-warning);">${itemsMedia}</div>
            </div>
            <div class="card" style="border-left: 4px solid var(--color-success);">
                <div style="font-size: 0.75rem; text-transform: uppercase; color: var(--color-text-light); font-weight: 600; margin-bottom: var(--spacing-sm);">Importância Baixa</div>
                <div style="font-size: 1.75rem; font-weight: 700; color: var(--color-success);">${itemsBaixa}</div>
            </div>
        </div>

        <h3 style="margin: var(--spacing-2xl) 0 var(--spacing-lg); font-size: 1.125rem; font-weight: 600;">Histórico de Auditorias</h3>
        <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; font-size: 0.9rem;">
                <thead>
                    <tr style="background-color: var(--color-bg); border-bottom: 2px solid var(--color-border);">
                        <th style="padding: var(--spacing-md); text-align: left; font-weight: 600;">Auditoria</th>
                        <th style="padding: var(--spacing-md); text-align: left; font-weight: 600;">Responsável</th>
                        <th style="padding: var(--spacing-md); text-align: left; font-weight: 600;">Aderência</th>
                        <th style="padding: var(--spacing-md); text-align: left; font-weight: 600;">Status</th>
                    </tr>
                </thead>
                <tbody>
                    ${app.auditorias.map(a => `
                        <tr style="border-bottom: 1px solid var(--color-border);">
                            <td style="padding: var(--spacing-md);">${a.nome}</td>
                            <td style="padding: var(--spacing-md);">${a.responsavel}</td>
                            <td style="padding: var(--spacing-md);">${a.percentualAderencia !== null ? a.percentualAderencia + '%' : '-'}</td>
                            <td style="padding: var(--spacing-md);">
                                <span class="badge ${a.status === 'concluída' ? 'badge-success' : 'badge-info'}">
                                    ${a.status === 'concluída' ? 'Concluída' : 'Em Progresso'}
                                </span>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;

    container.innerHTML = html;
}
