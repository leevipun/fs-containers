FROM node:24-alpine AS test
WORKDIR /usr/src/app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm test

FROM test AS build
ENV VITE_BACKEND_URL=http://localhost:3000
RUN npm run build

FROM node:24-alpine
WORKDIR /usr/src/app
RUN npm install -g serve
COPY --from=build /usr/src/app/dist ./dist

CMD ["serve", "-n", "dist"]
