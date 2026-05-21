# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Purpose

This is a Docker learning and practice workspace. Projects are built incrementally as learning exercises. Each sub-project may have its own `Dockerfile`, `docker-compose.yml`, and application code.

## Common Docker Commands

```bash
# Build an image from a Dockerfile in the current directory
docker build -t <image-name> .

# Run a container
docker run -p <host-port>:<container-port> <image-name>

# Run with docker compose
docker compose up --build

# Stop compose services
docker compose down

# List running containers
docker ps

# View logs
docker logs <container-id>

# Shell into a running container
docker exec -it <container-id> sh
```

## Context

- User is learning Docker from scratch — explanations and teaching moments are valuable.
- No fixed stack: language and framework choices vary per exercise.
- Prefer simple, readable Dockerfiles over optimized ones until concepts are established.
