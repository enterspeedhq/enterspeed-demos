# Demo data

Demo data that was used for this project.

## `blog.postman_collection.json`

The file is a Postman collection, which makes it easy to [import into Postman](https://learning.postman.com/docs/getting-started/importing-and-exporting-data/#importing-data-into-postman). The collection contains a "blog collection" (parent page) and 6 blog posts.

## `enterspeed-blogList.js`

The JavaScript schema (alias `blogList`) used in Enterspeed to transform the data, creating the **blog list**. It triggers on the `blog` source entity, is available under the handle `blogList` and references the `blogPost` views of its children. Read more about transforming in Enterspeed [here](https://docs.enterspeed.com/transform).

## `enterspeed-blogPost.js`

The JavaScript schema (alias `blogPost`) used in Enterspeed to transform the data, creating the **single blog post**. It triggers on `blogPost` source entities, is routed by URL and maps `url`, `title`, `thumbnail` (from `featuredImage`), `excerpt`, `date`, `author.name` and `content`. When a post changes, it reprocesses the parent blog list. Read more about transforming in Enterspeed [here](https://docs.enterspeed.com/transform).
