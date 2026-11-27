export function sortNewestFirst(posts) {
  return [...posts].sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function searchPosts(posts, query) {
  if (!query.trim()) return posts;
  const lower = query.toLowerCase();
  return posts.filter(
    (post) =>
      post.title.toLowerCase().includes(lower) ||
      post.content.toLowerCase().includes(lower) ||
      post.author.toLowerCase().includes(lower)
  );
}

export function getPostById(posts, id) {
  return posts.find((post) => post.id === id);
}
