import {
  ENTERSPEED_DELIVERY_API_URL,
  ENTERSPEED_ENVIRONMENT_API_KEY,
} from "./config.js";

// Fetches from the Enterspeed Delivery API (v2).
// query is either { handle: "blogList" } or { url: "/my-post" }.
// With a key in config.js (local development), the browser calls Enterspeed directly.
// Without one (deployed), it calls the /api/enterspeed proxy, which adds the key on the server.
const fetchFromEnterspeed = async (query) => {
  const params = new URLSearchParams(query);
  const response = ENTERSPEED_ENVIRONMENT_API_KEY
    ? await fetch(`${ENTERSPEED_DELIVERY_API_URL}?${params}`, {
        headers: { "X-Api-Key": ENTERSPEED_ENVIRONMENT_API_KEY },
      })
    : await fetch(`/api/enterspeed?${params}`);

  // The /api/enterspeed proxy always answers with JSON. Anything else means it isn't there,
  // which is what happens locally when config.js has no key.
  const isJson = response.headers.get("Content-Type")?.includes("application/json");
  if (!ENTERSPEED_ENVIRONMENT_API_KEY && !isJson) {
    throw new Error(
      "No API key in config.js. Add your environment client API key there to run the site locally."
    );
  }

  if (!response.ok) {
    throw new Error(`Enterspeed responded with ${response.status}`);
  }

  return response.json();
};

// A view fetched by handle is returned under views.<handle>.
export const getByHandle = async (handle) => {
  const data = await fetchFromEnterspeed({ handle });
  return data.views[handle];
};

// A view fetched by URL is returned under route.
export const getByUrl = async (url) => {
  const data = await fetchFromEnterspeed({ url });
  return data.route;
};
