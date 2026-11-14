export function getApi(limit, offset) {
    return fetch(`https://realworld.habsida.net/api/articles?limit=${limit}&offset=${offset}`)
        .then(response => response.json());
}
export function getArticle(slug) {
    return fetch(`https://realworld.habsida.net/api/articles/${slug}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        });
}