import express from "express";
import * as dotenv from "dotenv";
import { pets } from "./pets.js";
import { randomUUID } from 'crypto';
import cors from 'cors';
import { validatePetMiddleware } from "./midlewares.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// GET /pets - Listar pets
app.get("/pets", (req, res) => {
    try {
        res.status(200).send({
            ok: true,
            mensagem: "Pets listados com sucesso!",
            dados: pets
        });
    } catch (error) {
        console.log(error.stack);
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    }
});

// POST /pets - Cria um novo pet
app.post("/pets", [validatePetMiddleware], (req, res) => {
    try {
        // 1 - Entrada
        const body = req.body;
        const novoPet = {
            id: randomUUID(),
            nome: body.nome,
            raca: body.raca,
            idade: body.idade,
            nomeTutor: body.nomeTutor
        }

        // 2 - Processamento
        pets.push(novoPet);

        // 3 - Saída
        res.status(201).send({
            ok: true,
            mensagem: "Pet criado com sucesso!",
            dados: pets
        });
    } catch (error) {
        console.log(error.stack);
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    }
});

// GET /pets/:id - Obter um pet pelo ID
app.get("/pets/:id", (req, res) => {
    // 1 - Entrada
    const { id } = req.params;

    // 2 - Processamento
    const pet = pets.find((item) => item.id === id);
    if (!pet) {
        res.status(404).send({
            ok: false,
            mensagem: "Pet não encontrado"
        });
    }

    res.status(200).send({
        ok: true,
        mensagem: "Pet obtido com sucesso!",
        dados: pet
    });
});

// PUT pets/:id - Atualiza pet específico
app.put("/pets/:id", [validatePetMiddleware], (req, res) => {
    try {
        // 1 - Entrada
        const { id } = req.params;
        const { nome, raca, idade, nomeTutor} = req.body || {};

        // 2 - Processamento
        const pet = pets.find(item => item.id === id);
        if (!pet) {
            return res.status(404).send({
                ok: false,
                mensagem: "Pet não encontrado"
            });
        }

        pet.nome = nome;
        pet.raca = raca;
        pet.idade = idade;
        pet.nomeTutor = nomeTutor;

        res.status(200).send({
            ok: true,
            mensagem: "Pet atualizado com sucesso!",
            dados: pets
        });
    } catch (error) {
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    }
});

// DELETE /pets/:id
app.delete("/pets/:id", (req, res) => {
    // 1 - Entrada
    const { id } = req.params;

    // 2 - Processamento
    const petIndex = pets.findIndex((item) => item.id === id);
    if (petIndex < 0) {
        return res.status(404).send({
            ok: false,
            mensagem: "Pet não encontrado"
        });
    }

    pets.splice(petIndex, 1);

    // 3 - Saída
    res.status(200).send({
        ok: true,
        mensagem: "Pet deletado com sucesso!",
        dados: pets
    });
});

const porta = process.env.PORT;
app.listen(porta, () => {
    console.log(`Servidor rodando na porta ${porta}`);
});