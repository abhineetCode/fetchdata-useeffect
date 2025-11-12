
export interface Posts {
  id: number;
  userId: string;
  title: string;
  body: string;
}
export const getPosts = async ()=>{
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "GET",
        headers: {
            "Content-Type": "application/json"}
    });
    const posts: Posts[] = await response.json();
    return posts
}