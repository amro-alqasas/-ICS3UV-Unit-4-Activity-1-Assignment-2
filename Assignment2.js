#!/usr/bin/env node

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log(`
╔══════════════════════════════════════╗
║    Number Triangle Pattern Maker     ║
╚══════════════════════════════════════╝
`);

rl.question("How many rows would you like in the triangle? ", (answer) => {
    const rows = parseInt(answer);

    if (isNaN(rows) || rows <= 0) {
        console.log("\n❌ Please enter a valid positive number.");
        rl.close();
        return;
    }

    console.log("\n" + "─".repeat(30));
    console.log("Pattern:");
    console.log("─".repeat(30));

    // Nested for loops
    for (let i = 1; i <= rows; i++) {
        let line = "";
        for (let j = 1; j <= i; j++) {
            line += j + " ";
        }
        console.log(line.trim());
    }

    console.log("\n" + "─".repeat(30));
    console.log(`✅ Created a triangle with ${rows} rows!`);
    console.log("─".repeat(30));

    rl.close();
});
