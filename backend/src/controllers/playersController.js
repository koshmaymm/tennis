import * as cheerio from "cheerio";
import { TTW_RATING_URL } from "../constants/urls.js";
import {
    PLAYERS_PAGE_SIZE,
    TTW_PAGE_SIZE,
    FETCH_TIMEOUT_MS,
} from "../constants/limits.js";

const toNumber = (text) => {
    const number = parseFloat(text);
    return Number.isNaN(number) ? null : number;
};

const parsePlayers = (html) => {
    const $ = cheerio.load(html);

    const players = $(".card-holder .card-item a")
        .map((_, element) => {
            const card = $(element);
            const stat = (name) =>
                card.find(`.player-card-${name} strong`).text().trim();
            const photo = card.find(".player-card-photo img").attr("src");

            return {
                id: card.attr("href").split("/").pop(),
                name: card.find("h2").attr("title"),
                url: card.attr("href"),
                photo: photo.includes("default.png")
                    ? null
                    : `${TTW_RATING_URL}${photo}`,
                rating: toNumber(card.find(".player-card-rating-full").text()),
                city: stat("city") || null,
                age: toNumber(stat("age")),
                gender: card.find(".player-card-gender").attr("title") || null,
                tournaments: toNumber(stat("tournaments")),
                efficiency: toNumber(stat("efficiency")),
            };
        })
        .get();

    const pages = $(".pagination .page-link")
        .map((_, element) => toNumber($(element).text()))
        .get()
        .filter((page) => page !== null);

    return { players, totalPages: Math.max(1, ...pages) };
};

const fetchPage = async (search, page) => {
    const path = page === 1 ? "/en/players" : `/en/players/page${page}`;
    const url = new URL(path, TTW_RATING_URL);
    url.search = new URLSearchParams({ search, sort: "last" }).toString();

    let response;
    try {
        response = await fetch(url, {
            headers: { "User-Agent": "Mozilla/5.0", "Accept-Language": "en" },
            signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        });
    } catch {
        throw new Error("ttwrating.com is unreachable");
    }

    if (!response.ok) {
        throw new Error(`ttwrating.com responded with ${response.status}`);
    }

    return parsePlayers(await response.text());
};

// ttwrating.com shows TTW_PAGE_SIZE players per page; each of its pages is
// split into smaller pages of PLAYERS_PAGE_SIZE.
export const getPlayers = async (req, res) => {
    const { search, page = "1" } = req.query;
    const subpages = TTW_PAGE_SIZE / PLAYERS_PAGE_SIZE;
    const ttwPage = Math.ceil(Number(page) / subpages);
    const start = ((Number(page) - 1) % subpages) * PLAYERS_PAGE_SIZE;

    let current;
    let last;
    try {
        current = await fetchPage(search, ttwPage);
        last =
            current.totalPages > ttwPage
                ? await fetchPage(search, current.totalPages)
                : current;
    } catch (error) {
        res.status(502).json({ error: error.message });
        return;
    }

    const total =
        (current.totalPages - 1) * TTW_PAGE_SIZE + last.players.length;

    res.json({
        search,
        page: Number(page),
        totalPages: Math.max(1, Math.ceil(total / PLAYERS_PAGE_SIZE)),
        players: current.players.slice(start, start + PLAYERS_PAGE_SIZE),
    });
};
