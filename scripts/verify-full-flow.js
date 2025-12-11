const BASE_URL = "http://localhost:3000/api";

async function test() {
    try {
        console.log("1. Testing Registration...");
        const email = `test${Date.now()}@example.com`;
        const password = "password123";
        const name = "Test User";

        const regRes = await fetch(`${BASE_URL}/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password }),
        });

        if (!regRes.ok) {
            const err = await regRes.text();
            throw new Error(`Registration failed: ${err}`);
        }
        console.log("✅ Registration successful");

        console.log("2. Testing Login...");
        const loginRes = await fetch(`${BASE_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        if (!loginRes.ok) {
            const err = await loginRes.text();
            throw new Error(`Login failed: ${err}`);
        }

        const loginData = await loginRes.json();
        const cookies = loginRes.headers.get("set-cookie");

        if (!cookies) throw new Error("No cookies received");
        console.log("✅ Login successful");

        console.log("3. Testing Add Transaction...");
        const transRes = await fetch(`${BASE_URL}/transactions`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Cookie": cookies
            },
            body: JSON.stringify({
                type: "expense",
                amount: 100,
                category: "Food",
                description: "Test Expense",
                date: new Date().toISOString()
            }),
        });

        if (!transRes.ok) {
            const err = await transRes.text();
            throw new Error(`Add Transaction failed: ${err}`);
        }
        console.log("✅ Add Transaction successful");

        console.log("4. Testing Get Transactions...");
        const getRes = await fetch(`${BASE_URL}/transactions`, {
            method: "GET",
            headers: {
                "Cookie": cookies
            }
        });

        if (!getRes.ok) {
            const err = await getRes.text();
            throw new Error(`Get Transactions failed: ${err}`);
        }

        const transactions = await getRes.json();
        if (transactions.length === 0) throw new Error("No transactions found");
        console.log(`✅ Get Transactions successful (Found ${transactions.length})`);

        console.log("🎉 All tests passed!");
        process.exit(0);

    } catch (error) {
        console.error("❌ Test failed:", error);
        process.exit(1);
    }
}

test();
