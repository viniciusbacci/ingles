const fs = require('fs');
let content = fs.readFileSync('index.html', 'utf8');

// 1. Replace modulesList
content = content.replace(
    /const modulesList = \[\s*\{ id: 0.*?\];/s,
    `const modulesList = [
    { id: 4, order: 0, level: 'Beginner', desc: 'Start from zero. Learn basic words, greetings and simple sentences.', tag: '🟡', color: '#FCD34D' },
    { id: 0, order: 1, level: 'Pre-Intermediate', desc: 'Build the foundations. Verbs, basics, and common phrases.', tag: '🟢', color: '#4ADE80' },
    { id: 1, order: 2, level: 'Intermediate', desc: 'Expand your vocabulary. Tenses, modals, and conditional logic.', tag: '🔵', color: '#60A5FA' },
    { id: 2, order: 3, level: 'Upper-Intermediate', desc: 'Express nuance. Phrasal verbs, complex grammar, and idioms.', tag: '🟣', color: '#C084FC' },
    { id: 3, order: 4, level: 'Advanced', desc: 'Mastery. Academic vocabulary, subtleties, and absolute fluency.', tag: '🔴', color: '#F87171' }
];`
);

// 2. Replace state init
content = content.replace(
    /let state = JSON\.parse\(localStorage\.getItem\('englishAppState'\)\) \|\| \{[\s\S]*?score: \{ m0: 0, m1: 0, m2: 0, m3: 0 \},/,
    `let state = JSON.parse(localStorage.getItem('englishAppState')) || {
    currentModule: 4,
    currentQuestion: 0,
    score: { m0: 0, m1: 0, m2: 0, m3: 0, m4: 0 },`
);

// 3. Replace questions object
content = content.replace(
    /const questions = \{.*?\};/s,
    `const questions = {
    m4: mock_questions, // TODO: Load from questoes_basico.json
    m0: m0_data,
    m1: mock_questions,
    m2: mock_questions,
    m3: mock_questions
};`
).replace(
    /const conversations = \{\n\s*m0:/,
    "const conversations = {\n    m4: { scenario: 'Saying hello at a coffee shop', avatar: '☕', dialogue: [] },\n    m0:"
);

// 4. Update renderHome
content = content.replace(
    /function renderHome\(\) \{[\s\S]*?QS\('#modules-list'\)\.innerHTML = html;\n\}/s,
    `function renderHome() {
    let html = '';
    let isReviewing = (state.currentQuestion > 0 && state.currentQuestion < questions[\`m\${state.currentModule}\`].length && state.view !== 'result');
    
    QS('#home-action-btn').style.display = isReviewing ? 'block' : 'none';
    
    let sortedModules = [...modulesList].sort((a, b) => a.order - b.order);
    
    sortedModules.forEach((mod, displayIdx) => {
        let logicalId = mod.id;
        
        let prevModLogicalId = displayIdx > 0 ? sortedModules[displayIdx-1].id : null;
        let prevScore = prevModLogicalId !== null ? state.score[\`m\${prevModLogicalId}\`] : 100;
        
        let isLocked = displayIdx > 0 && prevScore < 70;
        let qCount = questions[\`m\${logicalId}\`] ? questions[\`m\${logicalId}\`].length : 0;
        
        let answeredCount = 0;
        for(let i=0; i < qCount; i++) {
            if(state.answered[\`m\${logicalId}_q\${i}\`]) answeredCount++;
        }
        
        let progress = (qCount > 0) ? (answeredCount / qCount) * 100 : 0;
        let completed = answeredCount === qCount && qCount > 0 && state.score[\`m\${logicalId}\`] >= 70;

        html += \`
        <div class="module-card \${isLocked ? 'locked' : ''}" onclick="\${isLocked ? '' : \`goToModule(\${logicalId})\`}">
            <div class="module-header">
                <h3 style="color: \${mod.color}">\${mod.tag} \${mod.level}</h3>
                \${completed ? '<span style="font-size: 20px;">🏆</span>' : ''}
            </div>
            <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 12px;">\${mod.desc}</p>
            \${progress > 0 && !completed ? \`<div class="progress-track"><div class="progress-fill" style="width: \${progress}%; background: \${mod.color}"></div></div>\` : ''}
            \${isLocked ? '<div class="locked-overlay"><span style="margin-right: 8px;">🔒</span> Score 70% in previous level</div>' : ''}
        </div>
        \`;
    });
    
    QS('#modules-list').innerHTML = html;
}`
);

// 5. Update renderModuleIntro
content = content.replace(
    /let mod = modulesList\[state\.currentModule\];/g,
    `let mod = modulesList.find(m => m.id === state.currentModule) || modulesList[0];`
);

fs.writeFileSync('index.html', content);
console.log('Update Complete.');
