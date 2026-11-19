// Kept in memory only: the list resets when the backend restarts.
const tournamentPlayers = [];

export const getTournamentPlayers = (req, res) => {
    res.json({ players: tournamentPlayers });
};

export const createTournamentPlayer = (req, res) => {
    const { id, name, url, photo, rating, city, age, gender, tournaments, efficiency } =
        req.body;

    // The url is unique across both sources, unlike the id.
    if (tournamentPlayers.some((player) => player.url === url)) {
        res.json({ players: tournamentPlayers });
        return;
    }

    tournamentPlayers.push({
        id,
        name,
        url,
        photo,
        rating,
        city,
        age,
        gender,
        tournaments,
        efficiency,
    });
    res.status(201).json({ players: tournamentPlayers });
};

export const deleteTournamentPlayer = (req, res) => {
    const index = tournamentPlayers.findIndex(
        (player) => player.url === req.query.url,
    );

    if (index !== -1) tournamentPlayers.splice(index, 1);
    res.json({ players: tournamentPlayers });
};
