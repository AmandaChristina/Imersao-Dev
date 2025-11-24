let dados = []; //ponto e vírgula por convenção, boas práticas.
let cardContainer = document.querySelector(".card-container");

// Função para buscar os dados do JSON e renderizar os cards iniciais
async function buscarDados() {

    if (dados.length === 0) {
        try {
            let resposta = await fetch("data.json");
            dados = await resposta.json();

        } catch (error) {
            console.error("Erro ao buscar os dados:", error);
            cardContainer.innerHTML = "<p>Houve um erro ao carregar as linguagens. Tente novamente mais tarde.</p>";
        }

    }

    const termoBusca = document.getElementById('campo-busca').value.toLowerCase();

    const dadosFiltrados = dados.filter(dado => {
        return dado.nome.toLowerCase().includes(termoBusca) ||
            dado.descricao.toLowerCase().includes(termoBusca);
    });

    renderizarCards(dadosFiltrados);

}


function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes

    //Não conhecia essa estrutura de for
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        //Templates Strings
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p>${dado.ano}</p>
            <p>${dado.descricao}</p>
            <a href="${dado.link}" target="_blank">Saiba mais</a>
        `

        cardContainer.appendChild(article);
    }
}
