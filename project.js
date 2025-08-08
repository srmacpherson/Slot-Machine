// SLOT MACHINE TERMINAL GAME

const prompt = require('prompt-sync')();

// Define parameters
const ROWS = 3
const COLS = 3
const SYMBOLS_COUNT = {
    A: 2,
    B: 4,
    C: 6,
    D: 8
}

const SYMBOL_VALUES = {
    A: 5,
    B: 4,
    C: 3,
    D: 2
}

// Deposit some money
const deposit = () => {
    while (true) {
        const depositAmount = prompt('Enter deposit amount: ');
        const numberDepositAmount = parseFloat(depositAmount);

        if (isNaN(numberDepositAmount) || numberDepositAmount <= 0) {
            console.log('Invalid deposit amount. Please enter a positive number...');
        } else {
            return numberDepositAmount;
        }
    }
}

// Determine number of lines to bet on
const getNumberofLines = () => {
    while (true) {
    const lines = prompt('Enter the number of lines to bet on (1-3): ');
    const numberOfLines = parseFloat(lines);

    if (isNaN(numberOfLines) || numberOfLines < 1 || numberOfLines > 3) {
        console.log('Invalid number of lines. Please enter a number between 1 and 3...');
    } else {
        return numberOfLines;
    }
    }
}

// Collect bet amount per line
const getBet = (balance, lines) => {
    while (true) {
    const bet = prompt('Enter the bet per line: ');
    const numberBet = parseFloat(bet);

    if (isNaN(numberBet) || numberBet <= 0 || numberBet > balance / lines) {
        console.log('Invalid bet. Try again...');
    } else {
        return numberBet;
    }
    }
}

// Create an array of all symbols from SYMBOLS_COUNT
const spin = () => {
    const symbols = [];
    for (const [symbol, count] of Object.entries(SYMBOLS_COUNT)) {
        for (let i = 0; i < count; i++) {
            symbols.push(symbol);
        }
    }
    // create an array for each column, push a random symbol (and delete the symbol from the symbol instance 'reelSymbols')
    const reels = [];
    for (let i = 0; i < COLS; i++) {
        reels.push([]);
        const reelSymbols = [...symbols];
        for (let j = 0; j < ROWS; j++) {
            const randomIndex = Math.floor(Math.random() * reelSymbols.length);
            const selectedSymbol = reelSymbols[randomIndex];
            reels[i].push(selectedSymbol);
            reelSymbols.splice(randomIndex, 1);
        }
    }
    return reels;
};

// Transpose reels to the slot machine format 
const transpose = (reels) => {
    const rows = [];
    for (let i=0; i<ROWS; i++) {
        rows.push([]);
        for (let j=0; j<COLS; j++) {
            rows[i].push(reels[j][i])
        }
    }
    return rows;
}

// log the rows with bar separators 
const printRows = (rows) => {
    for (const row of rows) {
        let rowString = '';
        for (const [i, symbol] of row.entries()) {
            rowString += symbol;
            if (i !== row.length - 1) {
                rowString += ' | ';
            }
        }
        console.log(rowString);
    }
};

// Calculate winnings based on the unique spin (rows) and the bet per line
const getWinnings = (rows, bet, lines) => {
    let winnings = 0;

    for (let row = 0; row < lines; row++) {
        const symbols = rows[row];
        let allSame = true;

        for (const symbol of symbols) {
            if (symbol !== symbols[0]) {
                allSame = false;
                break;
            }
        }
        if (allSame) {
            winnings += bet * SYMBOL_VALUES[symbols[0]]
        }
    }
    return winnings;
};

const game = () => {
    let balance = deposit();

    while (true) {
        console.log("You have a balance of £" + balance.toString());
        const numberOfLines = getNumberofLines();
        const bet = getBet(balance, numberOfLines);
        balance -= bet * numberOfLines; 
        const reels = spin();
        const rows = transpose(reels);
        printRows(rows);
        const winnings = getWinnings(rows, bet, numberOfLines);
        balance += winnings;
        console.log("You won, £" + winnings.toString() + "!");

        if (balance <= 0) {
            console.log("You ran out of balance.")
            break;
        }

        const playAgain = prompt("Do you want to play again (y/n)?");
        if (playAgain !== "y") {
            break;
        }
    }
}

game();

