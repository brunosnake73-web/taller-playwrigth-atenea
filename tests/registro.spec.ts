import { test, expect } from '@playwright/test';

test('TC001- Verificacion de elementos de pagina', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await expect(page.locator('input[name="firstName"]')).toBeVisible(); 
  await expect(page.locator('input[name="lastName"]')).toBeVisible();     
  await expect(page.locator('input[name="email"]')).toBeVisible();     
  await expect(page.locator('input[name="password"]')).toBeVisible();     
  await expect(page.getByTestId('boton-registrarse')).toBeVisible();     
  // Expect a title "to contain" a substring.
  //await expect(page).toHaveTitle(/Playwright/);
});

test('TC002- verificar boton registrase este deshabilitado por defecto', async ({ page }) => {
  await page.goto('http://localhost:3000/');   
  await expect(page.getByTestId('boton-registrarse')).toBeDisabled();    
  // Expect a title "to contain" a substring.
  //await expect(page).toHaveTitle(/Playwright/);
});


test('TC003- verificar boton registrase este habilitado al llenar formulario', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await page.locator('input[name="firstName"]').fill('Bruno');
  await page.locator('input[name="lastName"]').fill('Mesoraca');
  await page.locator('input[name="email"]').fill('bruno@email.com');
  await page.locator('input[name="password"]').fill('12345678');
  await expect(page.getByTestId('boton-registrarse')).toBeEnabled();
});

test('TC004- verificar rediccionamineto a pagina de inicio de sesion al hacer click en el boton de registro', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await page.getByTestId('boton-login-header-signup').click();
  await expect(page).toHaveURL('http://localhost:3000/login');
  await page.waitForTimeout(5000);//espera de 5 segundos para ver la redireccion
});

test('TC005- verificar registro exitoso con datos validos', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await page.locator('input[name="firstName"]').fill('Bruno');
  await page.locator('input[name="lastName"]').fill('Mesoraca');
  await page.locator('input[name="email"]').fill('brunom'+Date.now().toString()+'@email.com');
  await page.locator('input[name="password"]').fill('12345678');
  await page.getByTestId('boton-registrarse').click();
  await expect(page.getByText('Registro exitoso! ')).toBeVisible();
});

test('TC006- verificar mensaje de error al registrar con email ya existente', async ({ page }) => {
  const email = 'brunom'+Date.now().toString()+'@email.com';
  await page.goto('http://localhost:3000/');
  await page.locator('input[name="firstName"]').fill('Bruno');
  await page.locator('input[name="lastName"]').fill('Mesoraca');
  await page.locator('input[name="email"]').fill(email);
  await page.locator('input[name="password"]').fill('12345678');
  await page.getByTestId('boton-registrarse').click();
  await expect(page.getByText('Registro exitoso! ')).toBeVisible();
  await page.goto('http://localhost:3000/');
  await page.locator('input[name="firstName"]').fill('Bruno');
  await page.locator('input[name="lastName"]').fill('Mesoraca');
  await page.locator('input[name="email"]').fill(email);
  await page.locator('input[name="password"]').fill('12345678');
  await page.getByTestId('boton-registrarse').click();
  await expect(page.getByText('email already in use')).toBeVisible();
  await expect(page.getByText('Registro exitoso! ')).not.toBeVisible();
});

