# 🚀 Node.js Microservices Template

A modern **Node.js + Express** microservices template designed to get you started quickly with a multi-service architecture, complete with PostgreSQL persistence and Docker orchestration.

## 🏗️ Project Structure

```text
.
├── mic-1/           # Microservice 1
│   ├── src/
│   ├── .env
│   └── Dockerfile
├── mic-2/           # Microservice 2
│   ├── src/
│   ├── .env
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

* **mic-1**: Depends on `mic-2` and PostgreSQL.
* **mic-2**: Standalone service.
* **postgres**: Database container with persistent storage.

---

## 🐳 Docker Setup

### Docker Compose

```yaml
version: '3.9'

networks:
  micro-net:

volumes:
  mic1-data:
  mic2-data:
  pg-data:

services:
  mic-1:
    build: ./mic-1
    ports:
      - "3000:3000"
    env_file:
      - ./mic-1/.env
    depends_on:
      - mic-2
      - postgres
    networks:
      - micro-net
    volumes:
      - mic1-data:/app/data

  mic-2:
    build: ./mic-2
    ports:
      - "4000:4000"
    env_file:
      - ./mic-2/.env
    networks:
      - micro-net
    volumes:
      - mic2-data:/app/data

  postgres:
    image: postgres:15
    container_name: postgres
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: micdb
    ports:
      - "5432:5432"
    volumes:
      - pg-data:/var/lib/postgresql/data
    networks:
      - micro-net
```

> Each microservice stores its own persistent data in Docker volumes.

---

### Dockerfile Template

Each microservice has a similar Dockerfile:

```dockerfile
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package.json and install dependencies
COPY package*.json ./
RUN npm install --production

# Copy source code
COPY . .

# Expose port
EXPOSE 3000

# Start app
CMD ["node", "src/server.js"]
```

---

## ⚡ Features

* Node.js v20 + Express
* Multi-service architecture
* PostgreSQL integration
* Dockerized for easy deployment
* Persistent storage with volumes
* Network isolation for microservices

---

## 🔧 Running the Project

1. **Build and start containers**

```bash
docker-compose up --build
```

2. **Access services**

* Microservice 1: [http://localhost:3000](http://localhost:3000)
* Microservice 2: [http://localhost:4000](http://localhost:4000)
* PostgreSQL: `localhost:5432` (user: `postgres`, password: `postgres`)

3. **Stop services**

```bash
docker-compose down
```

---

## 📂 Environment Variables

Each microservice uses its own `.env` file:

```dotenv
# Example .env
PORT=3000
DB_HOST=postgres
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=micdb
```

---

## 🎯 Goals

* Quick bootstrap for Node.js microservices projects
* Easily extendable to more services
* Fully containerized for local and cloud deployment

---

## 💡 Notes

* Ensure Docker and Docker Compose are installed.
* Use volumes to persist database and service data.
* Microservices communicate via the `micro-net` Docker network.

---