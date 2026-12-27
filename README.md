# Calculator Backend

A RESTful Calculator API built with Node.js and Express.js. It supports addition, subtraction, multiplication, and division of multiple numbers through JSON requests.

## Features

- Four arithmetic operations
- Support for 2–123 numbers per request
- Input validation
- JSON responses
- Modular route structure
- Configurable server port

## Tech Stack

- Node.js
- Express.js
- JavaScript (ES Modules)
- npm

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm

### Installation

```bash
git clone https://github.com/adityanuwal5/calculatorBackend.git
cd calculatorBackend
npm install
```

### Run the Server

```bash
npm start
```

The API runs at `http://localhost:3000` by default.

To use a different port:

```bash
PORT=5000 npm start
```

## API Endpoints

| Method | Endpoint | Operation |
|--------|----------|-----------|
| POST | `/Add` | Addition |
| POST | `/Subtract` | Subtraction |
| POST | `/Multiply` | Multiplication |
| POST | `/Divide` | Division |

### Request Format

Send a JSON object with a `numbers` array.

```json
{
  "numbers": [20, 5, 2]
}
```

### Example Request

```bash
curl -X POST http://localhost:3000/Add \
  -H "Content-Type: application/json" \
  -d '{"numbers":[20,5,2]}'
```

### Example Response

```json
{
  "result": 27
}
```

### Operation Examples

Using `[20, 5, 2]` as input:

| Endpoint | Result |
|----------|--------|
| `/Add` | 27 |
| `/Subtract` | 13 |
| `/Multiply` | 200 |
| `/Divide` | 2 |

Subtraction and division are evaluated from left to right.

## Input Validation

- The `numbers` field must be an array.
- The array must contain 2–123 elements.
- Every value must be a finite number.
- Each input must be between -1024 and 1024, inclusive.

Invalid input returns HTTP `400 Bad Request`.

```json
{
  "error": "Invalid input. Enter an array of numbers with at least 2 and at most 123 elements."
}
```

## Project Structure

```text
calculatorBackend/
├── src/
│   └── routes/
│       ├── Add.js
│       ├── Subtract.js
│       ├── Multiplication.js
│       └── Division.js
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Testing with Postman

1. Start the server with `npm start`.
2. Create a POST request in Postman.
3. Enter `http://localhost:3000/Add`.
4. Select Body → raw → JSON.
5. Enter `{"numbers":[10,20,30]}`.
6. Send the request.

Expected response:

```json
{
  "result": 60
}
```

## License

ISC