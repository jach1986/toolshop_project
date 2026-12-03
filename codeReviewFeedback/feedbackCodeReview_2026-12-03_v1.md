# Code review - 2026-12-03 (v1)

Modo: revisión de cambios. `git diff main...HEAD` está vacío (la rama no tiene commits propios), así que se revisaron los archivos modificados y sin seguimiento. No se ejecutaron tests; solo `npx playwright test --list` y el panel de problemas de VS Code.

## 1. Resumen y veredicto

El diseño va por buen camino: fixtures, creación de usuarios por API, datos en JSON y Page Objects. Sin embargo, `tests/loginApi&Ui.spec.ts` no carga y por eso Playwright lista **0 tests en todo el proyecto**. Además, hay una contraseña escrita en el código.

**Veredicto: Rejected**

Los 3 cambios más urgentes:
1. Corregir `loginApi&Ui.spec.ts` (import) y `data/users.json` (`firsName`).
2. Sacar la contraseña de `pages/RegisterPage.ts` y usar una nueva.
3. Pasar las variables de entorno al workflow de CI.

## 2. Lo que está bien

- El fixture `newUser` crea un usuario propio por test, con contraseña aleatoria que no se guarda en ningún archivo.
- Las specs de UI ya no tienen locators: usan Page Objects (BP-01) y no hay `expect` dentro de `pages/` (BP-02).
- No hay esperas fijas ni `test.only` (BP-11, BP-14).
- `api.spec.ts` valida estado y cuerpo (BP-16), y `testIgnore` separa bien el proyecto `api`.
- `.env` está en `.gitignore`, existe `.env.example` sin valores y `slowMo` se desactiva en CI (BP-20).

## 3. Tabla resumen

| Archivo | Línea | Regla | Severidad | Problema |
| ------- | ----- | ----- | --------- | -------- |
| tests/loginApi&Ui.spec.ts | 1, 16 | - | Blocker | Importa `test` de `@playwright/test`; `changeLang` mal invocado |
| data/users.json | 3, 7, 11 | - | Blocker | `firsName` en lugar de `firstName` |
| pages/RegisterPage.ts | 11 | BP-10 | Blocker | Contraseña escrita en el código |
| .github/workflows/playwright.yml | 26-27 | BP-21 | Major | No recibe variables de entorno |
| tests/registerLogin.spec.ts | 8, 11-28 | BP-09 | Major | `describe.serial` con estado compartido y contraseñas de dos orígenes |
| specs, fixtures, config | varias | BP-10 | Major | URLs escritas en el código |
| fixtures/testFixtures.ts | 29-39 | - | Major | `apiToken` solo funciona en el proyecto `api` |
| tests/api/api.spec.ts | 9 | - | Major | Reutiliza la contraseña del login API para el usuario nuevo |
| playwright.config.ts | 29-35 | BP-19 | Major | Falta `screenshot: 'only-on-failure'` |
| .env.example | - | BP-22 | Minor | Faltan `TOOLSHOP_API_USER` y `TOOLSHOP_API_PASS` |
| pages/RegisterPage.ts | 5-10, 19, 34 | - | Minor | Datos personales fijos y locator duplicado |
| pages/, tests/ | - | BP-03, BP-05 | Minor | Nombres de archivos y de tests |
| tests/api/api.spec.ts, tests/example.spec.ts | 12 | BP-18 | Minor | `console.log` y spec de ejemplo |
| package.json | 19-23 | BP-23 | Minor | Falta `typescript` |
| .gitignore | - | - | Minor | `.playwright-mcp/` no está ignorada |
| tests/ | - | BP-07 | Suggestion | `new Login(page)` repetido en 3 specs |
| tests/ | - | - | Suggestion | Login solo con camino feliz y repetido en 3 specs |
| varios | - | - | Minor | Errores de escritura |

## 4. Detalle por archivo

