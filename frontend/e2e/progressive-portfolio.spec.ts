import { expect, test } from '@playwright/test'

test.describe('static reading without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('keeps every project detail visible and the language specific CV policy', async ({
    page,
  }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })

    const expectedOrder = [
      'mediflow',
      'tzompcomer',
      'divertikids',
      'finshield-ai',
      'automatizacion-n8n',
      'sunnyside-boutique',
      'casa-zompantzi',
    ]

    for (const slug of expectedOrder) {
      const detail = page.locator(`#${slug}`)
      await expect(detail).toBeAttached()
      await expect(detail.locator('dl dt').first()).toBeAttached()
    }

    const renderedOrder = await page
      .locator('#projects section[id]')
      .evaluateAll((sections) => sections.map((section) => section.id))
    expect(renderedOrder).toEqual(expectedOrder)

    const spanishCvLinks = page.getByRole('link', {
      name: /Descargar CV en español/,
    })
    await expect(spanishCvLinks).toHaveCount(2)
    await expect(spanishCvLinks.first()).toHaveAttribute('href', /\.pdf/)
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

  test('keeps mobile header controls and the disclosure menu operable', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/', { waitUntil: 'domcontentloaded' })

    const menu = page.locator('.mobile-menu')
    await expect(menu.locator('summary')).toHaveAttribute(
      'aria-label',
      'Abrir navegación',
    )
    await expect(
      page.getByRole('button', { name: 'Cambiar tema' }),
    ).toBeVisible()
    await expect(page.locator('#navbar .nav-cv')).toBeVisible()

    await menu.locator('summary').click()
    await expect(menu).toHaveAttribute('open', '')
    await menu.getByRole('link', { name: 'Proyectos' }).click()
    await expect(page).toHaveURL(/#projects$/)
    await expect(menu).not.toHaveAttribute('open', '')
    await expect(menu.locator('summary')).toHaveAttribute(
      'aria-label',
      'Abrir navegación',
    )

    const startingTheme = await page.locator('html').getAttribute('data-theme')
    await page.getByRole('button', { name: 'Cambiar tema' }).click()
    await expect(page.locator('html')).toHaveAttribute(
      'data-theme',
      startingTheme === 'dark' ? 'light' : 'dark',
    )
  })

  test('preserves the n8n project preview proportions', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    const preview = page.locator(
      '#projects article:has(section#automatizacion-n8n) figure',
    )
    await expect(preview).toHaveCSS('aspect-ratio', '929 / 140')
    await expect(preview.locator('img')).toHaveCSS('object-fit', 'contain')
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
    await expect(page.locator('[data-interactive="false"]')).toHaveCSS(
      'display',
      'none',
    )
  })

  test('moves the colored glow to the desktop pointer position', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/', { waitUntil: 'domcontentloaded' })

    const backdrop = page.locator('[data-interactive="true"]')
    const glow = backdrop.locator('span')
    await expect(backdrop).toHaveCount(1)
    await page.mouse.move(128, 160)
    await expect(glow).toHaveAttribute('data-x', '10')
    await expect(glow).toHaveAttribute('data-y', '20')
    await expect(glow).toHaveCSS('opacity', '1')
    await page.mouse.move(1152, 640)
    await expect(glow).toHaveAttribute('data-x', '90')
    await expect(glow).toHaveAttribute('data-y', '80')
  })

  test('keeps the layout within mobile, tablet, and desktop widths', async ({
    page,
  }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })

    for (const width of [360, 390, 768, 1024, 1280, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      const dimensions = await page.evaluate(() => ({
        client: document.documentElement.clientWidth,
        scroll: document.documentElement.scrollWidth,
      }))
      expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.client)
    }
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
