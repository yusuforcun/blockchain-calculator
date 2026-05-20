// REPLACE THIS WITH YOUR CONTRACT ADDRESS AFTER DEPLOYING
const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";  

const ABI = [
    {
        "inputs": [
            {"internalType": "uint256","name": "a","type": "uint256"},
            {"internalType": "uint256","name": "b","type": "uint256"}
        ],
        "name": "add",
        "outputs": [{"internalType": "uint256","name": "","type": "uint256"}],
        "stateMutability": "pure",
        "type": "function"
    },
    {
        "inputs": [
            {"internalType": "uint256","name": "a","type": "uint256"},
            {"internalType": "uint256","name": "b","type": "uint256"}
        ],
        "name": "subtract",
        "outputs": [{"internalType": "uint256","name": "","type": "uint256"}],
        "stateMutability": "pure",
        "type": "function"
    },
    {
        "inputs": [
            {"internalType": "uint256","name": "a","type": "uint256"},
            {"internalType": "uint256","name": "b","type": "uint256"}
        ],
        "name": "multiply",
        "outputs": [{"internalType": "uint256","name": "","type": "uint256"}],
        "stateMutability": "pure",
        "type": "function"
    },
    {
        "inputs": [
            {"internalType": "uint256","name": "a","type": "uint256"},
            {"internalType": "uint256","name": "b","type": "uint256"}
        ],
        "name": "divide",
        "outputs": [{"internalType": "uint256","name": "","type": "uint256"}],
        "stateMutability": "pure",
        "type": "function"
    }
];

let web3, contract;

async function init() {
    if (window.ethereum) {
        web3 = new Web3(window.ethereum);
        contract = new web3.eth.Contract(ABI, CONTRACT_ADDRESS);
        
        // Request account access
        try {
            await window.ethereum.request({ method: 'eth_requestAccounts' });
            console.log('Wallet connected');
        } catch (error) {
            console.error('User denied connection');
        }
    } else {
        document.getElementById('error').innerText = 'Please install MetaMask!';
    }
}

async function calculate() {
    const num1 = document.getElementById('num1').value;
    const num2 = document.getElementById('num2').value;
    const operation = document.getElementById('operation').value;
    
    // Clear previous error/result
    document.getElementById('error').innerText = '';
    document.getElementById('result').innerHTML = 'Result: ...';
    
    // Validate inputs
    if (num1 === '' || num2 === '') {
        document.getElementById('error').innerText = 'Please enter both numbers';
        document.getElementById('result').innerHTML = 'Result: -';
        return;
    }
    
    const a = parseInt(num1);
    const b = parseInt(num2);
    
    if (isNaN(a) || isNaN(b)) {
        document.getElementById('error').innerText = 'Please enter valid numbers';
        document.getElementById('result').innerHTML = 'Result: -';
        return;
    }
    
    try {
        let result;
        
        switch(operation) {
            case 'add':
                result = await contract.methods.add(a, b).call();
                document.getElementById('result').innerHTML = `Result: ${a} + ${b} = ${result}`;
                break;
            case 'subtract':
                result = await contract.methods.subtract(a, b).call();
                document.getElementById('result').innerHTML = `Result: ${a} - ${b} = ${result}`;
                break;
            case 'multiply':
                result = await contract.methods.multiply(a, b).call();
                document.getElementById('result').innerHTML = `Result: ${a} × ${b} = ${result}`;
                break;
            case 'divide':
                result = await contract.methods.divide(a, b).call();
                document.getElementById('result').innerHTML = `Result: ${a} ÷ ${b} = ${result}`;
                break;
        }
        
    } catch (error) {
        document.getElementById('error').innerText = error.message;
        document.getElementById('result').innerHTML = 'Result: -';
    }
}

// Initialize and add event listener
init();
document.getElementById('calculateBtn').addEventListener('click', calculate);