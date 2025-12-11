const BASE_URL = "http://localhost:3000/api";

async function checkEndpoint(name, url, method = "GET", body = null) {
    try {
        const options = {
            method,
            headers: { "Content-Type": "application/json" },
        };
        if (body) options.body = JSON.stringify(body);

        const res = await fetch(`${BASE_URL}${url}`, options);
        const contentType = res.headers.get("content-type");

        console.log(`Checking ${name} (${url})... Status: ${res.status}`);

        if (!contentType || !contentType.includes("application/json")) {
            const text = await res.text();
            console.error(`❌ ${name} returned ${contentType} instead of JSON`);
            // console.error(`Response preview: ${text.substring(0, 100)}...`);
            return false;
        }

        // Try parsing JSON
        const json = await res.json();
        console.log(`✅ ${name} returned valid JSON:`, JSON.stringify(json).substring(0, 50) + "...");
        return true;

    } catch (error) {
        console.error(`❌ ${name} failed:`, error.message);
        return false;
    }
}

async function test() {
    console.log("Starting API JSON Verification...");

    await checkEndpoint("Transactions (Unauth)", "/transactions");
    await checkEndpoint("Dashboard Summary (Unauth)", "/dashboard/summary");
    await checkEndpoint("Auth Me", "/auth/me");

    console.log("Verification complete.");
}

test();
