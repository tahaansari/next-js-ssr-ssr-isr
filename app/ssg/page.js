// app/ssg/page.js

export const revalidate = false; // false means static at build time

async function getPosts() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts', { cache: 'force-cache' });
  return res.json();
}

export default async function SSGPage() {
  const posts = await getPosts();

  return (
    <div>
      <h1>SSG Page</h1>
      <p>Posts count: {posts.length}</p>
    </div>
  );
}