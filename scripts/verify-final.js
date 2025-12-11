const BASE_URL = "http://localhost:3000/api";

async function checkEndpoint(name, url) {
    try {
        const res = await fetch(`${BASE_URL}${url}`);
        console.log(`Checking ${name} (${url})... Status: ${res.status}`);

        const contentType = res.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
            console.error(`❌ ${name} returned ${contentType} instead of JSON`);
            return false;
        }

        const json = await res.json();
        console.log(`✅ ${name} returned valid JSON:`, JSON.stringify(json).substring(0, 50) + "...");
        return true;

    } catch (error) {
        console.error(`❌ ${name} failed:`, error.message);
        return false;
    }
}

async function test() {
    console.log("Waiting for server to start...");
    await new Promise(r => setTimeout(r, 5000)); // Wait for server

    console.log("Starting Final Verification...");
    await checkEndpoint("Test Route", "/test");
    await checkEndpoint("Auth Me", "/auth/me");

    console.log("Verification complete.");
}

test();
