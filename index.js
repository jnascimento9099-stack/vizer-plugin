const baseUrl = "https://vizer.bond";

async function search(query) {
    const url = `${baseUrl}/pesquisar/${encodeURIComponent(query)}`;
    const response = await fetch(url);
    const html = await response.text();
    return html; 
}

async function load(url) {
    const response = await fetch(url);
    const html = await response.text();
    return html;
}

