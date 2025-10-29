# Use Node.js official image
FROM node:18

# Create app directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all files
COPY . .

# Expose the backend port
EXPOSE 5000

# Run the server
CMD ["npm", "start"]
