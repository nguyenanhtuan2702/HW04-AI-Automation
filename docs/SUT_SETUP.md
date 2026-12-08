# EShop SUT — Setup Notes

Official repository: https://github.com/ttbhanh/eshop-sut  
The assignment scopes the **web** frontend, not the mobile app.

## Repository components and default ports

The public repository documentation describes these local services:

| Component | Default URL | Folder |
|---|---|---|
| Backend API | `http://localhost:3000` | `backend/` |
| User web frontend | `http://localhost:5173` | `frontend-web/` |
| Admin web frontend | `http://localhost:5174` | `frontend-admin/` |
| Mobile app | Not required for HW04 | `frontend-mobile/` |

## Start the SUT on Windows PowerShell

First clone the source from the workspace root using `scripts/clone-sut.ps1`.

**Terminal 1 — backend**

```powershell
cd .\eshop-sut\backend
npm install
node .\database.js
node .\server.js
```

**Terminal 2 — user web frontend**

```powershell
cd .\eshop-sut\frontend-web
npm install
npm run dev
```

**Terminal 3 — admin web frontend**

```powershell
cd .\eshop-sut\frontend-admin
npm install
npm run dev
```

Keep all three terminals running while tests execute. Confirm the actual URLs printed by Vite.

## Credentials and data reset (verified in source on 2026-12-08)

`backend/database.js` seeds `admin@eshop.com` / `Admin123!` (admin) and `test@eshop.com` / `Test1234!` (user). The setup guide's `admin123` is outdated. Put them only in the local, ignored `.env`.

`database.js` **drops and re-seeds all tables every time `node server.js` starts** (the server `require`s it). Restart the backend before each full test run to get clean data; running `node database.js` separately is not needed.

## Testing target

- Pool A and Pool B usually target the user frontend unless the selected feature is served elsewhere.
- Pool C targets the admin frontend by default in the provided runner.
- Override URLs in `.env` if your local Vite ports differ.

## Source pages

See the upstream `setup_guide.md`, `README.md` and `api_specification.md` in the linked SUT repository. Re-check these files after cloning because the repository may change.
