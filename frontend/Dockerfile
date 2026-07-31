# ==========================
# Stage 1 - Build
# ==========================
FROM node:22-alpine AS builder

WORKDIR /app

ARG VITE_FIREBASE_APIKEY
ARG VITE_API_URL
ARG VITE_RAZORPAY_KEY_ID

ENV VITE_FIREBASE_APIKEY=${VITE_FIREBASE_APIKEY}
ENV VITE_API_URL=${VITE_API_URL}
ENV VITE_RAZORPAY_KEY_ID=${VITE_RAZORPAY_KEY_ID}

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build


# ==========================
# ==========================
# Stage 2 - Production
# ==========================
FROM nginx:alpine

# Remove default nginx configuration
RUN rm /etc/nginx/conf.d/default.conf

# Copy custom nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy React build files
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]