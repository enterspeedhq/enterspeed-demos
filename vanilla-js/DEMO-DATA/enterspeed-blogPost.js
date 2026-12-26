/** @type {Enterspeed.FullSchema} */
export default {
  triggers: function (context) {
    context.triggers('postman', ['blogPost'])
  },
  routes: function (sourceEntity, context) {
    context.url(sourceEntity.url)
  },
  actions: function (sourceEntity, context) {
    context.reprocess('blogList').parent()
  },
  properties: function (sourceEntity, context) {
    const p = sourceEntity.properties

    return {
      url: sourceEntity.url,
      title: p.title,
      thumbnail: p.featuredImage,
      excerpt: p.excerpt,
      date: p.date,
      author: {
        name: p.author && p.author.name
      },
      content: p.content
    }
  }
}
