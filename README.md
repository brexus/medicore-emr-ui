# MediCore EMR UI

Frontend SPA aplikacji EMR oparta o Angular 17.

## Szybki start

```bash
npm install
npm start
```

Aplikacja uruchamia sie domyslnie na `http://localhost:4201`.

## Konfiguracja Keycloak i API

Konfiguracja jest w:

- `src/environments/environment.ts`
- `src/environments/environment.development.ts`

Wymagane pola:

```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5000',
  keycloak: {
	url: 'http://localhost:8080',
	realm: 'medicore',
  clientId: 'medicore-gateway-ui'
  }
};
```

Uwagi konfiguracyjne Keycloak:

- klient `medicore-gateway-ui` powinien byc typu public
- valid redirect URIs: `http://localhost:4201/*`
- web origins: `http://localhost:4201`

### Troubleshooting: `login-status-iframe ... 403`

Jezeli w konsoli widzisz `.../login-status-iframe.html/init ... 403`, to Keycloak odrzuca origin klienta.

- sprawdz `Web Origins` i `Valid Redirect URIs` dla klienta `medicore-gateway-ui`
- aplikacja dziala w trybie `login-required` i zawsze wymaga sesji Keycloak przy wejsciu na `4201`

## Co zostalo dodane w integracji auth

- `AuthService` (`keycloak-js`) z `login-required` przy starcie aplikacji, `pkceMethod: 'S256'`, `login`, `logout`, `isLoggedIn`, `token`, `hasRole`, `updateToken`
- start auth przez `APP_INITIALIZER`
- interceptor HTTP dodajacy `Authorization: Bearer <token>` tylko dla requestow do `environment.apiUrl`
- guard tras z wymuszeniem logowania i kontrola roli (`data.roles`)
- strona `403` przy braku wymaganych uprawnien
- staly przycisk `Wyloguj` w navbarze

## Jak przetestowac (checklista manualna)

- [ ] Wejdz na `http://localhost:4201` bez aktywnej sesji Keycloak -> automatyczny redirect do logowania Keycloak
- [ ] Po zalogowaniu wracasz na `http://localhost:4201` i aplikacja sie laduje
- [ ] Otworz DevTools i sprawdz requesty do API -> maja naglowek `Authorization: Bearer ...`
- [ ] Otworz trase wymagajaca roli `admin` (np. `/order`) kontem bez roli -> przejscie na `/403`
- [ ] Kliknij `Wyloguj` -> sesja Keycloak zakonczona i powrot na strone startowa
- [ ] Odswiez strone `4201` podczas aktywnej sesji -> uzytkownik pozostaje zalogowany

## Wymagania API (dla backendu)

- API przyjmuje Bearer JWT z klienta `4201`
- walidacja JWT: podpis (JWKS), `issuer`, `audience`, `exp`
- autoryzacja oparta o role/claimy
- endpoint `GET /me` zwraca `sub`, `username`, `role`
- CORS dopuszcza origin `http://localhost:4201` i naglowek `Authorization`
