.PHONY: all install dev start build test test-coverage lint clean docker-build docker-run

# Default target
all: install build test

# Install project dependencies
install:
	npm install

# Start local development server
dev:
	npm run dev

# Start local server alias
start:
	npm start

# Build production bundle with Vite
build:
	npm run build

# Run unit test suite
test:
	npm test

# Run unit tests with code coverage
test-coverage:
	npm run test:coverage

# Lint and development type check
lint:
	npm run lint

# Clean build artifacts
clean:
	rm -rf dist coverage .vitest

# Build Docker container image
docker-build:
	docker build -t smartmall-platform:latest .

# Run Docker container
docker-run:
	docker run -p 8080:80 --rm --name smartmall-app smartmall-platform:latest
