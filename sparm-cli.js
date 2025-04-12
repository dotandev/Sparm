const crypto = require("crypto");
const readline = require("readline");

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const sendMessage = async (username, message, index) => {
    const now = new Date();
    const time = `${now.getHours()}:${now.getMinutes()}`;
    const deviceId = crypto.randomBytes(21).toString("hex");

    const url = "https://ngl.link/api/submit";
    const headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        "Accept": "*/*",
        "Accept-Language": "en-US,en;q=0.5",
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
        "X-Requested-With": "XMLHttpRequest",
        "Referer": `https://ngl.link/${username}`,
        "Origin": "https://ngl.link",
    };

    const body = `username=${username}&question=${encodeURIComponent(
        message
    )}&deviceId=${deviceId}&gameSlug=&referrer=`;

    try {
        const res = await fetch(url, {
            method: "POST",
            headers,
            body,
        });

        if (res.status === 200) {
            console.log(`[${time}] Message ${index + 1} sent: "${message}"`);
        } else {
            console.warn(`[${time}] Ratelimited. Waiting...`);
            await sleep(25000);
        }
    } catch (err) {
        console.error(`[${time}] Failed to send: ${err.message}`);
        await sleep(5000);
    }
};

const ask = (question) =>
    new Promise((resolve) => rl.question(question, (ans) => resolve(ans.trim())));

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

(async () => {
    console.log("Welcome to NGL CLI Messenger");

    let linkOrUsername = await ask("Enter NGL link or username: ");
    if (linkOrUsername.startsWith("https://")) {
        linkOrUsername = linkOrUsername.split("/").pop();
    }

    let count = parseInt(await ask("📝 How many messages to send (1–20)? "));
    if (isNaN(count) || count < 1 || count > 20) {
        console.log("Invalid count. Must be between 1 and 20.");
        rl.close();
        return;
    }

    const messages = [];
    console.log(" Enter each message, then press Enter:");
    for (let i = 0; i < count; i++) {
        const msg = await ask(`Message ${i + 1}: `);
        messages.push(msg);
    }

    console.log(`Sending ${count} messages to @${linkOrUsername}...\n`);

    for (let i = 0; i < messages.length; i++) {
        await sendMessage(linkOrUsername, messages[i], i);
        await sleep(2000 + Math.random() * 2000); 
    }

    console.log("Done.");
    rl.close();
})();
