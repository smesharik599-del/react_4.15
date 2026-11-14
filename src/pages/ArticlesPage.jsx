import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { getApi } from '../Api/getApi';
function ArticlesPage() {
    const limit = 10;
    const totalArticles = 20;
    const totalPages = Math.ceil(totalArticles / limit);
    const [articles, setArticles] = useState([]);
    const[pages, setPages] = useState(1);
    const [loading, setLoading] = useState(false);  
    useEffect(() => {
        setLoading(true);
        const offset = (pages - 1) * limit;
        getApi(limit, offset).then(data => {setArticles(data.articles);  console.log(data.articles);})
        .catch(error => {
            console.error('Error fetching articles:', error);
        }).finally(() => {setLoading(false);});
    }, [pages]);
    if (loading) {
        return <div>Loading...</div>;
    }
    return (
        <>

            {articles.map((article) => (
                <Link key={article.slug} to={`/articles/${article.slug}`}>
                    {article.title}
                </Link>
            ))}
            {Array.from({ length: totalPages }, (_, index) => (
                <button
                    key={index + 1}
                    onClick={() => setPages(index + 1)}
                    disabled={pages === index + 1}
                >
                    {index + 1}
                </button>
            ))}
        </>
    )
}
export default ArticlesPage;