
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { postsAPI, commentsAPI } from '../services/api';

export default function PostDetail() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');

  const [loading, setLoading] = useState(true);
  const [commentsLoading, setCommentsLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [liking, setLiking] = useState(false);

  const [error, setError] = useState('');
  const [commentError, setCommentError] = useState('');
  const [message, setMessage] = useState('');

  // Load the selected post
  const fetchPost = async () => {
    try {
      const response = await postsAPI.getById(id);
      setPost(response.post || response.data?.post || response);
    } catch (err) {
      setError(err.message || 'Unable to load post');
    } finally {
      setLoading(false);
    }
  };

  // Load comments belonging to this post
  const fetchComments = async () => {
    try {
      setCommentsLoading(true);
      setCommentError('');

      const response = await commentsAPI.getByPost(id);

      const result = response.comments || response.data?.comments || response.data || response;

      setComments(Array.isArray(result) ? result : []);
    } catch (err) {
      setCommentError(err.message || 'Unable to load comments');
    } finally {
      setCommentsLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    setError('');
    setPost(null);
    setComments([]);

    fetchPost();
    fetchComments();
  }, [id]);

  // Like the selected post
  const handleLike = async () => {
    try {
      setLiking(true);
      setMessage('');

      await postsAPI.like(id);

      // Refresh the post to get the latest like count
      await fetchPost();
    } catch (err) {
      setMessage(err.message || 'Unable to like post');
    } finally {
      setLiking(false);
    }
  };

  // Submit a new comment
  const handleCommentSubmit = async (e) => {
    e.preventDefault();

    if (!commentText.trim()) {
      setCommentError('Please enter a comment.');
      return;
    }

    try {
      setSubmitting(true);
      setCommentError('');
      setMessage('');

      await commentsAPI.create(id, {
        content: commentText.trim(),
      });

      setCommentText('');
      await fetchComments();

      setMessage('Comment submitted successfully.');
    } catch (err) {
      setCommentError(err.message || 'Unable to submit comment');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p>Loading post...</p>;

  if (error) return <p>Error: {error}</p>;

  if (!post) return <p>Post not found.</p>;

  const likesCount =
    typeof post.likesCount === 'number'
      ? post.likesCount
      : Array.isArray(post.likes)
        ? post.likes.length
        : typeof post.likes === 'number'
          ? post.likes
          : 0;

  return (
    <main style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <Link to="/posts">← Back to Posts</Link>

      <article style={{ marginTop: '20px' }}>
        <h1>{post.title}</h1>

        <p>
          <small>Post ID: {post._id || post.id}</small>
        </p>

        <p>{post.body || post.content}</p>

        <button
          type="button"
          onClick={handleLike}
          disabled={liking}
        >
          {liking ? 'Liking...' : `Like (${likesCount})`}
        </button>

        {message && <p>{message}</p>}
      </article>

      <hr />

      <section>
        <h2>Comments ({comments.length})</h2>

        {commentsLoading && <p>Loading comments...</p>}

        {commentError && <p role="alert">{commentError}</p>}

        {!commentsLoading && comments.length === 0 && (
          <p>No comments yet. Be the first to comment!</p>
        )}

        {comments.map((comment, index) => (
          <article
            key={comment._id || comment.id || index}
            style={{
              border: '1px solid #ddd',
              padding: '12px',
              marginBottom: '10px',
              borderRadius: '6px',
            }}
          >
            <strong>
              {comment.user?.name ||
                comment.author?.name ||
                comment.username ||
                'Community member'}
            </strong>

            <p>{comment.content || comment.text || comment.body}</p>
          </article>
        ))}
      </section>

      <section>
        <h2>Add a Comment</h2>

        <form onSubmit={handleCommentSubmit}>
          <textarea
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Write your comment..."
            rows={4}
            style={{
              width: '100%',
              padding: '10px',
              marginBottom: '10px',
            }}
          />

          <button type="submit" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Comment'}
          </button>
        </form>
      </section>
    </main>
  );
}
