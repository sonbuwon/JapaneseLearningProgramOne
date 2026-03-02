const readline = require('readline');
const database = require('./jdatabase.js');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Promise wrapper function to handle terminal input synchronously
const askQuestion = (query) => new Promise(resolve => rl.question(query, resolve));

// Function to shuffle an array randomly (Fisher-Yates shuffle)
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

async function startProgram() {
    console.log("===================================");
    console.log("  Japanese Memorization Program    ");
    console.log("===================================\n");

    // 1. Get all topics from the database dynamically
    const topics = Object.keys(database);
    
    // Check if the database has any data
    if (topics.length === 0) {
        console.log("No data found in jdatabase.js.");
        rl.close();
        return;
    }

    // Generate dynamic topic menu string
    let topicMenu = "Select a topic (";
    topics.forEach((topic, index) => {
        topicMenu += `${index + 1}: ${topic}`;
        if (index < topics.length - 1) topicMenu += ", ";
    });
    topicMenu += "): ";

    // 2. Select topic dynamically
    let topicChoice = parseInt(await askQuestion(topicMenu), 10);
    
    // Validate user input for topic selection
    while (isNaN(topicChoice) || topicChoice < 1 || topicChoice > topics.length) {
        console.log("Invalid choice. Please enter a valid number.");
        topicChoice = parseInt(await askQuestion(topicMenu), 10);
    }
    
    // Set up the selected data based on the user's choice
    const selectedTopicKey = topics[topicChoice - 1];
    const originalData = database[selectedTopicKey];
    const topicName = selectedTopicKey;

    // 3. Select execution mode (Order)
    let orderChoice = '';
    while (orderChoice !== '1' && orderChoice !== '2') {
        orderChoice = await askQuestion("Select a mode (1: Sequential, 2: Random): ");
    }

    // 4. Select display mode (Language order)
    let displayChoice = '';
    while (displayChoice !== '1' && displayChoice !== '2') {
        displayChoice = await askQuestion("Select display order (1: Korean first, 2: Japanese first): ");
    }
    const isKoreanFirst = (displayChoice === '1');

    // 5. Data setup
    const playData = (orderChoice === '2') ? shuffleArray(originalData) : [...originalData];
    const modeName = (orderChoice === '1') ? "Sequential" : "Random";
    const displayModeName = isKoreanFirst ? "Korean -> Japanese" : "Japanese -> Korean";

    console.log(`\n[ Starting ${topicName} - ${modeName} - ${displayModeName} learning! ]`);
    
    if (isKoreanFirst) {
        console.log("(The Korean meaning will appear first. Press Enter to see the Japanese answer, and press Enter again to move to the next one.)\n");
    } else {
        console.log("(The Japanese word/sentence will appear first. Press Enter to see the Korean meaning, and press Enter again to move to the next one.)\n");
    }

    // 6. Learning loop
    for (let i = 0; i < playData.length; i++) {
        const item = playData[i];
        
        if (isKoreanFirst) {
            // Output Korean question and wait for Enter
            await askQuestion(`Q${i + 1}. ${item.korean}`);
            // Output Japanese answer and wait for Enter
            await askQuestion(` => ${item.japanese}\n`);
        } else {
            // Output Japanese question and wait for Enter
            await askQuestion(`Q${i + 1}. ${item.japanese}`);
            // Output Korean answer and wait for Enter
            await askQuestion(` => ${item.korean}\n`);
        }
    }

    console.log("===================================");
    console.log("All learning is complete. Great job!");
    console.log("===================================");
    
    rl.close();
}

// Run the program
startProgram();