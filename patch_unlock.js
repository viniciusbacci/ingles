const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');

// 1. Remove lock logic for modules unconditionally.
// In renderHome, we have: `let isLocked = displayIdx > 0 && prevScore < 70;`
// We will replace it with `let isLocked = false; // Desbloqueado para testes`
content = content.replace(
    /let isLocked = displayIdx > 0[^]*?< 70;/,
    'let isLocked = false; // DESBLOQUEADO PARA TESTES'
);

// 2. Fix the conversation mode
// The user has 'const conversations = {'
// we replace its entire block
content = content.replace(
    /const conversations = \{[\s\S]*?\};/,
    `const conversations = {
    m4: { scenario: 'Saying hello at a coffee shop', avatar: '☕', dialogue: [
        { role: 'T', text: 'Hello! Welcome to our coffee shop. What can I get for you today?' },
        { role: 'S', options: [
            { text: 'Hi! I would like a cup of coffee, please.', score: 10 },
            { text: 'Give me coffee.', score: 0 }
        ]},
        { role: 'T', text: 'Sure! Would you like it hot or iced?' },
        { role: 'S', options: [
            { text: 'I will take it hot, thank you.', score: 10 },
            { text: 'Hot water.', score: 0 }
        ]},
        { role: 'T', text: 'Here is your coffee. Have a great day!' },
        { role: 'S', options: [
            { text: 'Thanks! You too! Goodbye.', score: 10 },
            { text: 'Ok bye.', score: 5 }
        ]}
    ]},
    m0: { scenario: 'Ordering food at a restaurant', avatar: '🍔', dialogue: [
        { role: 'T', text: 'Are you ready to order?' },
        { role: 'S', options: [
            { text: 'Yes, I would like a burger and fries.', score: 10 },
            { text: 'No, go away.', score: 0 }
        ]},
        { role: 'T', text: 'Would you like anything to drink?' },
        { role: 'S', options: [
            { text: 'Just a glass of water, please.', score: 10 },
            { text: 'No.', score: 5 }
        ]}
    ]},
    m1: { scenario: 'Asking for directions', avatar: '🗺️', dialogue: [
        { role: 'T', text: 'Excuse me, do you know where the train station is?' },
        { role: 'S', options: [
            { text: 'Yes, go straight and turn left at the corner.', score: 10 },
            { text: 'I am lost too.', score: 5 }
        ]}
    ]},
    m2: { scenario: 'Booking a hotel room', avatar: '🏨', dialogue: [
        { role: 'T', text: 'Welcome! Do you have a reservation?' },
        { role: 'S', options: [
            { text: 'Yes, under the name John.', score: 10 },
            { text: 'I want a room.', score: 0 }
        ]}
    ]},
    m3: { scenario: 'Job interview', avatar: '👔', dialogue: [
        { role: 'T', text: 'Tell me about your previous experience.' },
        { role: 'S', options: [
            { text: 'I have worked as a manager for 5 years.', score: 10 },
            { text: 'I have no experience.', score: 0 }
        ]}
    ]}
};`
);

let convMatch = content.match(/function renderConversation\(\)[\s\S]*?(?=function \w+\(\))/);
if (!convMatch) {
    // maybe it's at the end of the file or slightly different
}

fs.writeFileSync('index.html', content);
console.log('Unlocked and populated conversations.');
