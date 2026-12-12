
# Use Node.js as the base image
FROM node:22-alpine

# Set working directory inside container
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install application dependencies
RUN npm ci --omit=dev

# Copy application source code
COPY app.js .

# Application port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
