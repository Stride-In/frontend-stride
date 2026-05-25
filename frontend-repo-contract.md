# Frontend Repository Contract

Frontend Stride harus berada di repository terpisah, misalnya `stride-frontend`.

## Backend Contract

Backend repo ini menyediakan API di:

```text
http://localhost:3000/api/v1
```

Production/staging nanti bisa memakai domain API sendiri, misalnya:

```text
https://api.stride.example.com/api/v1
```

## Frontend Environment

Gunakan salah satu nama environment variable sesuai framework frontend:

```text
VITE_API_BASE_URL=http://localhost:3000/api/v1
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api/v1
```

Backend harus mengizinkan origin frontend melalui:

```text
FRONTEND_URL=http://localhost:5173
```

## Auth

Frontend mengirim access token lewat header:

```text
Authorization: Bearer <accessToken>
```

Refresh token disimpan backend sebagai httpOnly cookie pada route `/api/v1/auth`.

## Response Shape

Sukses:

```json
{
  "success": true,
  "data": {}
}
```

Error:

```json
{
  "success": false,
  "message": "Readable error message"
}
```

## Rule of Thumb

Jangan import kode backend, Prisma client, schema database, atau secret dari repo frontend. Frontend hanya bicara dengan backend lewat HTTP API.
