import { randomUUID } from 'crypto';

export const pets = [
    {
        id: randomUUID(),
        nome: "Thor",
        raca: "Rottweiler",
        idade: 3,
        nomeTutor: "Edgar Souza"
    },
    {
        id: randomUUID(),
        nome: "Caramelo",
        raca: "Vira-lata",
        idade: 6,
        nomeTutor: "Ana Maria"
    },
    {
        id: randomUUID(),
        nome: "Pipoca",
        raca: "Pinscher",
        idade: 10,
        nomeTutor: "Juliana Gomes"
    }
];