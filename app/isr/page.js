// app/isr/page.js

export const revalidate = 10; // regenerate every 10 seconds

async function getPosts() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts', { next: { revalidate: 10 } });
  return res.json();
}

export default async function ISRPage() {
  const posts = await getPosts();

  return (
    <div>
      <h1>ISR Page</h1>
      <p>Posts count: {posts.length}</p>
    </div>
  );
}
