const fs = require('fs');

try {
    const questoesBasico = fs.readFileSync('questoes_basico.json', 'utf8');
    const questoes = JSON.parse(questoesBasico);

    const mappedQuestions = questoes.map((q, idx) => {
        let expParts = q.exp.split('💡 Dica:');
        let explanation = expParts[0].trim();
        let tip = expParts.length > 1 ? expParts[1].trim() : '';
        
        let badgeType = "Grammar";
        if (q.topic && q.topic.toLowerCase().includes("vocabulary")) badgeType = "Vocabulary";
        else if (q.topic) badgeType = q.topic;
        
        return {
            id: "m4_q" + idx,
            type: badgeType,
            question: q.q,
            options: q.opt,
            correct: q.ans,
            explanation: explanation,
            tip: tip
        };
    });

    let htmlContent = fs.readFileSync('index.html', 'utf8');

    // Only inject if not already injected
    if (!htmlContent.includes("const m4_data =")) {
        const injection = "const m4_data = " + JSON.stringify(mappedQuestions, null, 4) + ";\n\n";
        htmlContent = htmlContent.replace(/const mock_questions = \[/, injection + "const mock_questions = [");
        htmlContent = htmlContent.replace(/m4:\s*mock_questions,([^]*?\/\/ TODO: Load from questoes_basico\.json)?/, "m4: m4_data,");
        
        fs.writeFileSync('index.html', htmlContent);
        console.log('Questions injected successfully!');
    } else {
        console.log('m4_data already exists in index.html');
    }
} catch (e) {
    console.error("Error:", e);
}
