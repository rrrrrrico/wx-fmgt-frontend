# Docker Development Guide

This guide explains how to run the Fleet Management Frontend using Docker for development.

## Prerequisites

- Docker Desktop (or Docker Engine + Docker Compose)
- 4GB+ RAM available for Docker
- Ports 3000, 5432, 6379, and 80 available

## Quick Start

### Option 1: Frontend Only (Recommended for Development)

Run just the Next.js frontend with hot-reload:

```bash
npm run docker:dev
# or
docker-compose up --build
```

The application will be available at `http://localhost:3000`

### Option 2: Full Development Stack

Run the complete stack including frontend, backend placeholder, PostgreSQL, Redis, and Nginx:

```bash
npm run docker:dev:full
# or
docker-compose -f docker-compose.dev.yml up --build
```

**Services:**
- Frontend: `http://localhost:3000`
- Backend API (placeholder): `http://localhost:5002`
- PostgreSQL: `localhost:5432`
- Redis: `localhost:6379`
- Nginx: `http://localhost:80`

## Using the Helper Script

The `dev.sh` script provides convenient commands:

```bash
# Make it executable (first time only)
chmod +x dev.sh

# Start frontend only
./dev.sh start

# Start full stack
./dev.sh start-full

# Stop all containers
./dev.sh stop

# View logs
./dev.sh logs

# Open shell in frontend container
./dev.sh shell

# Rebuild containers
./dev.sh build

# Clean up everything (removes volumes)
./dev.sh clean

# Show help
./dev.sh help
```

## Development Workflow

### Hot Reload

The frontend container mounts your local code directory, so changes are automatically reflected:

1. Edit files locally
2. Next.js will detect changes and reload
3. Refresh your browser to see updates

### Installing New Dependencies

```bash
# Method 1: Inside container
./dev.sh shell
npm install <package-name>

# Method 2: Locally (then rebuild)
npm install <package-name>
docker-compose restart frontend
```

### Viewing Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f frontend
```

### Database Access

```bash
# Connect to PostgreSQL
docker-compose exec postgres psql -U fleet -d fleetdb

# Or use any PostgreSQL client with:
# Host: localhost
# Port: 5432
# User: fleet
# Password: fleet123
# Database: fleetdb
```

### Redis CLI

```bash
docker-compose exec redis redis-cli
```

## Environment Variables

Set environment variables in `.env.local` (gitignored):

```env
NODE_ENV=development
NEXT_PUBLIC_API_HOST=http://localhost:5002/v1
NEXT_PUBLIC_SYSTEM_MODE=development
```

For Docker, these are set in `docker-compose.yml` under the `environment` section.

## Troubleshooting

### Port Already in Use

If port 3000 is taken:

```bash
# Change port in docker-compose.yml
ports:
  - "3001:3000"  # Maps container 3000 to host 3001
```

### Containers Won't Start

```bash
# Check Docker status
docker ps -a

# View logs for errors
docker-compose logs

# Clean and rebuild
./dev.sh clean
./dev.sh start
```

### Slow Performance on macOS/Windows

Docker Desktop can be slow with file watching. Try:

1. Allocate more resources in Docker Desktop settings
2. Use Docker volumes instead of bind mounts (edit docker-compose.yml)
3. Run natively without Docker for development

### Database Connection Issues

```bash
# Ensure PostgreSQL is running
docker-compose ps postgres

# Check database logs
docker-compose logs postgres

# Restart database
docker-compose restart postgres
```

## Production Build

To build for production:

```bash
# Build production image
docker build -t fleet-frontend:latest .

# Run production container
docker run -p 3000:3000 fleet-frontend:latest
```

## Stopping Everything

```bash
# Stop containers (keeps data)
docker-compose down

# Stop and remove volumes (clean slate)
docker-compose down -v
```

## Advanced Configuration

### Custom Nginx Configuration

Create `nginx.conf` in the project root for custom reverse proxy settings.

### Multi-Stage Builds

The production `Dockerfile` uses multi-stage builds for optimal image size:

1. **deps**: Install dependencies
2. **builder**: Build application
3. **runner**: Run production server

### Docker Networks

Services communicate over the `fleet-network` bridge network. Add custom services:

```yaml
services:
  my-service:
    image: my-image
    networks:
      - fleet-network
```

## Best Practices

1. **Use .dockerignore**: Keeps images small and builds fast
2. **Volume Mounts**: Local code changes reflect immediately
3. **Named Volumes**: Persist database data between restarts
4. **Health Checks**: Add health checks for production deployments
5. **Security**: Change default passwords in production

## Need Help?

- Check Docker logs: `docker-compose logs`
- Inspect containers: `docker-compose ps`
- Shell into container: `./dev.sh shell`
- View this guide: `cat DOCKER_DEV.md`

