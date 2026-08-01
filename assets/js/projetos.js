export function projetos(section) {
  // 1. BANCO DE DADOS DOS SEUS PROJETOS
  // Para instanciar um novo projeto, basta copiar um bloco {...} e preencher!
  const meusProjetos = [
    {
      titulo: "Treinamento de modelos para previsão de consumo de energia elétrica",
      imagem: "./assets/images/projects/mL_PJME.png", // Atualize com o caminho da sua imagem
      linkGithub: "https://github.com/bernardoanobrega/PJME_consumption_prediction_ML",
      linkDeploy: "", // Se o sistema for on-premise/rodar apenas localmente, deixe vazio
      descricao: "O melhor modelo atingiu uma acurácia de aproximadamente 85%, possibilitando a aplicação comercial e prática",
      tecnologias: "Regressão Linear, Random Forest, XGBoost, Árvore de Decisão"
    },
    {
      titulo: "Portifólio Pessoal",
      imagem: "./assets/images/projects/portifolio.png", // Atualize com o caminho da sua imagem
      linkGithub: "",
      linkDeploy: "", // Se o sistema for on-premise/rodar apenas localmente, deixe vazio
      descricao: "Portifólio pessoal desenvolvido para apresentar meus projetos, pesquisas e habilidades. O projeto se destaca pelo design responsivo e boas práticas de desenvolvimento",
      tecnologias: "HTML, CSS, JavaScript"
    }
    // Adicione os próximos projetos aqui em cima separando por vírgula
  ];

  // 2. ÍCONES REUTILIZÁVEIS
  // Isolamos os SVGs massivos para não poluir a leitura do código
  const iconeGithub = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path fill="none" d="M0 0h24v24H0z" /><path d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.338 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.026a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.024 2.75-1.024.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.337 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.574.688.474A10.016 10.016 0 0 0 22 12c0-5.525-4.475-10-10-10z" fill="rgba(255,255,255,1)"/></svg>`;
  const iconeDeploy = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path fill="none" d="M0 0h24v24H0z" /><path d="M12 3c5.392 0 9.878 3.88 10.819 9-.94 5.12-5.427 9-10.819 9-5.392 0-9.878-3.88-10.819-9C2.121 6.88 6.608 3 12 3zm0 16a9.005 9.005 0 0 0 8.777-7 9.005 9.005 0 0 0-17.554 0A9.005 9.005 0 0 0 12 19zm0-2.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9zm0-2a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"/></svg>`;

  // 3. MONTAGEM DINÂMICA DO HTML
  // O map() percorre seu array e constrói um card padronizado para cada projeto
  const cardsDinâmicos = meusProjetos.map(projeto => `
    <div class="card">
      <h3>${projeto.titulo}</h3>
      <div class="img-wrapper">
        <img src="${projeto.imagem}" alt="Imagem do projeto ${projeto.titulo}." />
        <div class="buttons">
          ${projeto.linkGithub ? `<a href="${projeto.linkGithub}" target="_blank" title="Repositório no Github">${iconeGithub}</a>` : ''}
          ${projeto.linkDeploy ? `<a href="${projeto.linkDeploy}" target="_blank" title="Ver Projeto">${iconeDeploy}</a>` : ''}
        </div>
      </div>
      <p>${projeto.descricao}</p>
      <p>${projeto.tecnologias}</p>
    </div>
  `).join('');

  // 4. INJEÇÃO NA TELA
  section.innerHTML = `
    <header>
      <h2>Projetos</h2>
    </header>
    <div class="content">
      <div class="cards">
        ${cardsDinâmicos}
        <div class="card">
          <h3>Em breve...</h3>
          <p>
            Aprendizado constante! <br />
            Em breve muitos outros projetos.
          </p>
        </div>
      </div>
    </div>
  `;
}