# Exoplanet Explorer

A full-stack web application for exploring and comparing exoplanet data, built with the [STRUDEL Kit](https://github.com/strudel-science/strudel-kit).

## Features

- **Explore**: Browse 4,574+ exoplanets with rich data including mass, temperature, orbital parameters
- **Filter**: Filter by discovery method, year, stellar type, and data availability
- **View Details**: Click on any planet to see comprehensive information in a modal
- **Compare**: Select up to 4 planets to compare side-by-side

## Technology Stack

### Backend
- **Python 3.11** with **FastAPI** for REST APIs
- **SQLAlchemy** for database ORM
- **PostgreSQL** for data storage
- **Alembic** for database migrations

### Frontend
- **React 18** with **TypeScript**
- **Vite** for build tooling
- **Material UI 5** for components
- **TanStack Router** for type-safe routing

## Quick Start

### Prerequisites

- [Docker](https://www.docker.com/) and Docker Compose
- OR: Node.js 20+ and Python 3.11+

### Option 1: Docker Compose (Recommended)

```bash
# 1. Clone and navigate to the project
cd exoplanet-explorer

# 2. Copy environment template
cp .env.example .env

# 3. Start all services
docker compose up -d

# 4. Access the application
# Frontend: http://localhost:5174
# Backend API docs: http://localhost:8000/docs
```

### Option 2: Local Development

#### Backend

```bash
cd backend

# Install dependencies
pip install uv
uv sync

# Run migrations (creates tables)
uv run alembic upgrade head

# Load data (if needed)
uv run python -c "from app.load_csv import load_exoplanets; load_exoplanets('exoplanets.csv')"

# Start development server
uv run fastapi run --reload app/main.py
```

#### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

## Project Structure

```
exoplanet-explorer/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py           # FastAPI application entry
│   │   ├── api.py            # API endpoints
│   │   ├── crud.py           # Database operations
│   │   ├── models.py         # SQLAlchemy models
│   │   ├── database.py        # Database connection
│   │   ├── load_csv.py       # CSV data loader
│   │   └── migrations/        # Alembic migrations
│   ├── Dockerfile
│   ├── pyproject.toml
│   └── alembic.ini
├── frontend/
│   ├── src/
│   │   ├── api/              # API client
│   │   ├── components/       # UI components
│   │   ├── hooks/            # Custom React hooks
│   │   ├── pages/           # Page components
│   │   ├── types/            # TypeScript types
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── public/
│   │   └── exoplanets.csv
│   ├── Dockerfile
│   ├── package.json
│   └── vite.config.ts
├── docker-compose.yml
└── README.md
```

## API Endpoints

### Planets

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/planets` | List planets with filtering and pagination |
| GET | `/api/v1/planets/{id}` | Get single planet details |
| GET | `/api/v1/planets/by-ids` | Get multiple planets for comparison |

### Filtering

| Parameter | Type | Description |
|-----------|------|-------------|
| `search` | string | Search in name, host, or facility |
| `discovery_method` | string | Filter by discovery method |
| `year_min` | integer | Minimum discovery year |
| `year_max` | integer | Maximum discovery year |
| `stellar_type` | string | Filter by stellar type prefix |
| `has_mass` | boolean | Only planets with mass data |
| `has_temp` | boolean | Only planets with temperature data |
| `skip` | integer | Pagination offset |
| `limit` | integer | Pagination limit (max 500) |

### Metadata

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/discovery-methods` | List all discovery methods |
| GET | `/api/v1/stellar-types` | List all stellar types |
| GET | `/api/v1/years` | Get year range |
| GET | `/api/v1/stats` | Get dataset statistics |

## Data Source

Data is loaded from the NASA Exoplanet Archive CSV with 23 columns:
- Planet identification and host star
- Stellar properties (temperature, radius, mass, spectral type)
- Orbital properties (period, semi-major axis, eccentricity)
- Discovery information (method, year, facility)
- Physical measurements (mass, temperature, insolation flux)

## Development

### Adding New Filters

1. Add the filter to `backend/app/crud.py` in `get_planets()`
2. Add the API parameter to `backend/app/api.py`
3. Update the frontend `FilterState` type in `frontend/src/types/exoplanet.ts`
4. Update the `FilterPanel` component in `frontend/src/components/FilterPanel.tsx`

### Database Migrations

After modifying models:

```bash
# Generate migration
cd backend
uv run alembic revision --autogenerate -m "Description"

# Apply migration
uv run alembic upgrade head
```

## Attribution

Built with [STRUDEL Kit](https://github.com/strudel-science/strudel-kit) - a set of modern full-stack templates for scientific applications.

## License

MIT License
