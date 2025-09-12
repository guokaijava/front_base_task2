export async function PostFetcher(url: string, { arg }) {
    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(arg)
    });
    return response.json();
}

function objectToUrlParams(obj, encode = true) {
  return Object.entries(obj)
    .map(([key, val]) => {
      if (val === null || val === undefined) return '';
      const value = encode ? encodeURIComponent(val) : val;
      return `${encodeURIComponent(key)}=${value}`;
    })
    .filter(Boolean)
    .join('&');
}

export async function GetFetcher(url: string) {
    const response = await fetch(url, {
        method: 'GET',
    });
    return response.json();
}