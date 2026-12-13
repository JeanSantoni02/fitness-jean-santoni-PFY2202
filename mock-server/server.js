/*
 * Backend MOCK de la app de entrenamientos.
 *  - API REST    -> http://localhost:4000/api/entrenamientos  (título, duración y categoría)
 *  - API GraphQL -> http://localhost:4000/graphql             (ejercicios, repeticiones y calorías)
 *
 * Los datos se leen desde archivos JSON en ./data (no hay base de datos real).
 */
import express from 'express';
import cors from 'cors';
import { readFileSync } from 'node:fs';
import { createSchema, createYoga } from 'graphql-yoga';

const PUERTO = 4000;
const leerJSON = (archivo) => JSON.parse(readFileSync(new URL(`./data/${archivo}`, import.meta.url), 'utf-8'));

const entrenamientos = leerJSON('entrenamientos.json');
const detalles = leerJSON('detalles.json');

const app = express();
app.use(cors());

// Simula la latencia de un servidor real
app.use((req, res, next) => setTimeout(next, 250));

/* ============================ API REST ============================ */

// GET /api/entrenamientos?categoria=Cardio&q=texto
app.get('/api/entrenamientos', (req, res) => {
  const { categoria, q } = req.query;
  let resultado = entrenamientos;
  if (categoria) resultado = resultado.filter((e) => e.categoria === categoria);
  if (q) {
    const texto = String(q).toLowerCase();
    resultado = resultado.filter(
      (e) => e.titulo.toLowerCase().includes(texto) || e.descripcion.toLowerCase().includes(texto)
    );
  }
  res.json(resultado);
});

// GET /api/entrenamientos/:id
app.get('/api/entrenamientos/:id', (req, res) => {
  const entrenamiento = entrenamientos.find((e) => e.id === Number(req.params.id));
  if (!entrenamiento) return res.status(404).json({ error: 'Entrenamiento no encontrado' });
  res.json(entrenamiento);
});

/* ============================ API GraphQL ============================ */

const typeDefs = /* GraphQL */ `
  type Ejercicio {
    id: ID!
    nombre: String!
    series: Int!
    "Repeticiones por serie (null si el ejercicio es por tiempo)"
    repeticiones: Int
    "Duración por serie en segundos (null si el ejercicio es por repeticiones)"
    duracionSegundos: Int
    descansoSegundos: Int!
    calorias: Int!
    musculos: [String!]!
  }

  type DetalleEntrenamiento {
    id: ID!
    titulo: String!
    categoria: String!
    objetivo: String!
    equipamiento: [String!]!
    ejercicios: [Ejercicio!]!
    totalEjercicios: Int!
    totalSeries: Int!
    caloriasQuemadas: Int!
  }

  type Query {
    "Detalle adicional de un entrenamiento: ejercicios, repeticiones y calorías quemadas"
    detalleEntrenamiento(id: ID!): DetalleEntrenamiento
  }
`;

const resolvers = {
  Query: {
    detalleEntrenamiento: (_, { id }) => {
      const base = entrenamientos.find((e) => e.id === Number(id));
      const detalle = detalles.find((d) => d.entrenamientoId === Number(id));
      return base && detalle ? { ...base, ...detalle } : null;
    }
  },
  DetalleEntrenamiento: {
    totalEjercicios: (d) => d.ejercicios.length,
    totalSeries: (d) => d.ejercicios.reduce((suma, e) => suma + e.series, 0),
    caloriasQuemadas: (d) => d.ejercicios.reduce((suma, e) => suma + e.calorias, 0)
  }
};

// graphql-yoga incluye GraphiQL: abrir http://localhost:4000/graphql en el navegador para probar consultas
const yoga = createYoga({
  schema: createSchema({ typeDefs, resolvers }),
  graphqlEndpoint: '/graphql',
  logging: 'warn'
});
app.use(yoga.graphqlEndpoint, yoga);

app.listen(PUERTO, () => {
  console.log('Backend mock listo:');
  console.log(`  REST    -> http://localhost:${PUERTO}/api/entrenamientos`);
  console.log(`  GraphQL -> http://localhost:${PUERTO}/graphql`);
});
