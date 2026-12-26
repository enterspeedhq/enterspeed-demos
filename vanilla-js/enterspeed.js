import {
  ENTERSPEED_DELIVERY_API_URL,
  ENTERSPEED_ENVIRONMENT_API_KEY,
} from "./config.js";

// Fetches from the Enterspeed Delivery API (v2).
// query is either { handle: "blogList" } or { url: "/my-post" }.
const fetchFromEnterspeed = async (query) => {
  const params = new URLSearchParams(query);
  const response = await fetch(`${ENTERSPEED_DELIVERY_API_URL}?${params}`, {
    headers: { "X-Api-Key": ENTERSPEED_ENVIRONMENT_API_KEY },
  });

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
