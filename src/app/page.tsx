import Image from "next/image";
import Link from "next/link";
import {getLastPost} from "@/lib/api";
import PostList from "@/components/PostList";


export default async function Home() {
  "use cache"
  const posts = await getLastPost();
  return (
    <>
      <div className="main-heading">
        <h1>Selamat datang di NextJS News</h1>
        <p className="subtitle">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatum rerum ad corrupti hic sequi ex magnam architecto sit, sed aut.</p>
      </div>
      <PostList posts={posts}/>
    </>
  );
}
