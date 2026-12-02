import { LIGAS_URL, LIGAS_RANKING_PATH } from "../constants/urls.js";
import {
    PLAYERS_PAGE_SIZE,
    LIGAS_CACHE_TTL_MS,
    FETCH_TIMEOUT_MS,
} from "../constants/limits.js";
import { CYRILLIC_TO_LATIN } from "../constants/transliteration.js";

// ligas.io returns the whole ranking (~3000 players) in one response,
// so it is cached and searched here.
let cache = { expires: 0, players: [] };

// Reduces a name to a loose Latin form, so different spellings of the same
// name match: "Кіянов", "Kiianov" and "Kiyanov" all become "kianov".
const fold = (text) =>
    [...text.toLowerCase()]
        .map((char) => CYRILLIC_TO_LATIN[char] ?? char)
        .join("")
        .normalize("NFD")
        .replace(/[^a-z ]/g, "")
        .replace(/kh/g, "h")
        .replace(/g/g, "h")
        .replace(/[yj]/g, "i")
        .replace(/w/g, "v")
        .replace(/x/g, "ks")
        .replace(/i+/g, "i")
        .replace(/ +/g, " ")
        .trim();

const toPlayer = (item) => {
    const field = (key) =>
        item.fields.find((entry) => entry.key === key)?.value || null;
    const birthYear = Number(field("birthyear"));
    const sex = field("sex");

    return {
        id: String(item.userId),
        name: item.userName.replace(/ +/g, " ").trim(),
        url: `${LIGAS_URL}${LIGAS_RANKING_PATH}/participant/${item.userId}`,
        photo: null,
        rating: item.value ?? null,
        city: field("city"),
        age: birthYear ? new Date().getFullYear() - birthYear : null,
        gender: sex === "m" ? "Male" : sex === "f" ? "Female" : null,
        tournaments: null,
        efficiency: null,
    };
};

const loadRanking = async () => {
    if (Date.now() < cache.expires) return cache.players;

    const today = new Date();
    const date = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
    const [, organization, , ranking] = LIGAS_RANKING_PATH.split("/");
    const url = new URL(
        `/api/organizations/${organization}/rankings/${ranking}/items/${date}`,
        LIGAS_URL,
    );

    let response;
    try {
        response = await fetch(url, {
            headers: { "User-Agent": "Mozilla/5.0", "Accept-Language": "en" },
            signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        });
    } catch {
        throw new Error("ligas.io is unreachable");
    }

    if (!response.ok) {
        throw new Error(`ligas.io responded with ${response.status}`);
    }

    let items;
    try {
        items = await response.json();
    } catch {
        throw new Error("ligas.io returned an invalid response");
    }

    const players = items
        .filter((item) => item.userId && item.userName)
        .map((item) => ({ key: fold(item.userName), player: toPlayer(item) }));

    cache = { expires: Date.now() + LIGAS_CACHE_TTL_MS, players };
    return players;
};

export const getLigasPlayers = async (req, res) => {
    const { search, page = "1" } = req.query;

    let ranking;
    try {
        ranking = await loadRanking();
    } catch (error) {
        res.status(502).json({ error: error.message });
        return;
    }

    const query = fold(search);
    const matches = ranking
        .filter(({ key }) => query && key.includes(query))
        .map(({ player }) => player);
    const totalPages = Math.max(1, Math.ceil(matches.length / PLAYERS_PAGE_SIZE));
    const start = (Number(page) - 1) * PLAYERS_PAGE_SIZE;

    res.json({
        search,
        page: Number(page),
        totalPages,
        players: matches.slice(start, start + PLAYERS_PAGE_SIZE),
    });
};
