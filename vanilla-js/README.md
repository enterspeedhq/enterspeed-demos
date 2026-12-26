# Vanilla JavaScript demo

**🔗 Live demo: [https://enterspeed-vanilla-js.netlify.app](https://enterspeed-vanilla-js.netlify.app)**

**✍ This demo was created for the article: [Creating a simple site with Enterspeed & Vanilla JS
](https://docs.enterspeed.com/tutorials/creating-a-simple-site/intro)**

## Demo data

Demo data can be found in the folder [DEMO DATA](./DEMO-DATA).

## Cloning this demo

To clone a single folder use Git Bash.

```bash
git clone \
  --depth 1  \
  --filter=blob:none  \
  --sparse \
  https://github.com/enterspeedhq/enterspeed-demos \
;
cd enterspeed-demos
git sparse-checkout set vanilla-js
```

## Development

The demo is plain HTML, CSS and JavaScript (native ES modules). There is nothing to install and no build step.

1. Open [`config.js`](./config.js) and paste your environment client API key (created in the Enterspeed app under **Environments**) into `ENTERSPEED_ENVIRONMENT_API_KEY`.
2. Serve the folder with any static web server, for example:

```sh
npx serve .
```

3. Open the URL it prints (for example [http://localhost:3000](http://localhost:3000)).

ES modules don't load from `file://`, so opening `index.html` directly won't work. Routing uses hash URLs (`#/` and `#/post/<url>`), so refreshing, the back button and direct links work on any static host without rewrite rules.

### Files

- `index.html`: the page shell
- `app.js`: hash-based routing and rendering
- `enterspeed.js`: fetches views from the Enterspeed Delivery API (v2) by handle or URL
- `config.js`: the API key for local development and the Delivery API URL
- `api/enterspeed.js`: a serverless proxy, only used when the site is deployed to Vercel, so the API key isn't exposed
- `styles.css`: the styling

## ⚠️ About the API key

Anything in `config.js` is sent to the browser, so a key there is visible to anyone who visits the site. **Never expose an API key in client-side code.** The demo handles it like this:

- **Locally**, with a key in `config.js`, the page calls the Delivery API straight from the browser. That keeps local development to a static server and nothing else.
- **Deployed to Vercel**, `config.js` has no key, so the page calls `/api/enterspeed` instead. That function, [`api/enterspeed.js`](./api/enterspeed.js), reads the key from the `ENTERSPEED_API_KEY` environment variable and calls Enterspeed from the server, so the key never reaches the browser. It's only used for the deployed demo; you don't need it to run the site locally.

Don't commit your real key. To stop git from picking up your local change to `config.js`, run:

```sh
git update-index --skip-worktree config.js
```

## What you'll need

You will need to set up a free Enterspeed account. You can sign up here: https://app.enterspeed.com/signup

Once you have created your account and created a tenant, you need to configure your tenant by setting up:
- Domains and hostnames
- Environment and environment clients
- Data sources

You can read more about it in our getting started guide: https://docs.enterspeed.com/getting-started

### Ingesting dummy data

Once you have created a data source in Enterspeed, you can start ingesting data. This can be done using our API: https://docs.enterspeed.com/api#tag/Ingest

You can find the data used in the demo here: [DEMO DATA](./DEMO-DATA/)

#### Example ingest

```curl
curl --location --request POST 'https://api.enterspeed.com/ingest/v2/UNIQUE-ID' \
--header 'X-Api-Key: [INSERT-YOUR-OWN-API-KEY]' \
--header 'Content-Type: application/json' \
--data-raw '{
  "type": "blog",
  "url": "/blog"
}'
```

### Setting up your schemas in Enterspeed

The schemas used to transform the data in Enterspeed can be found here: [DEMO DATA](./DEMO-DATA/). They are JavaScript schemas. Create two schemas with these aliases, since the schemas refer to each other by alias:

| Alias | File | What it creates |
| --- | --- | --- |
| `blogPost` | [`enterspeed-blogPost.js`](./DEMO-DATA/enterspeed-blogPost.js) | A view for each blog post, routed by its URL |
| `blogList` | [`enterspeed-blogList.js`](./DEMO-DATA/enterspeed-blogList.js) | The list of blog posts, available under the handle `blogList` |

**blogPost** triggers on source entities of type `blogPost` and maps them to:

```json
{
  "url": "/blog/my-post",
  "title": "...",
  "thumbnail": "...",
  "excerpt": "...",
  "date": "...",
  "author": { "name": "..." },
  "content": "..."
}
```

`thumbnail` is mapped from the source entity's `featuredImage`. When a post changes, its parent is reprocessed, so the blog list stays up to date.

**blogList** triggers on the source entity of type `blog` and references the `blogPost` views of its children:

```json
{
  "content": [
    { "url": "/blog/my-post", "title": "...", "thumbnail": "...", "...": "..." }
  ]
}
```

The front end fetches the list by handle (`blogList`) and each post by URL. Both get the same fields, so the list page and the post page read them the same way.
