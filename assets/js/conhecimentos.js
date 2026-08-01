export function conhecimentos(section) {
  // Estrutura de dados: Áreas contendo suas respectivas habilidades
  const areasDeConhecimento = [
    {
      titulo: "Backend & Engenharia de Software",
      habilidades: [
        { nome: "Java", icone: "./assets/images/java.png", nivel: "Intermediário", exp: "Projetos & POO" },
        { nome: "SQL / PostgreSQL", icone: "./assets/images/sql.png", nivel: "Intermediário", exp: "Modelagem Relacional" },
        { nome: "Spring / Flask", icone: "./assets/images/spring.png", nivel: "Básico", exp: "APIs REST" }
      ]
    },
    {
      titulo: "Inteligência Artificial & Dados",
      habilidades: [
        { nome: "Python", icone: "./assets/images/python.png", nivel: "Intermediário", exp: "Scripts & IA" },
        { nome: "Scikit-learn & Pandas", icone: "./assets/images/scikit.png", nivel: "Intermediário", exp: "Modelos de ML" },
        { nome: "C / C++", icone: "./assets/images/c.png", nivel: "Intermediário", exp: "Estruturas de Dados" }
      ]
    },
    {
      titulo: "Infraestrutura & Segurança",
      habilidades: [
        { nome: "Docker", icone: "./assets/images/docker.png", nivel: "Básico", exp: "Projetos" },
        { nome: "AWS Cloud", icone: "./assets/images/aws.png", nivel: "Básico", exp: "Cloud Practitioner" },
        { nome: "Cybersegurança", icone: "./assets/images/security.png", nivel: "Básico", exp: "Pesquisa & Vulnerabilidades" },
      ]
    },
    {
      titulo: "Ferramentas e outros",
      habilidades: [
        { nome: "Inglês", icone: "./assets/images/bandeira_americana.png", nivel: "B2", exp: "MET test" },
        { nome: "AWS Cloud", icone: "./assets/images/aws.png", nivel: "Básico", exp: "Cloud Practitioner" },
        { nome: "Git & GitHub", icone: "./assets/images/git.png", nivel: "Avançado", exp: "Versionamento" }
      ]
    }
  ];

  // Geração dinâmica do HTML baseada nos arrays acima
  const cardsHtml = areasDeConhecimento.map(area => `
    <div class="skills-card">
      <h3 class="skills-card-title">${area.titulo}</h3>
      <div class="skills-list">
        ${area.habilidades.map(hab => `
          <div class="skill-row">
            <div class="skill-info">
              <!-- Certifique-se de ter essas imagens na pasta assets/images/ -->
              <img src="${hab.icone}" alt="Ícone ${hab.nome}" class="skill-icon" onerror="this.style.display='none'" />
              <div>
                <h4 class="skill-name">${hab.nome}</h4>
                <span class="skill-exp">${hab.exp}</span>
              </div>
            </div>
            <div class="skill-badge">${hab.nivel}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  // Injeção na tela
  section.innerHTML = `
    <header>
      <h2>Conhecimentos</h2>
    </header>
    <div class="content">
      <div class="skills-container">
        ${cardsHtml}
      </div>
    </div>
  `;
}