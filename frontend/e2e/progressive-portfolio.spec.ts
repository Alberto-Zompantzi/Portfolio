import { expect, test } from '@playwright/test'

test.describe('static reading without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('keeps every project detail visible and the language specific CV policy', async ({
    page,
  }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })

    for (const slug of [
      'finshield-ai',
      'tzompcomer',
      'divertikids',
      'casa-zompantzi',
      'sunnyside-boutique',
      'mediflow',
      'automatizacion-n8n',
    ]) {
      const detail = page.locator(`#${slug}`)
      await expect(detail).toBeAttached()
      await expect(detail.locator('dl dt').first()).toBeAttached()
    }

    await expect(
      page.getByRole('link', { name: /Descargar CV en español/ }),
    ).toHaveAttribute('href', /\.pdf/)
    await expect(page.locator('select')).toHaveCount(0)

    await page.goto('/en/', { waitUntil: 'domcontentloaded' })
    await expect(page.getByRole('link', { name: /download cv/i })).toHaveCount(
      0,
    )
    await expect(page.locator('a[href*=".pdf"]')).toHaveCount(0)
    await expect(page.locator('#finshield-ai')).toBeVisible()
  })
})

test.describe('progressive project controls', () => {
  test('combines taxonomy filters and recovers with the reset action', async ({
    page,
  }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })

    const stackFilter = page.getByRole('combobox', {
      name: 'Tecnología',
      exact: true,
    })
    const roleFilter = page.getByRole('combobox', { name: 'Rol', exact: true })
    await expect(stackFilter).toBeEnabled()
    await stackFilter.selectOption('ai_rag')
    await expect(page.locator('#finshield-ai')).toBeVisible()
    await expect(page.locator('#mediflow')).toBeVisible()
    await expect(page.locator('#casa-zompantzi')).toBeHidden()

    await roleFilter.selectOption('ui_ux_seo')
    await expect(
      page.getByText('No hay proyectos que coincidan con estos filtros.'),
    ).toBeVisible()

    await page.getByRole('button', { name: 'Limpiar filtros' }).click()
    await expect(page.locator('#casa-zompantzi')).toBeVisible()
    await expect(page.getByText('7 proyectos')).toBeVisible()
  })

  test('opens the native detail dialog and restores focus when it closes', async ({
    page,
  }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    await expect(
      page.getByRole('combobox', { name: 'Tecnología', exact: true }),
    ).toBeEnabled()

    const trigger = page
      .getByRole('link', { name: 'Ver ficha completa' })
      .first()
    await trigger.click()

    const dialog = page.getByRole('dialog', { name: 'Ficha de MediFlow' })
    await expect(dialog).toBeVisible()
    await expect(dialog.locator('dd').first()).toContainText(
      'procesa documentos',
    )

    await page.keyboard.press('Escape')
    await expect(dialog).not.toBeVisible()
    await expect(trigger).toBeFocused()
  })

  test('keeps the first keyboard stop on the skip link', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    await page.keyboard.press('Tab')
    await expect(
      page.getByRole('link', { name: 'Saltar al contenido' }),
    ).toBeFocused()
  })

  test('does not activate motion when reduced motion is requested', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/', { waitUntil: 'domcontentloaded' })

    await expect(
      page.getByRole('button', { name: 'Pausar movimiento' }),
    ).toHaveCount(0)
    await expect(page.locator('[data-interactive="false"]')).toHaveCount(1)
  })

  test('keeps the marquee and background static for a coarse pointer', async ({
    browser,
  }) => {
    const context = await browser.newContext({
      hasTouch: true,
      viewport: { width: 390, height: 844 },
    })
    const page = await context.newPage()
    await page.goto('/', { waitUntil: 'domcontentloaded' })

    await expect(
      page.getByRole('button', { name: 'Pausar movimiento' }),
    ).toHaveCount(0)
    await expect(page.locator('[data-interactive="false"]')).toHaveCount(1)

    await context.close()
  })
})
