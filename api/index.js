export default async function handler(req, res) {
  const target = req.query.url;

  if (!target) {
    return res.status(400).send("Missing url");
  }

  try {
    const response = await fetch(target, {
      headers: {
        "User-Agent": "Mozilla/5.0",
      },
    });

    const text = await response.text();

    res.setHeader(
      "Content-Type",
      response.headers.get("content-type") || "text/plain; charset=utf-8"
    );
    res.setHeader("Access-Control-Allow-Origin", "*");

    res.status(response.status).send(text);
  } catch (err) {
    res.status(500).send("Fetch failed: " + err.message);
  }
}
