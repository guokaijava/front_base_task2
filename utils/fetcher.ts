export async function PostFetcher(url: string, { arg }:{arg:unknown}) {
    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(arg)
    });
    return response.json();
}

export async function GetFetcher(url: string) {
    const response = await fetch(url, {
        method: 'GET',
    });
    return response.json();
}