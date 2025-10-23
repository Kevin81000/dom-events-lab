/*-------------------------------- Constants --------------------------------*/
const OPERATORS = ['+', '-', '*', '/'];//SYMBOLS FOR OPERATIONS
/*-------------------------------- Variables --------------------------------*/
let currentInput = ''; // Tracks the current number being entered
let firstNumber = null; // Stores the first operand
let operator = null; // Stores the selected operator
let shouldResetDisplay = false; // Flag to reset display after operation

/*------------------------ Cached Element References ------------------------*/
// DOM elements
const calculator = document.querySelector('#calculator'); // Parent calculator element
const display = document.querySelector('.display'); // Display element

/*----------------------------- Event Listeners -----------------------------*/
// Event delegation: Handle all button clicks on the calculator
calculator.addEventListener('click', (event) => {
    // Ensure the clicked element is a button
    if (!event.target.classList.contains('button')) return;

    const buttonText = event.target.innerText;

    // Handle number buttons
    if (event.target.classList.contains('number')) {
        handleNumber(buttonText);
    }

    // Handle operator buttons (+, -, *, /)
    if (event.target.classList.contains('operator') && OPERATORS.includes(buttonText)) {
        handleOperator(buttonText);
    }

    // Handle clear button
    if (event.target.classList.contains('operator') && buttonText === 'C') {
        clear();
    }

    // Handle equals button
    if (event.target.classList.contains('equals')) {
        calculate();
    }

    
    console.log(`Clicked: ${buttonText}`);
});

/*-------------------------------- Functions --------------------------------*/

function updateDisplay() {
    display.textContent = currentInput || '0'; // Show currentInput or '0' if empty
}

// Handle number button clicks
function handleNumber(digit) {
    if (shouldResetDisplay) {
        currentInput = '';
        shouldResetDisplay = false;
    }
    currentInput += digit; // Append digit to current input
    updateDisplay();
}

// Handle operator button clicks
function handleOperator(op) {
    if (currentInput === '') return; // Ignore if no number entered
    if (firstNumber !== null && operator !== null) {
        calculate(); // Perform pending operation
    }
    firstNumber = currentInput; // Store current number as first operand
    operator = op; // Store operator
    shouldResetDisplay = true; // Prepare for new number
}

// Perform the calculation
function calculate() {
    if (firstNumber === null || operator === null || currentInput === '') return;

    const num1 = parseFloat(firstNumber);
    const num2 = parseFloat(currentInput);
    let result;

    switch (operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                alert('Error: Division by zero');
                clear();
                return;
            }
            result = num1 / num2;
            break;
        default:
            return;
    }

    // Update state with result
    currentInput = result.toString();
    firstNumber = null;
    operator = null;
    shouldResetDisplay = true;
    updateDisplay();
}

// Clear the calculator
function clear() {
    currentInput = '';
    firstNumber = null;
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

// Initialize display
updateDisplay();