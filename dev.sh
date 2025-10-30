#!/bin/bash

# Fleet Management Frontend - Docker Development Helper Script

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Script directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

# Functions
print_help() {
    echo "Fleet Management Frontend - Docker Development Helper"
    echo ""
    echo "Usage: ./dev.sh [command]"
    echo ""
    echo "Commands:"
    echo "  start         Start frontend only (simple mode)"
    echo "  start-full    Start full stack (frontend + postgres + redis + nginx)"
    echo "  stop          Stop all containers"
    echo "  restart       Restart all containers"
    echo "  logs          Show container logs"
    echo "  shell         Open shell in frontend container"
    echo "  clean         Stop and remove all containers, volumes"
    echo "  build         Rebuild containers"
    echo "  help          Show this help message"
    echo ""
}

start_simple() {
    echo -e "${GREEN}Starting frontend (simple mode)...${NC}"
    docker-compose up --build
}

start_full() {
    echo -e "${GREEN}Starting full development stack...${NC}"
    docker-compose -f docker-compose.dev.yml up --build
}

stop_containers() {
    echo -e "${YELLOW}Stopping containers...${NC}"
    docker-compose down
    docker-compose -f docker-compose.dev.yml down
    echo -e "${GREEN}Containers stopped${NC}"
}

restart_containers() {
    echo -e "${YELLOW}Restarting containers...${NC}"
    stop_containers
    start_simple
}

show_logs() {
    docker-compose logs -f
}

shell_access() {
    echo -e "${GREEN}Opening shell in frontend container...${NC}"
    docker-compose exec frontend sh
}

clean_all() {
    echo -e "${RED}WARNING: This will remove all containers and volumes!${NC}"
    read -p "Are you sure? (y/N) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo -e "${YELLOW}Cleaning up...${NC}"
        docker-compose down -v
        docker-compose -f docker-compose.dev.yml down -v
        echo -e "${GREEN}Cleanup complete${NC}"
    else
        echo "Cancelled"
    fi
}

rebuild() {
    echo -e "${GREEN}Rebuilding containers...${NC}"
    docker-compose build --no-cache
}

# Main script
case "${1:-}" in
    start)
        start_simple
        ;;
    start-full)
        start_full
        ;;
    stop)
        stop_containers
        ;;
    restart)
        restart_containers
        ;;
    logs)
        show_logs
        ;;
    shell)
        shell_access
        ;;
    clean)
        clean_all
        ;;
    build)
        rebuild
        ;;
    help|--help|-h)
        print_help
        ;;
    *)
        echo -e "${RED}Unknown command: ${1:-}${NC}"
        echo ""
        print_help
        exit 1
        ;;
esac

