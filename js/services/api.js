const BASE_URL = 'https://api.testingapis.com/api';

async function request(path, options = {}) {
    const response = await fetch(`${BASE_URL}${path}`, options);

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
}

export async function getRawMovies() {
    return request('/Movies');
}