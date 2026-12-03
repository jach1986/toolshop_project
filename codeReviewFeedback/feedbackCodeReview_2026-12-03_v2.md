# Code review - 2026-12-03 (v2)

Modo: revisión completa. Estado revisado: commit `3ce5128` más los cambios sin commit en `playwright.yml`, `testFixtures.ts` y `api.spec.ts`. No se ejecutaron tests en esta revisión; se usaron `npx playwright test --list` (26 tests en 5 archivos) y el panel de problemas de VS Code.

## 1. Resumen y veredicto

Hay un avance claro desde la v1: la suite carga, ya no hay contraseñas literales y el workflow recibe variables. Queda un error de escritura en el CI que deja sin contraseña al registro y login por UI. Lo demás son temas de estabilidad y mantenimiento.

**Veredicto: Rejected** (un Blocker, de solución muy corta)

Los 3 cambios más urgentes:
1. Corregir `TOOLSHOP_PASSWROD` en el workflow.
2. Eliminar la dependencia entre los tests de `registerLogin.spec.ts`.
3. Validar el cuerpo de la respuesta en `TestAPI-002` y quitar los `console.log`.

### Corregido desde la v1
- `loginApi&Ui.spec.ts` carga y `users.json` usa `firstName`.
- La contraseña salió de `RegisterPage.ts`.
- Nombres `TOOLSHOOP` corregidos en el código.
- El workflow pasa variables y ejecuta solo `api` y `chromium`.
- `.playwright-mcp/` está ignorada y ya no tiene seguimiento (sigue en el historial del commit `9678cba`).

## 2. Lo que está bien
- El fixture `newUser` da a cada test un usuario propio con contraseña aleatoria.
- `TestAPI-002` es un buen caso negativo: email repetido y `409`.
- `users.json` genera un test por usuario, con títulos únicos.
- No hay `expect` en `pages/`, ni esperas fijas, ni `test.only`.

## 3. Tabla resumen

| Archivo | Línea | Regla | Severidad | Problema |
| ------- | ----- | ----- | --------- | -------- |
| .github/workflows/playwright.yml | 25 | BP-21 | Blocker | `TOOLSHOP_PASSWROD` mal escrito |
| tests/registerLogin.spec.ts | 11-31 | BP-09 | Major | `describe.serial` con estado compartido |
| tests/api/api.spec.ts | 31 | BP-16 | Major | `TestAPI-002` no valida el cuerpo |
| specs, fixtures, config | varias | BP-10 | Major | URLs escritas en el código |
| fixtures/testFixtures.ts | 29-39 | - | Major | `apiToken` depende del `baseURL` de `api` y no se usa |
| playwright.config.ts | 29-35 | BP-19 | Major | Falta `screenshot: 'only-on-failure'` |
| tests/login.spec.ts | 6-12 | - | Minor | Duplica `loginApi&Ui.spec.ts` |
| tests/api/api.spec.ts | 9 | - | Minor | Contraseña de login API usada para registrar |
| .env.example | - | BP-22 | Minor | Faltan `TOOLSHOP_API_USER` y `TOOLSHOP_API_PASS` |
| tests/api/api.spec.ts, tests/example.spec.ts | 12, 30 | BP-18 | Minor | `console.log` y spec de ejemplo |
| pages/RegisterPage.ts | 5-10, 18-19 | - | Minor | Datos personales fijos y locator duplicado |
| pages/, tests/ | - | BP-03, BP-05 | Minor | Nombres de archivos y tests |
| package.json | 19-23 | BP-23 | Minor | Falta `typescript` |
| tests/loginApi&Ui.spec.ts | 6-7 | - | Minor | Código comentado |
| varios | - | - | Minor | Errores de escritura |
| tests/ | - | BP-07 | Suggestion | `new Login(page)` en 3 specs |
| tests/ | - | - | Suggestion | Sin casos negativos de login por UI |

## 4. Detalle por archivo

### .github/workflows/playwright.yml
- **Dónde:** línea 25. **Regla:** BP-21.
- **Problema:** la variable se llama `TOOLSHOP_PASSWROD`.
- **Por qué importa:** el código lee `TOOLSHOP_PASSWORD`; en CI será `undefined` y fallarán los dos tests de `registerLogin.spec.ts`.
- **Sugerencia:**

