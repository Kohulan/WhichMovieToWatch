# syntax=docker/dockerfile:1
# check=skip=SecretsUsedInArgOrEnv
# (Parser directives above must stay first. The skip is safe: the VITE_* keys are
# public client keys that ship in the JS bundle, not secrets.)

# ---- Build stage: compile the static site ----
FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Vite bakes these client-side API keys into the JS bundle at build time.
# They are public by design; only the build stage sees them.
ARG VITE_TMDB_API_KEY=""
ARG VITE_OMDB_API_KEY=""
RUN VITE_TMDB_API_KEY="$VITE_TMDB_API_KEY" \
    VITE_OMDB_API_KEY="$VITE_OMDB_API_KEY" \
    npm run build

# ---- Runtime stage: serve dist/ with nginx ----
FROM nginx:1.30-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
