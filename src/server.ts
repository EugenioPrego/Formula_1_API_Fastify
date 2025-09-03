
import fastify from "fastify";

import cors from "@fastify/cors";

const server = fastify({logger: true});

// permitindo que todos navegadores possam ser compatíveis com a api
server.register(cors, {
    origin:"*"
})

const teams = [
  { id: 1, name: "Mercedes-AMG Petronas Formula One Team", base: "Brackley, United Kingdom" },
  { id: 2, name: "Red Bull Racing", base: "Milton Keynes, United Kingdom" },
  { id: 3, name: "Ferrari", base: "Maranello, Italy" },
  { id: 4, name: "McLaren F1 Team", base: "Woking, United Kingdom" },
  { id: 5, name: "Aston Martin Aramco Formula One Team", base: "Silverstone, United Kingdom" },
  { id: 6, name: "Alpine F1 Team", base: "Enstone, United Kingdom" },
  { id: 7, name: "Williams Racing", base: "Grove, United Kingdom" },
  { id: 8, name: "Kick Sauber (Stake F1 Team)", base: "Hinwil, Switzerland" },
  { id: 9, name: "Haas F1 Team", base: "Kannapolis, United States" },
  { id: 10, name: "RB Formula One Team (Visa Cash App RB)", base: "Faenza, Italy" }
];


// criando rota 1
server.get("/teams", async(req, res) => {
    res.type("application/json").code(200);
    return teams;
});

const drivers = [
  { id: 1, name: "Max Verstappen", team: "Red Bull Racing" },
  { id: 2, name: "Liam Lawson", team: "Red Bull Racing" },
  { id: 3, name: "Charles Leclerc", team: "Ferrari" },
  { id: 4, name: "Lewis Hamilton", team: "Ferrari" },
  { id: 5, name: "Lando Norris", team: "McLaren" },
  { id: 6, name: "Oscar Piastri", team: "McLaren" },
  { id: 7, name: "George Russell", team: "Mercedes" },
  { id: 8, name: "Andrea Kimi Antonelli", team: "Mercedes" },
  { id: 9, name: "Fernando Alonso", team: "Aston Martin" },
  { id: 10, name: "Lance Stroll", team: "Aston Martin" },
  { id: 11, name: "Pierre Gasly", team: "Alpine" },
  { id: 12, name: "Jack Doohan", team: "Alpine" },
  { id: 13, name: "Esteban Ocon", team: "Haas" },
  { id: 14, name: "Oliver Bearman", team: "Haas" },
  { id: 15, name: "Yuki Tsunoda", team: "Racing Bulls" },
  { id: 16, name: "Isack Hadjar", team: "Racing Bulls" },
  { id: 17, name: "Alexander Albon", team: "Williams" },
  { id: 18, name: "Carlos Sainz Jr.", team: "Williams" },
  { id: 19, name: "Nico Hülkenberg", team: "Stake Racing (Sauber)" },
  { id: 20, name: "Gabriel Bortoleto", team: "Stake Racing (Sauber)" }
];


// criando rota 2
server.get("/drivers", async(req, res) => {
     res.type("application/json").code(200);
     return drivers;
});

// criando uma interface ou contrato
interface driver_params{
    id: string;
}

// listar piloto por id
server.get<{ Params: driver_params }>("/drivers/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const driver = drivers.find((d) => d.id === id);

  if (!driver) {
    // caso não encontre
    res.type("application/json").code(404);
    return { message: "Driver Not Found" };
  }

  // caso encontre
  res.type("application/json").code(200);
  return driver;
});

// listar team por id
server.get<{ Params: driver_params }>("/teams/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const team = teams.find((d) => d.id === id);

  if (!team) {
    // caso não encontre
    res.type("application/json").code(404);
    return { message: "Driver Not Found" };
  }

  // caso encontre
  res.type("application/json").code(200);
  return team;
});

server.listen({port:3333}, () =>{
    console.log("Server Init");
})



