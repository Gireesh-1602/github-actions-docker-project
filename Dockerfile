
# Use Node.js 22 Alpine as the base image
FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy dependency manifests
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy application source
COPY app.js ./

# Run as non-root user
USER node

# Application port
EXPOSE 3000

# Start application
CMD ["npm", "start"]
