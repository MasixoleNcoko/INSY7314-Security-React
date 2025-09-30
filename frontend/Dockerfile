# Pull down base image
FROM node:22-alpine

# Set directory
WORKDIR /usr/src/app

# Copy package file
COPY package*.json ./

# Install required stuff
RUN npm i

# Copy across
COPY . .

# Allow application to talk to outside world
EXPOSE 5173

# Run API
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]