const corpoTabela = document.getElementById('corpo-tabela');

function carregarProdutos() {
     
    fetch('http://localhost:8080/api/produtos')
        .then(resposta => resposta.json()) 
        .then(produtos => {
            
            corpoTabela.innerHTML = '';

            produtos.forEach(produto => {
                
                const linha = document.createElement('tr');
                 
                
                linha.innerHTML = `
                    <td>${produto.id}</td>
                    <td>${produto.nome}</td>
                    <td>${produto.quantidade}</td>
                    <td>R$ ${Number(produto.preco).toFixed(2)}</td>
                    <td>
                        <button onclick="prepararEdicao(${produto.id}, '${produto.nome}', ${produto.quantidade}, ${produto.preco})" class="btn btn-warning btn-sm">Editar</button>
                        <button onclick="deletarProduto(${produto.id})" class="btn btn-danger btn-sm">Excluir</button>
                    </td>
                `;
                
                corpoTabela.appendChild(linha);
            });
        })
        .catch(erro => console.error('Erro na comunicação com a API:', erro));
}

carregarProdutos();

const formProduto = document.getElementById('form-produto');

formProduto.addEventListener('submit', function(event) {
    event.preventDefault(); 

    
    const idFantasma = document.getElementById('produto-id').value;

    
    const produtoDigitado = {
        nome: document.getElementById('nome').value,
        quantidade: document.getElementById('quantidade').value,
        preco: document.getElementById('preco').value
    };

    
    let urlDaApi = 'http://localhost:8080/api/produtos';
    let metodoDaApi = 'POST';

    
    if (idFantasma !== "") {
        urlDaApi = `http://localhost:8080/api/produtos/${idFantasma}`; 
        metodoDaApi = 'PUT'; 
    }

    
    fetch(urlDaApi, {
        method: metodoDaApi,
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(produtoDigitado)
    })
    .then(() => {
        
        formProduto.reset(); 
        document.getElementById('produto-id').value = ''; 
        document.querySelector('#form-produto button').textContent = 'Cadastrar Peça no Estoque'; 
        
        
        carregarProdutos(); 
    })
    .catch(erro => console.error('Erro ao salvar ou atualizar:', erro));
});
function deletarProduto(id) {
    
    if (confirm('Tem certeza que deseja excluir esta peça do estoque?')) {
        
        
        fetch(`http://localhost:8080/api/produtos/${id}`, {
            method: 'DELETE'
        })
        .then(() => {
            
            carregarProdutos();
        })
        .catch(erro => console.error('Erro ao excluir:', erro));
    }
    
}
function prepararEdicao(id, nome, quantidade, preco) {
    
    document.getElementById('produto-id').value = id; 
    
    document.getElementById('nome').value = nome;
    document.getElementById('quantidade').value = quantidade;
    document.getElementById('preco').value = preco;

    document.querySelector('#form-produto button').textContent = 'Salvar Alterações';
}