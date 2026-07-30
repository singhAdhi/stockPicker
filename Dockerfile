# Dockerfile

# ─────────────────────────────────────
# Step 1: What base do we start with?
# ─────────────────────────────────────
# node:20-alpine means:
# - Take an Ubuntu Alpine image (tiny 5MB Linux)
# - With Node.js 20 already installed
# 
# Why alpine?
# Regular ubuntu image = 900MB
# Alpine = 5MB
# Smaller image = faster upload/download
FROM node:22-alpine

# ─────────────────────────────────────
# Step 2: Where should we work inside the container?
# ─────────────────────────────────────
# /app is the folder inside the container
# All following commands run from here
WORKDIR /app

# ─────────────────────────────────────
# Step 3: Copy package files FIRST
# ─────────────────────────────────────
# Why not copy everything at once?
# Docker caches each step
# If package.json did not change,
# Docker uses cached npm install layer
# Saves 2-3 minutes on every build
COPY package*.json ./
COPY prisma ./prisma/

# ─────────────────────────────────────
# Step 4: Install dependencies
# ─────────────────────────────────────
# This creates node_modules INSIDE the image
# When container runs, node_modules is already there
RUN npm ci

# Generate Prisma client
# Prisma needs this to work with your database
RUN npx prisma generate

# ─────────────────────────────────────
# Step 5: Copy your source code
# ─────────────────────────────────────
# The . means "everything in current folder"
# It copies your src/, utils/, etc.
# But NOT node_modules (we ignore it)
# NOT .env (we ignore it)
# The .dockerignore file controls what to skip
COPY . .

# ─────────────────────────────────────
# Step 6: Tell Docker what port app uses
# ─────────────────────────────────────
# This is documentation only
# Does not actually open the port
# Just tells anyone using this image:
# "This app listens on port 4000"
EXPOSE 4000

# ─────────────────────────────────────
# Step 7: What command runs when container starts?
# ─────────────────────────────────────
# This is like typing "node src/index.js" in terminal
# But automatic when container starts
# CMD ["node", "src/index.js"]

# Change the last line of your Dockerfile to this:
CMD npx prisma migrate deploy && node src/index.js
