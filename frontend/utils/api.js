const API_URL = 'http://localhost:5000/api';

export const api = {
    async post(endpoint, data, token = null) {
        const headers = {
            'Content-Type': 'application/json',
        };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const res = await fetch(`${API_URL}${endpoint}`, {
            method: 'POST',
            headers,
            body: JSON.stringify(data),
        });

        const json = await res.json();

        if (!res.ok) {
            throw new Error(json.message || 'Something went wrong');
        }

        return json;
    },

    async get(endpoint, token) {
        const headers = {
            'Content-Type': 'application/json',
        };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const res = await fetch(`${API_URL}${endpoint}`, {
            method: 'GET',
            headers,
        });

        const json = await res.json();

        if (!res.ok) {
            throw new Error(json.message || 'Something went wrong');
        }

        return json;
    },

    async delete(endpoint, token) {
        const headers = {
            'Content-Type': 'application/json',
        };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const res = await fetch(`${API_URL}${endpoint}`, {
            method: 'DELETE',
            headers,
        });

        const json = await res.json();

        if (!res.ok) {
            throw new Error(json.message || 'Something went wrong');
        }

        return json;
    }
};
