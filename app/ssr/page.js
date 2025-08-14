// app/ssr/page.js

export const revalidate = 0; // 0 or not set, meaning SSR on every request

async function getPosts() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts', { cache: 'no-store' });
  return res.json();
}

export default async function SSRPage() {
  const posts = await getPosts();

  return (
    <div>
      <h1>SSR Page</h1>
      <p>Posts count: {posts.length}</p>
    </div>
  );
}