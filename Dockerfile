FROM node:20-alpine

ARG NODE_ENV
ENV NODE_ENV=${NODE_ENV}

WORKDIR /app

# Install required packages
RUN apk add --no-cache git curl && \
corepack enable && \
corepack prepare pnpm@10.13.1 --activate

# Copy package.json and pnpm-related files first
COPY package.json pnpm-lock.yaml* pnpm-workspace.yaml ./

# Install dependencies (this layer will be cached if dependencies don't change)
RUN pnpm i --frozen-lockfile

# Copy the built application and env file
COPY dist ./dist
COPY .env ./
# Copy the rest of the application code
COPY . .

# Set environment variables from .env file
RUN if [ -f .env ]; then \
    export $(grep -v '^#' .env | xargs) && \
    echo "Environment variables loaded from .env"; \
    fi

CMD ["pnpm", "preview", "--host", "--port", "3000"]
