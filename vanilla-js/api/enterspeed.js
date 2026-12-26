// Serverless proxy for the Enterspeed Delivery API.
// The browser calls /api/enterspeed?handle=... or /api/enterspeed?url=...,
// and this function adds the API key on the server, so it never reaches the browser.
//
// It's a standard Web Request -> Response handler. Vercel runs files in api/ as
// functions without any config; other hosts run the same handler from their own folder.
// Set ENTERSPEED_API_KEY in your host's environment variables.

const ENTERSPEED_DELIVERY_API_URL = "https://delivery.enterspeed.com/v2";

export async function GET(request) {
  const apiKey = process.env.ENTERSPEED_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "ENTERSPEED_API_KEY is not set" },
      { status: 500 }
    );
  }

  // Only pass on the parameters the site uses.
  const { searchParams } = new URL(request.url);
  const params = new URLSearchParams();
  for (const name of ["handle", "url"]) {
    if (searchParams.has(name)) params.set(name, searchParams.get(name));
  }
  if ([...params].length === 0) {
    return Response.json(
      { error: "Pass a handle or a url" },
      { status: 400 }
    );
  }

  const response = await fetch(`${ENTERSPEED_DELIVERY_API_URL}?${params}`, {
    headers: { "X-Api-Key": apiKey },
  });

  return new Response(await response.text(), {
    status: response.status,
    headers: { "Content-Type": "application/json" },
  });
}
