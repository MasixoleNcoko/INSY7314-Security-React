# Pull down base image
FROM node:22-alpine

# Set where files will live in container
WORKDIR /usr/src/app

# Copy json file
COPY package*.json ./

# Install packages, so API will work in containers
RUN npm i

# Copy across actual code
COPY . .

# Allow application to talk to outside world
EXPOSE 3000

# Run API
CMD ["npm", "run", "dev"]