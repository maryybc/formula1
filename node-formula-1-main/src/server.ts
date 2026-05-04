import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true });

server.register(cors, {
  origin: "*",
});

const teams = [
  { id: 1, name: "McLaren", base: "Woking, United Kingdom" },
  { id: 2, name: "Mercedes", base: "Brackley, United Kingdom" },
  { id: 3, name: "Red Bull Racing", base: "Milton Keynes, United Kingdom" },
  { id: 4, name: "Ferrari", base: "Maranello, Italy" },
  { id: 5, name: "Alpine", base: "Enstone, United Kingdom" },
  { id: 6, name: "Aston Martin", base: "Silverstone, United Kingdom" },
  { id: 7, name: "Alfa Romeo Racing", base: "Hinwil, Switzerland" },
  { id: 8, name: "AlphaTauri", base: "Faenza, Italy" },
  { id: 9, name: "Williams", base: "Grove, United Kingdom" },
  { id: 10, name: "Haas", base: "Kannapolis, United States" },
  { id: 11, name: "Uralkali Haas F1 Team", base: "Banbury, United Kingdom" },
  { id: 12, name: "Scuderia Toro Rosso", base: "Faenza, Italy" },
  { id: 13, name: "BMW Sauber", base: "Hinwil, Switzerland" },
  { id: 14, name: "Lotus F1 Team", base: "Enstone, United Kingdom" },
  { id: 15, name: "Force India", base: "Silverstone, United Kingdom" },
  { id: 16, name: "Racing Point", base: "Silverstone, United Kingdom" },
  { id: 17, name: "Brawn GP", base: "Brackley, United Kingdom" },
  { id: 18, name: "Manor Marussia", base: "Banbury, United Kingdom" },
  { id: 19, name: "Caterham F1 Team", base: "Leafield, United Kingdom" },
  { id: 20, name: "HRT F1 Team", base: "Madrid, Spain" },
  { id: 21, name: "Toyota Racing", base: "Cologne, Germany" },
  { id: 22, name: "Jaguar Racing", base: "Milton Keynes, United Kingdom" },
];

const drivers = [
  { id: 1, name: "Max Verstappen", team: "Red Bull Racing" },
  { id: 2, name: "Lewis Hamilton", team: "Ferrari" },
  { id: 2, name: "Lando Norris", team: "McLaren" },
  { id: 4, name: "Charles Leclerc", team: "Ferrari" },
  { id: 5, name: "Carlos Sainz", team: "Ferrari" },
  { id: 6, name: "George Russell", team: "Mercedes" },
  { id: 7, name: "Sergio Perez", team: "Red Bull Racing" },
  { id: 8, name: "Fernando Alonso", team: "Aston Martin" },
  { id: 9, name: "Lance Stroll", team: "Aston Martin" },
  { id: 10, name: "Oscar Piastri", team: "McLaren" },
  { id: 11, name: "Pierre Gasly", team: "Alpine" },
  { id: 12, name: "Esteban Ocon", team: "Alpine" },
  { id: 13, name: "Valtteri Bottas", team: "Alfa Romeo Racing" },
  { id: 14, name: "Zhou Guanyu", team: "Alfa Romeo Racing" },
  { id: 15, name: "Yuki Tsunoda", team: "AlphaTauri" },
  { id: 16, name: "Alexander Albon", team: "Williams" },
  { id: 17, name: "Logan Sargeant", team: "Williams" },
  { id: 18, name: "Kevin Magnussen", team: "Haas" },
  { id: 19, name: "Nico Hulkenberg", team: "Haas" },
];

server.get("/teams", async (request, response) => {
  response.type("application/json").code(200);
  return { teams };
});

server.get("/drivers", async (request, response) => {
  response.type("application/json").code(200);
  return { drivers };
});

interface DriverParams {
  id: string;
}

server.get<{ Params: DriverParams }>(
  "/drivers/:id",
  async (request, response) => {
    const id = parseInt(request.params.id);
    const driver = drivers.find((d) => d.id === id);

    if (!driver) {
      response.type("application/json").code(404);
      return { message: "Driver Not Found" };
    } else {
      response.type("application/json").code(200);
      return { driver };
    }
  }
);

server.listen({ port: 3333 }, () => {
  console.log("Server init");
});
