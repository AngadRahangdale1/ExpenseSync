const express = require('express');
const cors = require('cors');// used to allow cross-origin requests from the frontend
const fs = require('fs'); 
const path = require('path');

const app = express();
const PORT = 5000;
const DATA_FILE = path.join(__dirname, 'data', 'data.json');

app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Built-in middleware to parse JSON bodies

// Ensure data directory exists
if (!fs.existsSync(path.dirname(DATA_FILE))) {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
}

// Helper to read data
const readData = () => {
    if (!fs.existsSync(DATA_FILE)) {
        return { members: [], expenses: [] };
    }
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf-8');
        return JSON.parse(data);
    } catch (err) {
        return { members: [], expenses: [] };
    }
};

// Helper to write data
const writeData = (data) => {
    // Only write if we have valid data/structure to avoid corruption
    if (!data.members || !data.expenses) return;
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    } catch (err) {
        console.error("Error writing data file:", err);
    }
};

// GET /members
app.get('/members', (req, res) => {
    const data = readData();
    res.json(data.members);
});

// POST /members
app.post('/members', (req, res) => {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'Name is required' });
    
    const data = readData();
    if (data.members.some(m => m.name === name)) {
        return res.status(400).json({ error: 'Member already exists' });
    }
    
    const newMember = { id: Date.now().toString(), name };
    data.members.push(newMember);
    writeData(data);
    res.status(201).json(newMember);
});

// GET /expenses
app.get('/expenses', (req, res) => {
    const data = readData();
    res.json(data.expenses);
});

// POST /expenses
app.post('/expenses', (req, res) => {
    const { paidBy, amount, description, involvedMembers } = req.body;

    if (!paidBy || !amount || !description) {
        return res.status(400).json({ error: 'Missing fields' });
    }

    const data = readData();
    const members = data.members;

    if (!members.find(m => m.name === paidBy)) {
        return res.status(400).json({ error: 'Payer is not a member' });
    }

    // Default to all members if involvedMembers is not provided
    const splitAmong = involvedMembers && involvedMembers.length > 0 ? involvedMembers : members.map(m => m.name);

    const newExpense = {
        id: Date.now().toString(),
        paidBy,
        amount: parseFloat(amount),
        description,
        date: new Date().toISOString(),
        involvedMembers: splitAmong
    };
    
    data.expenses.push(newExpense);
    writeData(data);
    res.status(201).json(newExpense);
});

// POST /settle
app.post('/settle', (req, res) => {
    const { from, to, amount } = req.body;

    if (!from || !to || !amount) {
        return res.status(400).json({ error: 'Missing fields' });
    }

    const data = readData();
    
    // A settlement is just a transaction where money moves directly
    // If 'from' pays 'to', it's like an expense paid by 'from' solely for 'to'.
    // Or simpler: We treat it as a reimbursement interaction.
    // For debt calculation: 
    // If Alice owes Bob $10.
    // Alice pays Bob $10 (Settle).
    // In our expense logic: PaidBy="Alice", SplitAmong=["Bob"] (so Bob owes Alice $10, canceling out the debt).
    
    const settlementExpense = {
        id: Date.now().toString(),
        paidBy: from,
        amount: parseFloat(amount),
        description: `Settlement to ${to}`,
        date: new Date().toISOString(),
        involvedMembers: [to],
        isSettlement: true
    };

    data.expenses.push(settlementExpense);
    writeData(data);
    res.status(201).json(settlementExpense);
});

// GET /transactions
app.get('/transactions', (req, res) => {
    const data = readData();
    const sortedExpenses = [...data.expenses].sort((a, b) => new Date(b.date) - new Date(a.date));
    res.json(sortedExpenses);
});

// GET /debts
app.get('/debts', (req, res) => {
    const data = readData();
    const members = data.members;
    const expenses = data.expenses;

    let balances = {};
    members.forEach(m => balances[m.name] = 0);

    expenses.forEach(expense => {
        const payer = expense.paidBy;
        const amount = expense.amount;
        const involved = expense.involvedMembers || members.map(m => m.name); // Backward compatibility
        
        if (involved.length === 0) return;

        const splitAmount = amount / involved.length;

        // Payer "lends" the split amount to everyone involved
        involved.forEach(member => {
            if (member !== payer) {
                balances[member] -= splitAmount; // They owe
                balances[payer] += splitAmount;  // They catch
            }
        });
    });

    // Simplify debts
    const debts = [];
    const sortedMembers = Object.keys(balances).sort((a, b) => balances[a] - balances[b]);

    let i = 0;
    let j = sortedMembers.length - 1;

    while (i < j) {
        const debtor = sortedMembers[i];
        const creditor = sortedMembers[j];

        let debtAmount = Math.min(Math.abs(balances[debtor]), balances[creditor]);
        debtAmount = Math.round(debtAmount * 100) / 100; // Round to 2 decimals

        if (debtAmount > 0) {
            debts.push({ from: debtor, to: creditor, amount: debtAmount });
        }

        // Update balances
        balances[debtor] += debtAmount;
        balances[creditor] -= debtAmount;

        // Move pointers if settled
        if (Math.abs(balances[debtor]) < 0.01) i++;
        if (Math.abs(balances[creditor]) < 0.01) j--;
    }

    res.json(debts);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
