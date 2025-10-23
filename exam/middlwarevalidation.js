export default function validaton(req, res, next) {
    const { name, age } = req.body;
    if (typeof name !== 'string') {
        return res.status(400).json({ error: "invalid name" });
    }
    if (typeof age !== 'number' || age < 18) {
        return res.status(400).json({ error: "invalid age" });
    }   
next();
}