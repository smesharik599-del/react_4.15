import ReactMarkdown from 'react-markdown';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useParams } from 'react-router';
import { getArticle } from '../Api/getApi';

function ArticlePage() {
    const { slug } = useParams();
    const [article, setArticle] = useState(null);
    useEffect(() => {
        getArticle(slug).then(data => {setArticle(data.article);  console.log(data.article);});
    }, [slug]);
    return (
        <>
            {article && (
                <ReactMarkdown key={article.slug}>
                    {article.body}
                </ReactMarkdown>
            )}
        </>
    )
}

export default ArticlePage;