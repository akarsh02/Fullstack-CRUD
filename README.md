# Fullstack-CRUD

A full-stack product manager with a FastAPI backend and a React frontend. You can view, look up, update and delete products in the browser. Creating products is available through the API only.

## What we built

### Backend (FastAPI)

- A `Product` model, validated with Pydantic: `id`, `name`, `description`, `price` and `quantity`.
- Endpoints to create, read, update and delete products.
- Error responses for updates and deletes: `404` if the product doesn't exist, and `400` if the ID in the URL doesn't match the one in the request body.
- CORS settings that let the React app on port 3000 call the API.

### Frontend (React)

- **All products:** shows every product as a card with its price and stock.
- **Find a product by ID:** looks up one product, with a message if it isn't found.
- **Update a product:** loads a product into a form and saves the changes.
- **Delete a product:** removes a product by ID.
- TanStack Query fetches the data and refreshes it after an update or delete.
- Tailwind CSS handles the styling.
- Tests cover listing, lookup, the not-found message, update and delete, using a mocked API.

## API endpoints

| Method | Path | What it does |
| --- | --- | --- |
| GET | `/` | Returns a greeting |
| GET | `/products` | Lists all products |
| GET | `/products/{product_id}` | Gets one product, or `null` if it doesn't exist |
| POST | `/product` | Creates a product |
| PUT | `/product?id={id}` | Updates a product |
| DELETE | `/product?id={id}` | Deletes a product |

## Project structure

```text
backend/
  main.py           API routes, CORS settings and sample data
  models.py         Product model
frontend/src/
  App.js            Main page
  App.test.js       Tests
  components/       Product list, card, lookup, update and delete
  services/api.js   Calls to the backend
```

## Running it locally

You need Python 3 and Node.js.

**1. Start the backend**

```bash
cd backend
python3 -m venv myenv
source myenv/bin/activate
pip install fastapi uvicorn
uvicorn main:app --reload
```

The API runs at http://localhost:8000, with interactive docs at http://localhost:8000/docs.

**2. Start the frontend** in a second terminal

```bash
cd frontend
npm install
npm start
```

The app opens at http://localhost:3000.

**Run the tests**

```bash
cd frontend
npm test
```

## Current limitations

- Products are stored in memory, so changes are lost when the backend restarts.
- There is no form for adding products yet. Use the interactive API docs to create one.
- The API doesn't check for duplicate IDs when creating a product.
