const fs = require('fs');
let content = fs.readFileSync('index.html', 'utf8');

// The conversation structure needs `speaker: 'npc'` and `choices: [...]`
content = content.replace(
    /const conversations = \{[\s\S]*?\};/,
    `const conversations = {
    m4: { scenario: 'Saying hello', avatar: '☕', dialogue: [
        { speaker: 'npc', text: 'Hello! Welcome. What can I get for you today?' },
        { speaker: 'player', choices: [
            { text: 'Hi! I would like a coffee, please.', score: 10, feedback: 'Perfect!' },
            { text: 'Give coffee.', score: 0, feedback: 'Too rude in English.' }
        ]},
        { speaker: 'npc', text: 'Sure! Would you like it hot or iced?' },
        { speaker: 'player', choices: [
            { text: 'I will take it hot, thank you.', score: 10, feedback: 'Great response.' },
            { text: 'Hot water.', score: 0, feedback: 'Not clear.' }
        ]}
    ]},
    m0: { scenario: 'Ordering food', avatar: '🍔', dialogue: [
        { speaker: 'npc', text: 'Are you ready to order?' },
        { speaker: 'player', choices: [
            { text: 'Yes, I would like a burger.', score: 10, feedback: 'Very polite.' },
            { text: 'No.', score: 5, feedback: 'A bit blunt.' }
        ]}
    ]},
    m1: { scenario: 'Asking for directions', avatar: '🗺️', dialogue: [
        { speaker: 'npc', text: 'Excuse me, where is the station?' },
        { speaker: 'player', choices: [
            { text: 'Go straight and turn left.', score: 10, feedback: 'Clear directions.' },
            { text: 'I dont know.', score: 5, feedback: 'Okay, but try to be helpful.' }
        ]}
    ]},
    m2: { scenario: 'Hotel check-in', avatar: '🏨', dialogue: [
        { speaker: 'npc', text: 'Welcome! Do you have a reservation?' },
        { speaker: 'player', choices: [
            { text: 'Yes, under John.', score: 10, feedback: 'Perfect.' },
            { text: 'I want a room.', score: 0, feedback: 'A bit aggressive.' }
        ]}
    ]},
    m3: { scenario: 'Job interview', avatar: '👔', dialogue: [
        { speaker: 'npc', text: 'Tell me about yourself.' },
        { speaker: 'player', choices: [
            { text: 'I am a dedicated professional.', score: 10, feedback: 'Good start.' },
            { text: 'I need money.', score: 0, feedback: 'Not professional.' }
        ]}
    ]}
};`
);

fs.writeFileSync('index.html', content);
console.log('Fixed conversation structures.');
