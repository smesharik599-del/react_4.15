import { Link } from "react-router";

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function ArticleCard({ article }) {
  const {
    slug,
    title,
    description,
    tagList,
    author,
    createdAt,
    favoritesCount,
  } = article;

  return (
    <article className="article-card">
      <div className="article-card__top">
        <div className="article-author">
          {author.image ? (
            <img
              className="article-author__avatar"
              src={author.image}
              alt={author.username}
            />
          ) : (
            <div className="article-author__avatar article-author__avatar--placeholder">
              {author.username.charAt(0).toUpperCase()}
            </div>
          )}

          <div className="article-author__info">
            <span className="article-author__name">{author.username}</span>

            <time className="article-author__date" dateTime={createdAt}>
              {formatDate(createdAt)}
            </time>
          </div>
        </div>

        <button
          className="article-like"
          type="button"
          disabled
          aria-label={`Article has ${favoritesCount} likes`}
        >
          <span aria-hidden="true">♥</span>
          {favoritesCount}
        </button>
      </div>

      <Link className="article-card__content" to={`/articles/${slug}`}>
        <h2 className="article-card__title">{title}</h2>

        <p className="article-card__description">{description}</p>

        <div className="article-card__bottom">
          <span className="article-card__read-more">Read more...</span>

          <ul className="article-tags">
            {tagList.map((tag) => (
              <li className="article-tags__item" key={tag}>
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </article>
  );
}

export default ArticleCard;
