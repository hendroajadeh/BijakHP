# Stage 1: Build aplikasi React + Vite
# Menggunakan node:22-bookworm-slim (Debian glibc + Node >=22.12) agar native binding
# Linux untuk Rolldown (Vite 8) dan Tailwind Oxide berjalan normal.
FROM node:22-bookworm-slim AS builder

WORKDIR /app

# Hanya salin package.json (lewati package-lock.json dari Windows untuk menghindari
# bug npm optionalDependencies #4828 saat install di container Linux)
COPY package.json ./
RUN npm install --include=optional

COPY . .
RUN npm run build

# Stage 2: Serve static build (dist/) dengan Nginx di port 3000
FROM nginx:1.27-alpine AS runner

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]
