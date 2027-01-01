# The output is static files, so always build natively instead of under QEMU
FROM --platform=$BUILDPLATFORM node:26-alpine AS builder
WORKDIR /app
# Copy src and package.json to the container
COPY . /app
# Set up Node
RUN npm ci
# Build Astro project
RUN npm run build

FROM node:26-alpine AS deploy
WORKDIR /app
# Copy the built files from the previous stage
COPY --from=builder /app/dist /app/dist
# Install a simple HTTP server to serve the built files
RUN npm install -g serve
# Expose the port that the server will run on
EXPOSE 8000
# Start the server to serve the built files
CMD ["serve", "dist", "-l", "8000"]
