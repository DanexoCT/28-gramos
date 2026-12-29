import { test, expect } from '@playwright/test'

test('los carruseles se mueven continuamente al aparecer, incluso con el mouse encima', async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('./#halloween-2026')
  await page.evaluate(() => document.fonts.ready)

  for (const id of ['halloween-archive', 'merch-archive']) {
    const track = page.locator(`#${id}`)
    const rail = page.locator('.photo-rail').filter({ has: track })
    await rail.scrollIntoViewIfNeeded()
    await track.hover()
    await expect(rail).toHaveAttribute('data-playing', 'true')
    const samples = await track.evaluate(element => new Promise<number[]>(resolve => {
      const positions: number[] = []
      const start = performance.now()
      let lastSample = start - 100
      function sample(time: number) {
        if (time - lastSample >= 100) { positions.push(element.scrollLeft); lastSample = time }
        if ((time - start >= 1000 && positions.length >= 7) || time - start >= 2000) resolve(positions)
        else requestAnimationFrame(sample)
      }
      requestAnimationFrame(sample)
    }))
    expect(samples.length).toBeGreaterThanOrEqual(7)
    expect(samples.at(-1)! - samples[0]).toBeGreaterThan(35)
    expect(samples.slice(1).every((left, index) => left > samples[index])).toBe(true)

    await rail.getByRole('button', { name: /^Pausar carrusel:/ }).click()
    await expect(rail).toHaveAttribute('data-playing', 'false')
    const pausedPositions = await track.evaluate(element => new Promise<number[]>(resolve => {
      const before = element.scrollLeft
      setTimeout(() => resolve([before, element.scrollLeft]), 450)
    }))
    expect(pausedPositions[1]).toBe(pausedPositions[0])
    await rail.screenshot({ path: testInfo.outputPath(`${id}.png`), animations: 'disabled' })
    await rail.getByRole('button', { name: /^Reanudar carrusel:/ }).click()
    await expect(rail).toHaveAttribute('data-playing', 'true')
    const resumedAt = await track.evaluate(element => element.scrollLeft)
    await expect.poll(() => track.evaluate(element => element.scrollLeft), { timeout: 1800 }).toBeGreaterThan(resumedAt + 30)

    await page.keyboard.press('Tab')
    await track.focus()
    await expect(rail).toHaveAttribute('data-playing', 'false')
    const nextStop = await track.evaluate(element => {
      const frames = Array.from(element.children) as HTMLElement[]
      return frames.map(frame => frame.offsetLeft - frames[0].offsetLeft).find(left => left > element.scrollLeft + 2)!
    })
    await page.keyboard.press('ArrowRight')
    await expect.poll(() => track.evaluate(element => element.scrollLeft)).toBeCloseTo(nextStop, 0)
    await page.keyboard.press('End')
    await expect(rail.getByRole('button', { name: /^Fotos siguientes:/ })).toBeDisabled()
    await expect(track.locator('button').last()).toBeInViewport()
    await page.keyboard.press('Home')
    await expect.poll(() => track.evaluate(element => element.scrollLeft)).toBe(0)

    await track.locator('button').first().click()
    await page.mouse.move(1, 1)
    await expect(page.getByRole('dialog')).toBeVisible()
    await expect(rail).toHaveAttribute('data-playing', 'false')
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toHaveCount(0)
    await track.locator('button').first().evaluate(element => (element as HTMLElement).blur())

    await page.locator('#inicio').scrollIntoViewIfNeeded()
    await expect(rail).toHaveAttribute('data-playing', 'false')
  }
})

test('el movimiento reducido permite activar el carrusel expresamente y la pausa global lo detiene', async ({ page }) => {
  await page.goto('./#halloween-2026')
  const track = page.locator('#halloween-archive')
  const rail = page.locator('.photo-rail').filter({ has: track })
  await rail.scrollIntoViewIfNeeded()
  await expect(rail).toHaveAttribute('data-playing', 'false')
  await expect(track).toHaveJSProperty('scrollLeft', 0)
  const start = rail.getByRole('button', { name: /^Reanudar carrusel:/ })
  await expect(start).toBeEnabled()
  await start.click()
  await expect(rail).toHaveAttribute('data-playing', 'true')
  await expect.poll(() => track.evaluate(element => element.scrollLeft), { timeout: 1800 }).toBeGreaterThan(30)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.getByRole('button', { name: 'Pausar animaciones', exact: true }).click()
  await expect(rail).toHaveAttribute('data-playing', 'false')
  const positions = await track.evaluate(element => new Promise<number[]>(resolve => {
    const before = element.scrollLeft
    setTimeout(() => resolve([before, element.scrollLeft]), 450)
  }))
  expect(positions[1]).toBe(positions[0])
})

test('arrastrar las fotos con el mouse desplaza el carrusel sin abrirlas', async ({ page, isMobile }) => {
  test.skip(isMobile, 'El arrastre con mouse se comprueba en escritorio y tablet.')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('./#halloween-2026')
  await page.evaluate(() => document.fonts.ready)

  for (const id of ['halloween-archive', 'merch-archive']) {
    const track = page.locator(`#${id}`)
    const rail = page.locator('.photo-rail').filter({ has: track })
    await rail.scrollIntoViewIfNeeded()
    const bounds = await track.boundingBox()
    if (!bounds) throw new Error(`No se encontró ${id}`)
    const x = bounds.x + bounds.width * .75
    const y = bounds.y + bounds.height * .35
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x - bounds.width * .55, y, { steps: 14 })
    await expect(rail).toHaveAttribute('data-dragging', 'true')
    await page.mouse.up()
    await expect(rail).toHaveAttribute('data-dragging', 'false')
    await expect.poll(() => track.evaluate(element => element.scrollLeft)).toBeGreaterThan(100)
    await expect(page.getByRole('dialog')).toHaveCount(0)
    await rail.getByRole('button', { name: /^Fotos anteriores:/ }).click()
    await track.locator('button').first().click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.keyboard.press('Escape')
  }
})
