import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router";
import ArticleForm from "../components/ArticleForm";

const API = "https://realworld.habsida.net/api";

function NewArticlePage() {
  const { token } = useOutletContext();
  const navigate = useNavigate();

  const [error, setError] = useState("");

  async function createArticle(data) {
    setError("");

    try {
      const response = await fetch(`${API}/articles`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify({
          article: data,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.errors
            ? JSON.stringify(result.errors)
            : "Failed to create article",
        );
      }

      navigate(`/articles/${result.article.slug}`);
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <div>
      <h1>Create Article</h1>

      <ArticleForm
        onSubmit={createArticle}
        submitLabel="Publish Article"
        error={error}
      />
    </div>
  );
}

export default NewArticlePage;
