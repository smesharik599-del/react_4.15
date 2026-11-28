import { useEffect, useState } from 'react';
import {
  useNavigate,
  useOutletContext,
  useParams,
} from 'react-router';

const API = 'https://realworld.habsida.net/api';

function ArticlePage() {
  const { slug } = useParams();
  const { token } = useOutletContext();
  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function getData() {
      try {
        const articleResponse = await fetch(
          `${API}/articles/${slug}`
        );

        const articleResult = await articleResponse.json();

        if (!articleResponse.ok) {
          throw new Error('Failed to load article');
        }

        if (!cancelled) {
          setArticle(articleResult.article);
        }

        if (token) {
          const userResponse = await fetch(
            `${API}/user`,
            {
              headers: {
                Authorization: `Token ${token}`,
              },
            }
          );

          if (userResponse.ok) {
            const userResult = await userResponse.json();

            if (!cancelled) {
              setCurrentUser(userResult.user);
            }
          }
        }
      } catch (error) {
        if (!cancelled) {
          setError(error.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    getData();

    return () => {
      cancelled = true;
    };
  }, [slug, token]);

  async function deleteArticle() {
    setDeleting(true);
    setError('');

    try {
      const response = await fetch(
        `${API}/articles/${slug}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error('Failed to delete article');
      }

      setShowModal(false);
      navigate('/');
    } catch (error) {
      setError(error.message);
      setShowModal(false);
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return <p>Loading article...</p>;
  }

  if (error && !article) {
    return <p>{error}</p>;
  }

  if (!article) {
    return <p>Article not found</p>;
  }

  const isAuthor =
    currentUser?.username === article.author.username;

  return (
    <div>
      <header>
        <h1>{article.title}</h1>

        <p>
          Author: {article.author.username}
        </p>

        {isAuthor && (
          <div>
            <button
              onClick={() =>
                navigate(`/articles/${slug}/edit`)
              }
            >
              Edit
            </button>

            <button
              onClick={() => setShowModal(true)}
            >
              Delete
            </button>
          </div>
        )}
      </header>

      <p>{article.description}</p>

      <div>
        {article.body}
      </div>

      <div>
        {article.tagList?.map((tag) => (
          <span key={tag}>
            {tag}{' '}
          </span>
        ))}
      </div>

      {error && <p>{error}</p>}

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Delete Article</h2>

            <p>
              Are you sure you want to delete this article?
            </p>

            <button
              onClick={() => setShowModal(false)}
              disabled={deleting}
            >
              Cancel
            </button>

            <button
              onClick={deleteArticle}
              disabled={deleting}
            >
              {deleting ? 'Deleting...' : 'Confirm'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ArticlePage;