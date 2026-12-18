exports.handler = async (event) => {
  const headers = { "Content-Type": "application/json", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
  if (event.httpMethod !== "POST") return { statusCode: 405, headers, body: JSON.stringify({ success: false, error: "Method not allowed" }) };
  try {
    const input = JSON.parse(event.body || "{}");
    const api_key = String(input.api_key || "").trim();
    const sender = String(input.sender || "").replace(/\D/g, "");
    const number = String(input.number || "").replace(/\D/g, "");
    const message = String(input.message || "").trim();
    if (!api_key || !sender || !number || !message) return { statusCode: 400, headers, body: JSON.stringify({ success: false, error: "api_key, sender, number and message are required" }) };
    if (sender.length < 10 || sender.length > 15 || number.length < 10 || number.length > 15) return { statusCode: 400, headers, body: JSON.stringify({ success: false, error: "Use phone numbers with country code (10–15 digits)." }) };
    if (message.length > 4000) return { statusCode: 400, headers, body: JSON.stringify({ success: false, error: "Message is too long." }) };
    const payload = { api_key, sender, number, message };
    if (input.footer) payload.footer = String(input.footer).slice(0, 200);
    if (input.msgid) payload.msgid = String(input.msgid).slice(0, 200);
    if (input.full) payload.full = 1;
    const response = await fetch("https://api.finpayultra.com/wp/api.php", { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(payload) });
    const raw = await response.text(); let provider;
    try { provider = JSON.parse(raw); } catch { provider = { raw_response: raw.slice(0, 3000) }; }
    const success = response.ok && (String(provider.status || "").toUpperCase() === "SUCCESS" || String(provider.status_code || "") === "200");
    return { statusCode: 200, headers, body: JSON.stringify({ success, http_ok: response.ok, provider, message: provider.message || (success ? "Message sent successfully" : "FinPay did not confirm success") }) };
  } catch (error) {
    return { statusCode: 500, headers, body: JSON.stringify({ success: false, error: "WhatsApp gateway request failed", detail: error.message }) };
  }
};
