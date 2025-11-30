const productName = "table";

const nuembers = [45, 78, 5];

interface User {
    name: string;
    email: string;
    age: number;
}

//asi se hereda a un type
/*type FullUser = User & {
    photo: string;
}; */

type Id = Record<"id", number>; // tipar con type me permite utilizar tambien los llamados utilities types

interface FullUser extends User, Id {
    photo: string;
}

const user: User = {
    name: "moises",
    email: "moises@gmail.com",
    age: 27,
};

const user2: FullUser = {
    id: 15,
    name: "isaias",
    email: "isaias@gmail.com",
    age: 20,
    photo: "moi.jpg",
};
