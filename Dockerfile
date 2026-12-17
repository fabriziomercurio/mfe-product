FROM node:20-alpine

WORKDIR /app

# Copies the dependency files and installs them into the container
COPY package*.json .
RUN npm install

# Copy the rest of the project
COPY . .

# Next.js standard port
EXPOSE 3000

# Start the development server
CMD ["npm", "run", "dev"]