```yaml
          TOOLSHOP_PASSWORD: ${{ secrets.TOOLSHOP_PASSWORD }}
```
VS Code avisa "Context access might be invalid" para los dos secretos. No puedo comprobar si existen: verificarlos en *Settings → Secrets and variables → Actions*. Si falta `TOOLSHOP_API_PASS`, fallará `TestAPI-001`.

### tests/registerLogin.spec.ts
- **Regla:** BP-09.
- **Problema:** `TC-002` usa el email que guarda `TC-001`.
- **Por qué importa:** no se puede ejecutar solo y la configuración usa `fullyParallel`.
- **Sugerencia:** un solo test con dos pasos.

```ts
test('New user can register and then log in', async ({ page, uniqueEmail, changeLang }) => {
    const registerPage = new RegisterPage(page);
    const loginPage = new Login(page);

    await test.step('Register', async () => {
        await registerPage.getRegisterPage();
        await changeLang.changeLanguage('EN');
        await registerPage.newUserRegister(uniqueEmail, 'Australia');
        await expect(page).toHaveURL(/\/auth\/login$/);
    });

    await test.step('Log in', async () => {
        await loginPage.login(uniqueEmail, process.env.TOOLSHOP_PASSWORD!);
        await expect(page).toHaveURL(/\/account$/);
    });
});
```
(No ejecutado. Supone que tras el registro el formulario de login queda disponible en el mismo idioma.)

### tests/api/api.spec.ts
- **Línea 31 (BP-16):** un `409` puede tener otra causa. Validar el mensaje:

```ts
expect(response.status()).toBe(409);
expect(await response.json()).toMatchObject({
    email: ['A customer with this email address already exists.'],
});
```
- **Líneas 12 y 30 (BP-18):** quitar los `console.log`; para diagnosticar, `expect(response.status(), await response.text()).toBe(201);`
- **Línea 9:** `TOOLSHOP_API_PASS` es la contraseña del login por API. Usar `TOOLSHOP_PASSWORD` o generar una como en `newUser`.
- **Líneas 6-7, 15-16 y 24-25:** nombres repetidos; usar la opción `userName`.
- Títulos: "a existing" → "an existing"; describir el resultado: "Registration with an existing email is rejected".

### fixtures/testFixtures.ts
- **Líneas 29-39:** `apiToken` usa `/users/login` relativo y `newUser` usa `apiURL`. Hoy nadie usa `apiToken`.
- **Por qué importa:** fallaría en un test de UI.
- **Sugerencia:** eliminarlo, o:

```ts
apiToken: async ({ request, apiURL }, use) => {
    const response = await request.post(`${apiURL}/users/login`, { /* igual */ });
    expect(response.status()).toBe(200);
```
- **Escritura:** `genertes` (9), `chnages` (10), `throught` (14).

### URLs escritas en el código
- **Regla:** BP-10. **Dónde:** `login.spec.ts:11`, `loginApi&Ui.spec.ts:17`, `registerLogin.spec.ts:29`, `testFixtures.ts:42`, `playwright.config.ts:43`.
- **Sugerencia:** `await expect(page).toHaveURL(/\/account$/);` y una variable `API_URL`.

### tests/login.spec.ts
- **Problema:** hace lo mismo que `loginApi&Ui.spec.ts` con el primer usuario (Vito Corleone).
- **Sugerencia:** eliminarlo, o convertirlo en el caso negativo (contraseña incorrecta, mensaje "Invalid email or password") usando un usuario de `newUser`.

### playwright.config.ts
- **BP-19:** agregar `screenshot: 'only-on-failure',`.
- Suggestion: `retries: 1` en local puede ocultar tests inestables.
- Las trazas y el reporte subido a GitHub pueden contener lo escrito en formularios: usar contraseñas exclusivas de prueba.

### Otros
- **.env.example:** agregar `TOOLSHOP_API_USER=` y `TOOLSHOP_API_PASS=`.
- **pages/RegisterPage.ts:** usar datos ficticios en lugar de personales; `country` y `countrySelect` son el mismo locator.
- **BP-03/05:** `Login.ts` → `LoginPage.ts`; specs en kebab-case (`&` complica la terminal); la numeración `TC-001` se repite en varios archivos.
- **BP-18:** eliminar `tests/example.spec.ts` (prueba `playwright.dev`).
- **BP-23:** `npm install -D typescript`.
- **BP-07:** crear un fixture `loginPage`.

## Cambios de estructura detectados
`CLAUDE.md` sigue desactualizado: `pages/`, `data/` y `.env.example` figuran como *planned*, y faltan `tests/api/` y `codeReviewFeedback/` como existentes.
