FROM node:18-alpine

WORKDIR /app

# Install dependencies
COPY package.json package-lock.json* ./
RUN npm install

# Copy source code and build
COPY . .
RUN npm run build

# Expose port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
