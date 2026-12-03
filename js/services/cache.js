const PREFIX = 'movie-cache:';
const TTL = 5 * 60 * 1000;

export function getCache(query) {
    try {
        const key = PREFIX + query;
        const cached = JSON.parse(localStorage.getItem(key));

        if (!cached) return null;

        if (Date.now() - cached.timestamp >= TTL) {
            localStorage.removeItem(key);
            return null;
        }

        return cached.data;
    } catch {
        return null;
    }
}

export function setCache(query, data) {
    try {
        localStorage.setItem(PREFIX + query, JSON.stringify({
            timestamp: Date.now(),
            data
        }));
    } catch {
        // Сховище недоступне
    }
}