### tests/loginApi&Ui.spec.ts
- **Dónde:** líneas 1 y 16. **Regla:** -
- **Problema:** `newUser`, `changeLang` y `userName` no existen en el `test` de `@playwright/test`. Además, `changeLang` es un objeto, no una función. Las líneas 5-7 declaran constantes que casi no se usan (`loginUsername`, `loginPassword`).
- **Por qué importa:** el error de carga impide listar y ejecutar **todos** los tests.
- **Sugerencia** (renombrar a `login-api-ui.spec.ts`, porque `&` es un carácter especial en la terminal):

```ts
import { test, expect } from '../fixtures/testFixtures';
import { Login } from '../pages/Login';
import users from '../data/users.json';

users.forEach((user, index) => {
    test.describe(`User ${index + 1}: ${user.firstName} ${user.lastName}`, () => {
        test.use({ userName: user });

        test('User created by API can log in through the UI', async ({ page, newUser, changeLang }) => {
            const loginPage = new Login(page);
            await loginPage.getLoginPage(process.env.URL_LOGIN!);
            await changeLang.changeLanguage('EN');
            await loginPage.login(newUser.email, newUser.password);
            await expect(page).toHaveURL(/\/account$/);
        });
    });
});
```

### data/users.json
- **Dónde:** líneas 3, 7 y 11.
- **Problema:** la clave es `firsName`; el fixture lee `userName.firstName`.
- **Por qué importa:** `first_name` no se enviaría y el registro fallaría. El título del test se vería bien porque usa la misma clave mal escrita, lo que oculta el error.
- **Sugerencia:**

```json
{ "firstName": "Vito", "lastName": "Corleone" }
```

### pages/RegisterPage.ts
- **Dónde:** línea 11. **Regla:** BP-10.
- **Problema:** contraseña en texto plano.
- **Por qué importa:** si se sube al repositorio queda en el historial. El archivo aún no tiene commit: es el momento de corregirlo. Si esa contraseña se usa en otra cuenta, hay que cambiarla.
- **Sugerencia:** definir `TEST_USER_PASSWORD` en `.env` con un valor nuevo.

```ts
const formPassword = process.env.TEST_USER_PASSWORD!;
```

- **Dónde:** líneas 5-10 (Minor): nombre, fecha de nacimiento y teléfono fijos. Usar datos ficticios en `data/`.
- **Dónde:** líneas 18-19 y 33-34 (Minor): `country` y `countrySelect` son el mismo locator. Dejar solo uno y quitar el comentario sobrante.

### .github/workflows/playwright.yml
- **Regla:** BP-21.
- **Problema:** el paso de tests no define `URL_LOGIN`, `URL_REGISTER` ni las credenciales, y en CI no existe `.env`.
- **Por qué importa:** los tests que dependen de esas variables fallarán en el Pull Request hacia `main`.
- **Sugerencia** (y crear los secretos en GitHub):

```yaml
    - name: Run Playwright tests
      run: npx playwright test
      env:
        URL_LOGIN: ${{ secrets.URL_LOGIN }}
        URL_REGISTER: ${{ secrets.URL_REGISTER }}
        TOOLSHOOP_USERNAME: ${{ secrets.TOOLSHOOP_USERNAME }}
        TOOLSHOOP_PASSWORD: ${{ secrets.TOOLSHOOP_PASSWORD }}
        TOOLSHOP_API_USER: ${{ secrets.TOOLSHOP_API_USER }}
        TOOLSHOP_API_PASS: ${{ secrets.TOOLSHOP_API_PASS }}
        TEST_USER_PASSWORD: ${{ secrets.TEST_USER_PASSWORD }}
```

