let cardcontainer = document.querySelector('main'); // Seleciona o container principal dos cards
let dados = [];
const searchInput = document.querySelector('#campo-busca'); // Seleciona o input de busca pelo ID
const searchButton = document.querySelector('#botao-busca'); // Seleciona o botão de busca

async function iniciarBusca() {
    try {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
        // renderizarCards(dados); // REMOVIDO: Não renderiza mais os cards na inicialização

        // Adiciona um evento de clique no botão de busca
        searchButton.addEventListener('click', filtrarDados);

        // Adiciona um evento para a tecla "Enter" no campo de busca
        searchInput.addEventListener('keyup', (event) => {
            if (event.key === "Enter") filtrarDados();
        });
    } catch (error) {
        console.error("Erro ao buscar dados:", error);
    }
}

function renderizarCards(dados) {
    // Itera sobre cada objeto 'dado' dentro do array 'dados'
    cardcontainer.innerHTML = ""; // Limpa o container antes de renderizar novos cards

    for (let dado of dados) {
        let article = document.createElement("article"); // Corrigido: createElement
        // O conteúdo agora é dinâmico, usando os dados de cada item
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p><strong>Ano de criação:</strong> ${dado.data_criacao}</p>
            <p>${dado.descricao}</p>
            <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;

        cardcontainer.appendChild(article);
    }
}

function filtrarDados() {
    const termoBusca = searchInput.value.toLowerCase(); // Pega o valor do input e converte para minúsculas

    // Se a busca estiver vazia, limpa os resultados e não faz mais nada.
    if (termoBusca.trim() === "") {
        renderizarCards([]); // Passa um array vazio para limpar a tela
        return;
    }

    // Filtra o array 'dados'
    const dadosFiltrados = dados.filter(dado => {
        // Verifica se o termo de busca existe no nome ou na descrição (ignorando maiúsculas/minúsculas)
        return dado.nome.toLowerCase().includes(termoBusca) || dado.descricao.toLowerCase().includes(termoBusca);
    });

    renderizarCards(dadosFiltrados); // Renderiza apenas os cards filtrados
}

// Chama a função para iniciar todo o processo
iniciarBusca();