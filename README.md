### 1. Backend (ASP.NET 9 API)

Из папки `backend/DeliveryOrderApi` выполнить в терминале:

```bash
dotnet tool install --global dotnet-ef

dotnet restore

dotnet ef migrations add InitialCreate

dotnet run
```

### 2. Frontend (React)

Из папки `frontend` выполнить:

```bash
npm install
npm start
```