import Image from "next/image";
import Link from "next/link";
import {getAllPost} from "@/lib/api";
import PostList from "@/components/PostList";


export default async function Home() {
  "use cache"
  const posts = await getAllPost();
  return (
    <>
      <div className="main-heading">
        <h2>Daftar Tulisan</h2>
        <p className="subtitle">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatum rerum ad corrupti hic sequi ex magnam architecto sit, sed aut.</p>
      </div>
      <PostList posts={posts}/>
    </>
  );
}
