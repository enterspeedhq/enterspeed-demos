import { getByHandle, getByUrl } from "./enterspeed.js";

const main = document.getElementById("main");

const showError = (error) => {
  console.error(error);
  main.innerHTML = `<p class="error">Could not load content from Enterspeed.</p>`;
  main.querySelector(".error").append(` ${error.message}`);
};

const renderHomePage = async () => {
  // Delivery API v2 returns referenced views as plain objects,
  // so each post's properties are read directly (post.title, not post.view.title).
  const blogList = await getByHandle("blogList");

  const posts = blogList.content.map(
    (post) => `
      <a href="#/post${post.url}" class="card">
        <img src="${post.thumbnail}" alt="${post.title}" />
        <div class="card-body">
          <p class="meta">${post.author.name} — ${post.date}</p>
          <h2>${post.title}</h2>
          <p>${post.excerpt}</p>
        </div>
      </a>`
  );

  main.innerHTML = `<div class="posts">${posts.join("")}</div>`;
};

const renderPostPage = async (url) => {
  const post = await getByUrl(url);

  main.innerHTML = `
    <div class="post">
      <h1>${post.title}</h1>
      <p class="meta">${post.author.name} — ${post.date}</p>
      <img src="${post.thumbnail}" alt="${post.title}" />
      <article>${post.content}</article>
      <a href="#/" class="back">👈 Go back</a>
    </div>`;
};

// Hash-based routing: #/ shows the blog list, #/post/<url> shows a single post.
// Because the route lives after the #, refreshing, the back button and
// direct links work on any static host without server rewrite rules.
const router = async () => {
  const path = location.hash.slice(1) || "/";

  try {
    if (path.startsWith("/post/")) {
      await renderPostPage(path.slice("/post".length));
    } else {
      await renderHomePage();
    }
    window.scrollTo(0, 0);
  } catch (error) {
    showError(error);
  }
};

window.addEventListener("hashchange", router);
router();
