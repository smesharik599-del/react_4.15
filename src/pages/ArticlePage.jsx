import ReactMarkdown from "react-markdown";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getArticle } from "../Api/getApi";

function ArticlePage() {
  const { slug } = useParams();

  const [result, setResult] = useState({
    slug: null,
    article: null,
    loading: true,
    error: "",
  });

  useEffect(() => {
    let cancelled = false;

    getArticle(slug)
      .then((data) => {
        if (!cancelled) {
          setResult({
            slug,
            article: data.article,
            loading: false,
            error: "",
          });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setResult({
            slug,
            article: null,
            loading: false,
            error: "Не удалось загрузить статью.",
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (result.slug !== slug || result.loading) {
    return <p>Загрузка статьи...</p>;
  }

  if (result.error) {
    return <p>{result.error}</p>;
  }

  if (!result.article) {
    return <p>Статья не найдена.</p>;
  }

  return (
    <div>
      <h1>{result.article.title}</h1>
      <ReactMarkdown>{result.article.body}</ReactMarkdown>
    </div>
  );
}

export default ArticlePage;
