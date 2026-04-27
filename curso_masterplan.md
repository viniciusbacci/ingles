# 🚀 Masterplan do Curso: Plataforma de Inglês
**Papel assumido:** Senior Full-Stack Developer, UX/UI Expert e English Teacher (20+ anos de experiência).

## 1. Estrutura Progressiva do Curso (O "Caminho do Herói")

Para criar uma experiência viciante (estilo Duolingo), o curso deve ser dividido em trilhas de aprendizado muito claras e gamificadas:

### Nível 1: Básico (Beginner - Sobrevivência 🎒)
**Foco:** Você será capaz de se apresentar, pedir informações, comprar coisas e descrever sua rotina. É o "Inglês de Sobrevivência".
*   **Módulo 1:** Greetings & First Words (Apresentações e palavras-chave).
*   **Módulo 2:** O temido "Verb To Be" (Desmistificando o Eu sou / Eu estou).
*   **Módulo 3:** My Routine (Present Simple, rotina diária e números).
*   **Módulo 4:** Food, Family & Clothes (Vocabulário cotidiano com Flashcards visuais).
*   **Checkpoint:** Desafio gamificado de conversação (chatbot básico).

### Nível 2: Intermediário (Intermediate - Conexão 💬)
**Foco:** Você parará de falar como um "robô". Aprenderá a contar histórias do passado, planos para o futuro e conectar ideias com naturalidade.
*   **Módulo 5:** Past Memories (Simple Past, verbos irregulares - sem decoreba, mas com contexto).
*   **Módulo 6:** Future Plans (Will vs Going To, planejamento de viagens).
*   **Módulo 7:** Giving Options (Verbos Modais: Can, Should, Must).
*   **Módulo 8:** Fluent Listening (Compreensão de nativos falando rápido - *Connected Speech*).

### Nível 3: Avançado (Advanced - Fluência Natural 🎯)
**Foco:** Você poderá debater filosofia, fazer reuniões de negócios e até entender gírias e piadas.
*   **Módulo 9:** Present Perfect (O tempo verbal que não existe no português).
*   **Módulo 10:** Idioms & Phrasal Verbs (Expressões idiomáticas do dia a dia).
*   **Módulo 11:** Business English & Debates.

---

## 4. UX/UI da Aplicação (Design Focado em Engajamento)

> **Nota:** No prompt atual não havia um arquivo de imagem anexado, no entanto, conectando o contexto do seu projeto SPA (Single Page Application) "Dark Academy" que vínhamos discutindo anteriormente, proponho a seguinte análise e melhoria:

1.  **Micro-interações de Feedback (Crucial):** Quando o usuário erra no app (estilo Duolingo), a tela treme sutilmente e um painel vermelho sobe com um "pop" sonoro. Se acerta, uma animação fluida verde (com som de sino) aparece. Implemente haptics (no mobile) e sons curtos.
2.  **Clareza Visual (Dark Academy):** Como seu app usa esse tema, use tons de *Charcoal* (cinza-escuro) para o fundo dos cards de questões e textos em *Off-white* (para não fadigar o olho). Use cores de "Ação" contrastantes (como Dourado/Gema ou Verde Esmeralda) para o botão de "Confirmar".
3.  **Barra de Progresso Visível:** O usuário sempre desiste quando não sabe onde a lição termina. Ponha uma *Progress Bar* robusta no topo (Ex: preenchendo de amarelo escuro).
4.  **Botão de Seleção de Nível:** A Home deve ter caminhos separados ("Beginner", "Intermediate"). Na UI, os níveis futuros devem estar "Bloqueados" (com um ícone de cadeado) para gerar desejo de destravar (gatilho mental de encerramento).

---

## 5. Bugs, Problemas Frequentes e Soluções (Visão Full-Stack Dev)

Considerando a estrutura de apps educacionais construídos em frontends como React/Vite (como é o caso da sua SPA):

*   **⚠️ Bug 1: Recarregar a página apaga o progresso (State Loss).**
    *   *Solução:* Use o `localStorage` (ou IndexedDB) acoplado a um estado global para salvar o progresso temporariamente. Se o app recarregar (F5 acidental), o aluno volta exatamente na mesma pergunta.
*   **⚠️ Bug 2: Randomização Falha (Repetição da mesma questão).**
    *   *Solução:* Nunca faça `Math.random()` puro num array de questões. Use um algoritmo de *Shuffle* (como o Fisher-Yates) para embaralhar a array de IDs no início da lição e vá tirando com `.pop()`.
*   **⚠️ Bug 3: Botões clicados múltiplas vezes gerando múltiplos XPs.**
    *   *Solução:* Adicione uma flag de bloqueio ou `disabled={loading}` no botão de "Checar Resposta" imediatamente após o clique, durando o tempo inteiro da animação.

---

## 6. Arquitetura Técnica Recomendada

Se fôssemos escalar sua SPA:

1.  **Tecnologia Ideal:** React + Vite (para velocidade) ou Next.js (se for inserir SEO/Blogs de inglês). Como você está construindo uma aplicação ágil, **React/Vite** é soberano.
2.  **Clean Code e Organização:**
    *   **Separe os dados da lógica:** Nunca deixe as questões hardcoded no componente visual. Exatamente por isso, ***gerei um banco de dados real em JSON separado neste projeto***. Basta fazer `import questions from './questoes_basico.json'`.
    *   **Componentização limpa:** Crie módulos pequenos: `<QuestionCard />`, `<ProgressBar />`, e `<FeedbackModal />`.
3.  **CSS/Estilos:** Vanilla CSS modular ou **Tailwind CSS** (ótimo para manter a fluidez de componentes educacionais do celular pro desktop).

---

## 7. Melhoria do Sistema de Aprendizado

1.  **Repetição Espaçada (SRS - Spaced Repetition System):** Se o usuário errar a questão "id: 42" no meio da lição, desenvolva um algoritmo que coloque ela novamente no final do array de questões em execução (empurre pro fim da fila), obrigando a pessoa a ver e acertar AQUELA questão antes de terminar o módulo.
2.  **Gamificação Pesada:**
    *   *XP:* Ganhe +10XP por lição limpa, +2XP extras se acertar em menos de 10 segundos.
    *   *Streak (Ofensiva):* Chamas literais no topo da tela indicando os dias seguidos de estudo (Isso aumenta em 40% a retenção).
3.  **Feedback Inteligente:** Quando errar, o modal não deve dizer apenas "Erro. A resposta é X". Deve mostrar uma *Explicação Pedagógica* bilíngue com uma *Dica Prática*.

---

## 8. Referências de Qualidade usadas na estruturação:

*   **Duolingo:** Inspiração primária para a trilha, gamificação (Streaks/Ofensivas), e UX da tela de lição (Apenas 1 ação principal por tela).
*   **Babbel:** Referência de profundidade de gramática, explicando os "porquês" na língua materna (inglês/português combinados no feedback).
*   **Memrise:** Foco forte em Mnemônicos (Dicas de memória) — por isso adicionei um alerta de "💡 Dica" exclusivo para CADA UMA das 100 perguntas criadas.
