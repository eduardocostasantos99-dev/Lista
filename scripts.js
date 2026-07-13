
// IMPORTANTE: Mantenha o seu ID ativo do CrudCrud
const API_URL = 'https://crudcrud.com/api/74a33bb15f9945a8805b6d193cf7b81c/clientes';

// Seleção de elementos do HTML
const clientForm = document.getElementById('client-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone'); // Captura o campo de Telefone
const cepInput = document.getElementById('cep');     // Captura o campo de CEP
const tableBody = document.getElementById('client-table-body');

// 1. LISTAR CLIENTES (GET)
async function fetchClients() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Erro ao buscar clientes');
        
        const clients = await response.json();
        renderTable(clients);
    } catch (error) {
        console.error('Erro na requisição GET:', error);
    }
}

// Desenha a tabela com os dados corretos
function renderTable(clients) {
    tableBody.innerHTML = ''; 

    if (clients.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="5" style="text-align:center;">Nenhum cliente cadastrado.</td></tr>`;
        return;
    }

    clients.forEach(client => {
        const row = document.createElement('tr');
        
        // Se o campo não existir no banco de dados antigo, mostra um '-'
        const phone = client.phone || '-';
        const cep = client.cep || '-';

        row.innerHTML = `
            <td>${client.name}</td>
            <td>${client.email}</td>
            <td>${phone}</td>
            <td>${cep}</td>
            <td>
                <button class="btn btn-danger" onclick="deleteClient('${client._id}')">Excluir</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// 2. CADASTRAR CLIENTE (POST)
clientForm.addEventListener('submit', async (event) => {
    event.preventDefault(); 

    // Cria o objeto exatamente com os valores digitados nas caixas de texto
    const newClient = {
        name: nameInput.value,
        email: emailInput.value,
        phone: phoneInput.value, // Pega o telefone digitado
        cep: cepInput.value      // Pega o CEP digitado
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newClient)
        });

        if (!response.ok) throw new Error('Erro ao salvar o cliente');

        clientForm.reset(); // Limpa as caixas de texto do formulário
        fetchClients();     // Atualiza a tabela com o novo cliente
        
    } catch (error) {
        console.error('Erro na requisição POST:', error);
        alert('Erro ao cadastrar cliente.');
    }
});

// 3. EXCLUIR CLIENTE (DELETE)
async function deleteClient(id) {
    if (!confirm('Tem certeza que deseja excluir este cliente?')) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) throw new Error('Erro ao deletar o cliente');

        fetchClients();

    } catch (error) {
        console.error('Erro na requisição DELETE:', error);
        alert('Não foi possível excluir o cliente.');
    }
}

// Inicialização automática
fetchClients();