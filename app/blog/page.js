import BlogList from "../components/blog-list";

export async function getBlogs(){
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=10");
    return await res.json();
}

export default async function page() {
    const blogs = await getBlogs();
    return <>
        <div>
            <h2>Blog Listing Page</h2>
            <BlogList blogs={blogs}/>
        </div>
    </>
}