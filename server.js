const express = require('express');
const dotenv = require('dotenv');
const crypto = require('crypto');

dotenv.config();

const app = express();
const PORT = 3000;

const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;
const REDIRECT_URI = process.env.SPOTIFY_REDIRECT_URI;

const PLAYLIST_ID = '4uoqgCzMLziAjW7x1DDEcb';

let accessToken = null;
let refreshToken = null;
let expiresAt = 0;

app.use(express.static('.'));

// Login to Spotify
app.get('/login', (req, res) => {
    const scopes = 'playlist-read-private playlist-read-collaborative';

    const params = new URLSearchParams({
        client_id: CLIENT_ID,
        response_type: 'code',
        redirect_uri: REDIRECT_URI,
        scope: scopes
    });

    res.redirect(
        'https://accounts.spotify.com/authorize?' +
        params.toString()
    );
});

// Spotify redirects here
app.get('/callback', async (req, res) => {
    const code = req.query.code;

    if (!code) {
        return res.status(400).send('Missing authorization code');
    }

    const credentials =
        Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64');

    const response = await fetch(
        'https://accounts.spotify.com/api/token',
        {
            method: 'POST',
            headers: {
                'Authorization': `Basic ${credentials}`,
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams({
                grant_type: 'authorization_code',
                code,
                redirect_uri: REDIRECT_URI
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        console.error(data);
        return res.status(500).send('Spotify authentication failed');
    }

    accessToken = data.access_token;
    refreshToken = data.refresh_token;
    expiresAt = Date.now() + data.expires_in * 1000;

    console.log('Spotify authentication successful');

    res.redirect('/');
});

// Refresh access token when necessary
async function getAccessToken() {
    if (accessToken && Date.now() < expiresAt - 60_000) {
        return accessToken;
    }

    if (!refreshToken) {
        throw new Error('Not authenticated with Spotify');
    }

    const credentials =
        Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64');

    const response = await fetch(
        'https://accounts.spotify.com/api/token',
        {
            method: 'POST',
            headers: {
                'Authorization': `Basic ${credentials}`,
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams({
                grant_type: 'refresh_token',
                refresh_token: refreshToken
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(JSON.stringify(data));
    }

    accessToken = data.access_token;
    expiresAt = Date.now() + data.expires_in * 1000;

    return accessToken;
}

// Get all tracks from your playlist
app.get('/api/tracks', async (req, res) => {
    try {
        const token = await getAccessToken();

        let url =
            `https://api.spotify.com/v1/playlists/${PLAYLIST_ID}/items?limit=50`;

        const tracks = [];

        while (url) {
            const response = await fetch(url, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const data = await response.json();

            if (!response.ok) {
                console.error(data);
                return res.status(response.status).json(data);
            }

            for (const item of data.items) {
                const track = item.item;

                if (track && track.type === 'track') {
                    tracks.push(track.id);
                }
            }

            url = data.next;
        }

        res.json(tracks);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`Website running at http://127.0.0.1:${PORT}`);
    console.log(`Spotify login: http://127.0.0.1:${PORT}/login`);
});