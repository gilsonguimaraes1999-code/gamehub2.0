
// --- FUNÇÕES DE CRIAÇÃO DE PAÍS E CIDADE COM MODAL ---
async function adicionarPais(nome) {
    showLoadingModal(true);
    try {
        const res = await fetch(ENDPOINT, {
            method: 'POST',
            body: JSON.stringify({ action: 'criarPais', nome: nome })
        });
        const data = await res.json();
        if(data.success) {
            alert('País criado: ' + data.data.nome);
            atualizarListaDePaises();
        } else {
            alert(data.message);
        }
    } finally {
        showLoadingModal(false);
    }
}

async function adicionarCidade(paisId, nome) {
    showLoadingModal(true);
    try {
        const res = await fetch(ENDPOINT, {
            method: 'POST',
            body: JSON.stringify({ action: 'criarCidade', paisId: paisId, nome: nome })
        });
        const data = await res.json();
        if(data.success) {
            alert('Cidade criada: ' + data.data.cidade);
            atualizarListaDeCidades(paisId);
        } else {
            alert(data.message);
        }
    } finally {
        showLoadingModal(false);
    }
}

// Função exemplo de modal
function showLoadingModal(show) {
    const modal = document.getElementById('loadingModal');
    if(modal) modal.style.display = show ? 'block' : 'none';
}
