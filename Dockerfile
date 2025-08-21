# # Stage 1: Build the Angular application
# FROM node:18-alpine as builder
# WORKDIR /app
# COPY package.json package-lock.json ./
# RUN npm install
# COPY . .
# RUN npm run build --prod

# # Stage 2: Serve the application with Nginx
# FROM nginx:alpine
# COPY --from=builder /app/dist/visitor-frontend-with-sec /usr/share/nginx/html
# EXPOSE 80


  # Stage 1: Build Angular app
FROM node:20 AS build

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json first for caching
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of the application code
COPY . .

# Build Angular app for production
RUN npm run build --prod

# Stage 2: Serve app with Nginx
FROM nginx:alpine

# Copy built Angular app to Nginx HTML folder
COPY --from=build /app/dist/* /usr/share/nginx/html/

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]