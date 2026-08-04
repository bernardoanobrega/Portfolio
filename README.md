# 👨‍💻 Portfólio Pessoal | Bernardo Abrahão

Um portfólio web responsivo e modular desenvolvido para apresentar meus projetos, habilidades técnicas e trajetória acadêmica. O foco do layout e da organização arquitetural é destacar soluções de Engenharia de Software, Inteligência Artificial e Segurança.

## 🚀 Funcionalidades

* **Arquitetura Orientada a Dados:** As seções de "Projetos" e "Conhecimentos" são geradas dinamicamente via módulos JavaScript (`projetos.js` e `conhecimentos.js`), separando o conteúdo da estrutura HTML e facilitando a escalabilidade.
* **Categorização de Habilidades:** Tecnologias e ferramentas agrupadas logicamente por área de atuação (Backend, IA, Infraestrutura), otimizando a leitura dinâmica por parte de recrutadores.
* **Design Responsivo (Mobile First):** Layout adaptável para dispositivos móveis, tablets e desktops.
* **Dark/Light Mode:** Alternância de tema integrada para conforto visual e acessibilidade.
* **Foco Acadêmico e Profissional:** Integração direta com redes profissionais e de pesquisa ( Instagram, GitHub, LinkedIn e Currículo Lattes).

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estrutura semântica e acessível.
* **CSS3:** Variáveis globais (`:root`), Flexbox, CSS Grid e transições suaves.
* **JavaScript (ES6+):** Uso de módulos para a lógica de edição, manipulação do DOM e injeção dinâmica de componentes.

## 📂 Organização do Código

Para manter o projeto escalável e evitar um arquivo HTML muito extenso, a estrutura de injeção de dados foi modularizada:

/
├── index.html            # Estrutura base
├── assets/
│   ├── css/
│   │   └── style.css     # Estilos, variáveis e tema
│   ├── js/
│   │   ├── main.js             # Lógica de interface (scroll, tema, menu)
│   │   ├── projetos.js         # Dados e renderização dinâmica dos projetos
│   │   └── conhecimentos.js    # Estrutura das células de habilidades
│   └── images/                 # Ícones vetoriais e imagens 

## ⚙️ Como Executar
O projeto é estático e não exige processos de build ou dependências externas.

Clone o repositório:

Bash
git clone [https://github.com/bernardoanobrega/nome-do-seu-repositorio.git](https://github.com/bernardoanobrega/Portfolio.git)
Abra a pasta do projeto.

Abra o arquivo index.html diretamente em seu navegador web.

Recomendação para desenvolvedores: Utilize a extensão Live Server no VS Code para visualizar as alterações em tempo real.

## 🤝 Contato
Email: abrahaobernardo89@gmail.com

LinkedIn: www.linkedin.com/in/bernardo-abrahão

Lattes:  http://lattes.cnpq.br/5112656279786177

## 📄 Licença
Este projeto está sob a licença MIT.