### tests/registerLogin.spec.ts
- **Regla:** BP-09.
- **Problema:** el login depende del registro mediante `registeredEmail`. Además registra con la contraseña de `RegisterPage.ts` e inicia sesión con `TOOLSHOOP_PASSWORD`; solo funciona si ambas coinciden.
- **Por qué importa:** el segundo test no puede ejecutarse solo.
- **Sugerencia:** el login de un usuario recién creado ya lo cubre `loginApi&Ui.spec.ts` sin dependencias. Si se quiere probar el registro por UI seguido de login, hacerlo en un solo test con `test.step` y una sola variable de contraseña.

### fixtures/testFixtures.ts
- **Dónde:** líneas 29-39.
- **Problema:** `apiToken` usa la ruta relativa `/users/login`, que depende del `baseURL` del proyecto `api`; `newUser` usa `apiURL`. Hoy ningún spec usa `apiToken`.
- **Por qué importa:** fallaría si un test de UI lo pidiera, y hay dos formas de definir la misma dirección.
- **Sugerencia:**

```ts
const response = await request.post(`${apiURL}/users/login`, { /* igual */ });
expect(response.status()).toBe(200);
```
(agregando `apiURL` a los parámetros del fixture).

### URLs escritas en el código (agrupado)
- **Regla:** BP-10. **Dónde:** `tests/login.spec.ts:13`, `tests/registerLogin.spec.ts:29`, `tests/loginApi&Ui.spec.ts:19`, `fixtures/testFixtures.ts:42`, `playwright.config.ts:43`.
- **Por qué importa:** cambiar de ambiente obliga a editar varios archivos.
- **Sugerencia:** `await expect(page).toHaveURL(/\/account$/);` y una variable `API_URL` para la API.

### tests/api/api.spec.ts
- **Dónde:** línea 9. Usa `TOOLSHOP_API_PASS`, que corresponde al usuario de login de la API. Usar `TEST_USER_PASSWORD`, para no mezclar propósitos.
- **Dónde:** línea 12 (BP-18). Quitar el `console.log` e incluir el cuerpo como mensaje del `expect`:

```ts
expect(response.status(), await response.text()).toBe(201);
```
- Líneas 6-7 y 15-16: nombres repetidos; pueden salir de la opción `userName`.

### playwright.config.ts
- **Regla:** BP-19. Agregar en `use`: `screenshot: 'only-on-failure',` para tener evidencia de los fallos de UI.
- Suggestion: `retries: 1` en local puede ocultar tests inestables; revisar los marcados como *flaky*.

### Nombres (BP-03, BP-05)
- `pages/Login.ts` → `LoginPage.ts` (clase `LoginPage`), como pide `CLAUDE.md`. `ChangeLang` es un componente, no una página: puede conservar un nombre propio, por ejemplo `LanguageSelector`.
- Specs en kebab-case: `register-login.spec.ts`.
- Quitar la numeración de los títulos, o usar los IDs de `testCases_LoginPage` v1.4. Hoy `TC-001` se repite en dos archivos.

### Otros
- **BP-18:** borrar `tests/example.spec.ts` si no se usa.
- **BP-23:** `npm install -D typescript`.
- **.gitignore:** agregar `.playwright-mcp/`; contiene capturas y logs de exploración que no deben subirse.
- **BP-07:** crear un fixture `loginPage`, igual que `changeLang`.
- **Cobertura:** hay 3 specs que verifican un login exitoso y ninguno negativo. Los casos v1.4 ya incluyen escenarios negativos para automatizar.
- **`tests/login.spec.ts`:** no cambia el idioma; sus locators en inglés dependen del idioma por defecto (no verificado en esta revisión).
- **Escritura:** `genertes`, `chnages`, `throught` (`testFixtures.ts:9-14`); `TOOLSHOOP` → `TOOLSHOP` (cambiarlo a la vez en `.env`, `.env.example`, specs y CI).

## Cambios de estructura detectados

`CLAUDE.md` está desactualizado: `pages/`, `data/` y `.env.example` siguen como *planned*, y no figuran `tests/api/` ni `codeReviewFeedback/` como existentes.
