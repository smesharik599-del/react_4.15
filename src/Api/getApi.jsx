const API = "https://realworld.habsida.net/api";

async function handleResponse(response) {
  const data = await response.json();

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error(
        "Слишком много запросов. Подожди около минуты и попробуй снова.",
      );
    }

    throw new Error(
      data?.message ||
        `Ошибка сервера: ${response.status} ${response.statusText}`,
    );
  }

  return data;
}

export async function getApi(limit, offset, signal) {
  const response = await fetch(
    `${API}/articles?limit=${limit}&offset=${offset}`,
    { signal },
  );

  return handleResponse(response);
}

export async function getArticle(slug, signal) {
  const response = await fetch(`${API}/articles/${slug}`, { signal });

  return handleResponse(response);
}
