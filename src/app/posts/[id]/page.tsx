import { getDetailPost } from "@/lib/api";

interface PageProps {
  params: {
    id: number
  }
}

export const instant = false;

async function page({ params }: PageProps) {
  "use cache"
  const { id } = await params;
  const post = await getDetailPost(id);

  return (
    <>
      <div className="post-detail">
        <h1>{post.title}</h1>
        <div className="content">{post.body}</div>
      </div>
    </>
  )
}

export default page