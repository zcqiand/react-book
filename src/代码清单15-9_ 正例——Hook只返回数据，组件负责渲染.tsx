// src/hooks/useBlogPostData.ts
// ❶ 只封装数据获取和状态管理
function useBlogPostData(postId: string) {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const [postData, commentsData] = await Promise.all([
          fetch(`/api/posts/${postId}`).then(r => r.json()),
          fetch(`/api/posts/${postId}/comments`).then(r => r.json()),
        ]);
        setPost(postData);
        setComments(commentsData);
        setError(null);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [postId]);

  return { post, comments, loading, error };
}

// src/components/BlogPost.tsx
// ❷ 组件负责渲染，逻辑清晰
import useBlogPostData from '../hooks/useBlogPostData';

interface BlogPost {
  id: string;
  title: string;
  content: string;
}

interface Comment {
  id: string;
  text: string;
}

function BlogPost({ postId }: { postId: string }) {
  const { post, comments, loading, error } = useBlogPostData(postId);

  if (loading) return <p>加载中...</p>;
  if (error) return <p>加载失败：{error.message}</p>;

  return (
    <article>
      <h1>{post?.title}</h1>
      <p>{post?.content}</p>
      <section>
        <h2>评论</h2>
        {comments.map(c => (
          <div key={c.id}>{c.text}</div>
        ))}
      </section>
    </article>
  );
}