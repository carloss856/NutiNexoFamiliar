# NutriNexo Familiar

NutriNexo Familiar es una aplicacion web mobile-first y PWA para estimar, visualizar y conversar sobre necesidades nutricionales familiares. El prototipo usa datos simulados y calculos aproximados para orientar decisiones cotidianas sin convertirse en una app de dieta, conteo obsesivo de calorias o diagnostico medico.

La aplicacion esta pensada para familias en Venezuela y prioriza telefonos: puede instalarse desde el navegador como acceso directo, sin depender de Play Store.

## Proposito

- Crear un perfil familiar con datos simples.
- Calcular estimaciones educativas de energia, proteina, carbohidratos, grasas saludables y agua.
- Mostrar recomendaciones por integrante y por familia.
- Adaptar la guia a objetivos deportivos como hipertrofia, definicion, deficit o superavit.
- Considerar alimentacion especial con seleccion multiple.
- Generar una guia semanal simulada con alimentos accesibles.
- Cuidar privacidad, accesibilidad y lenguaje respetuoso.

## Principios Eticos

- No diagnostica enfermedades.
- No reemplaza a nutricionistas, pediatras ni profesionales de salud.
- No pide diagnosticos, sexo, altura, ingresos ni ubicacion exacta.
- El peso es opcional, local y se usa solo para refinar estimaciones.
- No usa rankings, rachas, notificaciones invasivas ni patrones adictivos.
- Evita lenguaje de culpa, castigo o "peso ideal".

## Funcionalidades

| Modulo | Incluye |
| --- | --- |
| Bienvenida | Proposito, aviso etico y entrada al flujo |
| Perfil familiar | Nombre familiar, integrantes, edad, peso opcional, actividad y objetivos |
| Alimentacion especial | Seleccion multiple: vegetariana, evita lacteos, evita gluten, textura suave o indicacion profesional |
| Objetivo deportivo | General, hipertrofia, definicion, deficit o superavit |
| Calculo nutricional | Energia, proteina, carbohidratos, grasas saludables y agua |
| Resultados | Tarjetas, graficas, indicadores y recomendaciones en gramos |
| Plato Familiar Inteligente | Vista visual de grupos alimenticios |
| Guia semanal | Semana simulada con adaptaciones por familia |
| Privacidad | Persistencia local y borrado total de datos |
| PWA | Manifest, service worker, iconos y modo instalable |

## Stack Tecnologico

- React 19
- Vite
- TypeScript
- Tailwind CSS
- Zustand
- React Hook Form
- Zod
- Recharts
- Lucide React
- vite-plugin-pwa
- Vitest
- Testing Library

## Requisitos

- Node.js 24 o superior recomendado
- npm 11 o superior recomendado

## Instalacion

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

Servidor local por defecto:

```txt
http://127.0.0.1:5173
```

## Scripts

```bash
npm run dev       # inicia Vite en modo desarrollo
npm run lint      # ejecuta ESLint
npm run test      # ejecuta tests en modo watch
npm run test:run  # ejecuta tests una vez
npm run build     # compila TypeScript y genera build PWA
npm run preview   # previsualiza el build
```

## Build PWA

```bash
npm run build
npm run preview
```

El build genera:

- `dist/manifest.webmanifest`
- `dist/sw.js`
- assets precacheados
- iconos PWA desde `public/`

Para instalacion real en telefono, publicar en HTTPS. En local, los navegadores permiten probar PWA usando `localhost` o `127.0.0.1`.

## Estructura Del Proyecto

```txt
src/
  app/              # shell, layout y navegacion
  components/       # componentes UI reutilizables
  data/             # mock data, alimentos y guias
  domain/           # tipos, validaciones y reglas de calculo
  features/         # modulos funcionales
    family/
    nutrition/
    pwa/
    weekly-guide/
  pages/            # pantallas principales
  store/            # estado global y persistencia local
  tests/            # setup de pruebas
  utils/            # helpers generales
```

## Modelo De Calculo

Los calculos son aproximados y educativos:

- Energia base por edad, actividad, objetivo general y objetivo deportivo.
- Peso opcional para refinar proteina, agua y energia.
- Proteina alta para definicion, deficit e hipertrofia.
- Harinas y tuberculos moderados en deficit/definicion.
- Grasas saludables visibles como parte importante del plan.
- Guia de comida expresada en gramos.

El sistema mantiene avisos visibles para aclarar que no es una recomendacion medica personalizada.

## Datos Locales

La app usa `localStorage` mediante Zustand persist. No hay backend ni base de datos real.

El usuario puede borrar sus datos desde la pantalla de privacidad.

## Pruebas

```bash
npm run test:run
```

Cobertura actual:

- Reglas de calculo nutricional.
- Validaciones de formularios.
- Flujo principal de perfil, resultados y guia.
- Adaptaciones para menores de 3 anos y alimentacion especial.
- Objetivos deportivos y ajuste de proteina.

## Estado Del Prototipo

Completado como frontend funcional de alta fidelidad:

- Mobile-first
- Responsive
- Instalable como PWA
- Sin backend
- Con datos simulados
- Con validacion y manejo de estados
- Con enfoque etico y privado

## Licencia

Proyecto academico/prototipo. Definir licencia formal antes de publicarlo como producto.
