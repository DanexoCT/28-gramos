import { test, expect } from '@playwright/test'

test('cada playera pasa por delante al acercar el cursor y respeta la pausa', async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('./#merch')
  const stage = page.locator('.merch-product-stage')
  const products = stage.locator('.merch-product')
  const visuals = stage.locator('.merch-product-visual')
  await stage.scrollIntoViewIfNeeded()
  await stage.locator('img').evaluateAll(images => Promise.all(images.map(image => image.decode())))
  await expect(products).toHaveCount(4)
  await expect(stage).toHaveCSS('transform', 'none')

  if (isMobile) {
    await products.first().getByRole('button').focus()
    await expect(visuals.first()).toHaveCSS('transform', 'none')
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    return
  }

  const scale = (index: number) => visuals.nth(index).evaluate(element => {
    const matrix = new DOMMatrix(getComputedStyle(element).transform)
    return Math.hypot(matrix.a, matrix.b)
  })
  for (let index = 0; index < 4; index++) {
    await products.nth(index).getByRole('button').hover()
    await expect(products.nth(index)).toHaveAttribute('data-active', 'true')
    await expect.poll(() => scale(index)).toBeGreaterThan(1.2)
    const activeLayer = Number(await products.nth(index).evaluate(element => getComputedStyle(element).zIndex))
    const otherLayer = Number(await products.nth((index + 1) % 4).evaluate(element => getComputedStyle(element).zIndex))
    expect(activeLayer).toBeGreaterThan(otherLayer)
    const bounds = await visuals.nth(index).boundingBox()
    expect(bounds!.x).toBeGreaterThanOrEqual(0)
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(page.viewportSize()!.width)
    await expect(stage).toHaveCSS('transform', 'none')
  }
  await page.mouse.move(1, 1)
  await expect(stage).toHaveAttribute('data-engaged', 'false')
  await expect.poll(() => scale(3)).toBeLessThan(1.01)

  const pause = page.getByRole('button', { name: 'Pausar animaciones', exact: true })
  await pause.click()
  await products.first().getByRole('button').hover()
  await expect(visuals.first()).toHaveCSS('transform', 'none')
  await expect(visuals.first()).toHaveCSS('transition-duration', '0s')
  await pause.click()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(visuals.first()).toHaveCSS('transform', 'none')
})

test('las cuatro playeras se amplían con teclado o toque y recuperan el foco', async ({ page }) => {
  await page.goto('./#merch')
  const showcase = page.locator('.merch-showcase')
  const first = showcase.getByRole('button', { name: 'Ampliar playera: Gato Records, blanca, corte regular', exact: true })
  await first.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog')
  await expect(dialog).toHaveAccessibleName('Gato Records')
  await expect(dialog.locator('img')).toHaveAttribute('src', /\/merch\/products\/cat.webp$/)
  await expect(dialog.locator('.photo-lightbox-nav > span')).toHaveText('1 / 4')
  await page.keyboard.press('ArrowRight')
  await expect(dialog).toHaveAccessibleName('Clasic 28')
  await expect(dialog.locator('img')).toHaveAttribute('src', /\/merch\/products\/gothic.webp$/)
  await page.keyboard.press('Escape')
  await expect(first).toBeFocused()
  await expect(dialog).toHaveCount(0)

  const last = showcase.getByRole('button', { name: 'Ampliar playera: 28 Vice City, negra, corte oversize', exact: true })
  await last.click()
  await expect(dialog.locator('.photo-lightbox-nav > span')).toHaveText('4 / 4')
  await dialog.getByRole('button', { name: 'Foto siguiente', exact: true }).click()
  await expect(dialog).toHaveAccessibleName('Gato Records')
  await dialog.getByRole('button', { name: 'Cerrar imagen', exact: true }).click()
  await expect(last).toBeFocused()
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden')
  await expect(showcase.getByRole('link', { name: /^Pregunta por tu playera/ })).toHaveAttribute('href', 'https://www.instagram.com/28gramosrecords/')
  await expect(page.locator('.merch-image-button')).toHaveCount(23)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})
