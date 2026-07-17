// src/hooks/useBlogPost.tsx
// ❶ 这个 Hook 做了太多事情：获取数据、管理状态、渲染UI
function useBlogPost(postId: string) {
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const [postData, commentsData] = await Promise.all([
        fetch(`/api/posts/${postId}`).then(r => r.json()),
        fetch(`/api/posts/${postId}/comments`).then(r => r.json()),
      ]);
      setPost(postData);
      setComments(commentsData);
      setLoading(false);
    }
    load();
  }, [postId]);

  // ❷ Hook 返回渲染好的 JSX——这违反了 Hook 的设计原则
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