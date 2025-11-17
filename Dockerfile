FROM node:18-alpine

# Create app directory
WORKDIR /app

# Install app dependencies
COPY package.json ./
RUN npm install --production

# Bundle app source
COPY . .

# Ensure data directory exists
RUN mkdir -p /app/data

# Expose port and declare volume for persistence
EXPOSE 3000
VOLUME ["/app/data"]

CMD ["npm", "start"]
# Use Node.js Alpine image for smaller size
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json (if available)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Expose the port the app runs on
EXPOSE 3000

# Command to run the application
CMD ["npm", "start"]
