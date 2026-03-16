
export const validatePetMiddleware = (req, res, next) => {
    try {
        const body = req.body;

        if (!body.nome) {
            return res.status(400).send({
                ok: false,
                mensagem: "O campo nome não foi informado"
            });
        }

        if (!body.raca) {
            return res.status(400).send({
                ok: false,
                mensagem: "O campo raça não foi informado"
            });
        }

        if (!body.idade) {
            return res.status(400).send({
                ok: false,
                mensagem: "O campo idade não foi informado"
            });
        }

        if (!body.nomeTutor) {
            return res.status(400).send({
                ok: false,
                mensagem: "O campo nome tutor não foi informado"
            });
        }

        next();
    } catch (error) {
        return res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    }
};