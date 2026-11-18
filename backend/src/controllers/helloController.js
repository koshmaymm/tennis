export const getHello = (req, res) => {
    const name = req.query.name || "world";
    res.json({ message: `Hello, ${name}!` });
};
