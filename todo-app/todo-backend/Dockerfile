FROM node:24

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci

COPY . .

ENV NODE_ENV=production

CMD ["npm", "start"]

## docker run --rm --name todo-backend -p 3000:3000 todo-backend