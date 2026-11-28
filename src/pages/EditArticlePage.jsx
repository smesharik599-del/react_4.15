import { useEffect, useState } from 'react';
import {
  useNavigate,
  useOutletContext,
  useParams,
} from 'react-router';

import ArticleForm from '../components/ArticleForm';

const API = 'https://realworld.habsida.net/api';

function EditArticlePage() {
  const { slug } = useParams();
  const { token } = useOutletContext();
  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function getArticle() {
      try {
        const response = await fetch(
          `${API}/articles/${slug}`,
          {
            headers: {
              Authorization: `Token ${token}`,
            },
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error('Failed to load article');
        }

        if (!cancelled) {
          setArticle(result.article);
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

    getArticle();

    return () => {
      cancelled = true;
    };
  }, [slug, token]);

  async function updateArticle(data) {
    setError('');

    try {
      const response = await fetch(
        `${API}/articles/${slug}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Token ${token}`,
          },
          body: JSON.stringify({
            article: data,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.errors
            ? JSON.stringify(result.errors)
            : 'Failed to update article'
        );
      }

      navigate(`/articles/${result.article.slug}`);
    } catch (error) {
      setError(error.message);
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

  return (
    <div>
      <h1>Edit Article</h1>

      <ArticleForm
        initialValues={article}
        onSubmit={updateArticle}
        submitLabel="Update Article"
        error={error}
      />
    </div>
  );
}

export default EditArticlePage;