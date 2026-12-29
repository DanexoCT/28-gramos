import { test, expect } from '@playwright/test'

test('el navbar ilumina una sola sección al desplazarse en ambos sentidos sin cambiar la URL', async ({ page }) => {
  await page.goto('./')
  await page.evaluate(() => document.fonts.ready)
  const nav = page.getByRole('navigation', { name: 'Navegación principal', includeHidden: true })
  const current = nav.locator('a[aria-current="location"]')
  await expect(current).toHaveAttribute('href', '#inicio')
  const initialURL = page.url()

  for (const id of ['musica', 'artistas', 'eventos', 'colectivo', 'merch', 'colaboradores', 'contacto', 'merch', 'musica', 'inicio']) {
    await page.locator(`#${id}`).evaluate(element => {
      window.scrollTo({ top: scrollY + element.getBoundingClientRect().top - 110, behavior: 'instant' })
    })
    await expect(current).toHaveCount(1)
    await expect(current).toHaveAttribute('href', `#${id}`)
    await expect(current).toHaveCSS('color', 'rgb(255, 128, 196)')
    expect(page.url()).toBe(initialURL)
  }

  if ((page.viewportSize()?.width ?? 1440) < 768) {
    await page.getByRole('button', { name: 'Abrir menú', exact: true }).click()
    await expect(current).toBeVisible()
    await expect(current).toHaveCSS('border-left-color', 'rgb(255, 20, 147)')
  }
})

test('el navbar reconoce la agenda y las galerías y sigue los enlaces y el historial', async ({ page }) => {
  await page.goto('./#pool-party-2025')
  const nav = page.getByRole('navigation', { name: 'Navegación principal', includeHidden: true })
  const current = nav.locator('a[aria-current="location"]')
  await expect(page.locator('#pool-party-2025 .event-gallery-heading h2')).toBeFocused()
  await expect(current).toHaveAttribute('href', '#eventos')

  await page.locator('#pool-party-2025').evaluate(element => {
    const bounds = element.getBoundingClientRect()
    window.scrollTo({ top: scrollY + bounds.top + bounds.height / 2, behavior: 'instant' })
  })
  await expect(current).toHaveAttribute('href', '#eventos')

  const menu = page.getByRole('button', { name: 'Abrir menú', exact: true })
  if ((page.viewportSize()?.width ?? 1440) < 768) await menu.click()
  await nav.getByRole('link', { name: 'La clica', exact: true }).click()
  await expect(page).toHaveURL(/#colectivo$/)
  await expect(current).toHaveAttribute('href', '#colectivo')
  if ((page.viewportSize()?.width ?? 1440) < 768) await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await page.goBack()
  await expect(page.locator('#pool-party-2025 .event-gallery-heading h2')).toBeFocused()
  await expect(current).toHaveAttribute('href', '#eventos')

  await page.goto('./#calendario')
  await expect(page.locator('#calendario')).toBeInViewport()
  await expect(current).toHaveAttribute('href', '#eventos')
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }))
  await expect(current).toHaveAttribute('href', '#contacto')
})
