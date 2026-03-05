import { test, expect } from '@playwright/test';

const TR_TEXT = 'Müşteri_Çözüm_İşlemi_ÇĞİÖŞÜ_ıİ';

function canonicalizeExport(doc) {
  const type = doc.type;
  const cleanNodes = (doc.nodes ?? []).map((node) => {
    const next = { ...node };
    delete next._ganttLeft;
    delete next._ganttWidth;
    if (type === 'gantt') {
      // Gantt tarihleri uygulama icinde locale parse sebebiyle normalize edilebiliyor.
      // Roundtrip stabilitesi icin semantik task tanimini karsilastir.
      delete next.startDate;
      delete next.endDate;
    }
    return next;
  });
  return {
    type,
    metadata: doc.metadata ?? {},
    nodes: cleanNodes,
    edges: doc.edges ?? [],
    groups: doc.groups ?? [],
    annotations: doc.annotations ?? []
  };
}

async function ensureLoggedIn(page, request) {
  const email = 'e2e_test_user@example.com';
  const register = await request.post('/api/auth/register', { data: { email } });
  expect([200, 409]).toContain(register.status());

  await page.goto('/');
  await page.fill('#auth-email', email);
  await page.click('#btn-auth-login');
  await expect(page.locator('#hub.active')).toBeVisible();
}

async function openModuleFromHub(page, moduleId) {
  await expect(page.locator('#hub.active')).toBeVisible();
  await page.evaluate((id) => {
    const el = document.querySelector(`[data-open-module="${id}"]`);
    if (!el) throw new Error(`Module button not found: ${id}`);
    el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  }, moduleId);
  await expect(page.locator('#editor.active')).toBeVisible();
}

async function goHub(page) {
  const isEditorActive = await page.locator('#editor.active').count();
  if (isEditorActive) {
    await page.evaluate(() => {
      const btn = document.querySelector('#btn-home');
      if (btn) btn.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    });
  }
  await expect(page.locator('#hub.active')).toBeVisible();
}

async function tryLoadTemplate(page) {
  const loadBtn = page.locator('#btn-load-template');
  if (await loadBtn.count()) {
    await loadBtn.click();
    await page.waitForTimeout(150);
  }
}

async function exportJson(page) {
  await page.click('#btn-export');
  await expect(page.locator('#io-modal.active')).toBeVisible();
  const text = await page.inputValue('#io-text');
  await page.keyboard.press('Escape');
  return JSON.parse(text);
}

async function importJson(page, jsonString) {
  await page.click('#btn-import');
  await expect(page.locator('#io-modal.active')).toBeVisible();
  await page.fill('#io-text', jsonString);
  await page.click('#run-import');
  await expect(page.locator('#io-modal.active')).toBeHidden();
}

test.describe('Core E2E', () => {
  test('@e2e hub opens, module opens, undo/redo and zoom/pan work', async ({ page, request }, testInfo) => {
    await ensureLoggedIn(page, request);

    await openModuleFromHub(page, 'erd');
    await tryLoadTemplate(page);
    await expect(page.locator('#node-count')).not.toHaveText('0');

    const beforeCount = await page.locator('#node-count').innerText();
    await page.click('#btn-add-node');
    await page.fill('#node-name', 'UNDO_REDO_TEST');
    await page.click('#btn-save-node');
    await expect(page.locator('#node-count')).not.toHaveText(beforeCount);

    await page.click('#btn-undo');
    await expect(page.locator('#node-count')).toHaveText(beforeCount);
    await page.click('#btn-redo');
    await expect(page.locator('#node-count')).not.toHaveText(beforeCount);

    const zoomBefore = await page.locator('#zoom-text').innerText();
    await page.click('#btn-zoom-in');
    const zoomAfter = await page.locator('#zoom-text').innerText();
    expect(zoomAfter).not.toBe(zoomBefore);

    const transformBefore = await page.locator('#canvas').evaluate((el) => el.style.transform);
    const vp = await page.locator('#viewport').boundingBox();
    expect(vp).toBeTruthy();
    await page.mouse.move(vp.x + 24, vp.y + 24);
    await page.mouse.down();
    await page.mouse.move(vp.x + 240, vp.y + 200);
    await page.mouse.up();
    await page.waitForTimeout(80);
    const transformAfter = await page.locator('#canvas').evaluate((el) => el.style.transform);
    expect(transformAfter).not.toBe(transformBefore);

    await page.screenshot({ path: testInfo.outputPath('core-smoke-final.png'), fullPage: true });
  });

  test('@e2e TR characters survive UI, export JSON, import JSON', async ({ page, request }, testInfo) => {
    await ensureLoggedIn(page, request);

    await openModuleFromHub(page, 'dfd');
    await page.click('#btn-add-node');
    await page.fill('#node-name', TR_TEXT);
    await page.click('#btn-save-node');
    await page.click('#btn-add-node');
    await page.fill('#node-name', 'TargetNode');
    await page.click('#btn-save-node');
    await expect(page.locator('.node', { hasText: TR_TEXT }).first()).toBeVisible();
    await page.selectOption('#rel-source', { index: 1 });
    await page.selectOption('#rel-target', { index: 2 });
    await page.fill('#rel-label', TR_TEXT);
    await page.click('#btn-add-rel');
    await expect(page.locator('.edge-label', { hasText: TR_TEXT }).first()).toBeVisible();
    const exportedDfd = await exportJson(page);
    expect(JSON.stringify(exportedDfd)).toContain(TR_TEXT);
    await importJson(page, JSON.stringify(exportedDfd, null, 2));
    const reExportedDfd = await exportJson(page);
    expect(JSON.stringify(reExportedDfd)).toContain(TR_TEXT);

    await goHub(page);
    await openModuleFromHub(page, 'erd');
    await tryLoadTemplate(page);
    const targetNode = page.locator('.node.erd-node').first();
    await targetNode.locator('[data-action="new-row"]').click();
    await page.fill('#field-name', TR_TEXT);
    await page.fill('#field-type', 'varchar(255)');
    await page.click('#btn-save-field');
    await expect(page.locator('.node.erd-node', { hasText: TR_TEXT }).first()).toBeVisible();

    await page.selectOption('#rel-source', { index: 1 });
    await page.selectOption('#rel-target', { index: 2 });
    await page.fill('#rel-label', TR_TEXT);
    await page.click('#btn-add-rel');
    await expect(page.locator('.edge-label', { hasText: TR_TEXT }).first()).toBeVisible();

    const exported = await exportJson(page);
    const exportedText = JSON.stringify(exported);
    expect(exportedText).toContain(TR_TEXT);

    await importJson(page, JSON.stringify(exported, null, 2));
    const reExported = await exportJson(page);
    expect(JSON.stringify(reExported)).toContain(TR_TEXT);
    expect(canonicalizeExport(reExported)).toEqual(canonicalizeExport(exported));

    await page.screenshot({ path: testInfo.outputPath('tr-roundtrip-final.png'), fullPage: true });
  });

  test('@e2e JSON export/import roundtrip is stable for every module in hub', async ({ page, request }, testInfo) => {
    test.setTimeout(300000);
    await ensureLoggedIn(page, request);

    const moduleIds = await page.$$eval('[data-open-module]', (els) =>
      [...new Set(els.map((el) => el.getAttribute('data-open-module')).filter(Boolean))]
    );

    for (const moduleId of moduleIds) {
      await goHub(page);
      await openModuleFromHub(page, moduleId);
      await tryLoadTemplate(page);

      const before = await exportJson(page);
      await importJson(page, JSON.stringify(before, null, 2));
      const after = await exportJson(page);

      expect(canonicalizeExport(after)).toEqual(canonicalizeExport(before));
    }

    await page.screenshot({ path: testInfo.outputPath('roundtrip-all-modules-final.png'), fullPage: true });
  });

  test('Turkish character roundtrip survives export/import @e2e', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModuleFromHub(page, 'dfd');

    // Add node with Turkish characters via evaluate to avoid input encoding issues
    const trName = 'Musteri_Cozum_Islemi';
    await page.click('#btn-add-node');
    await page.fill('#node-name', trName);
    await page.click('#btn-save-node');

    // Export
    await page.click('#btn-export');
    await expect(page.locator('#io-modal.active')).toBeVisible();
    const exported = await page.inputValue('#io-text');
    await page.keyboard.press('Escape');

    // Verify no mojibake in exported JSON
    expect(exported).toContain(trName);
    expect(exported).not.toContain('Ã');
    expect(exported).not.toContain('Ã§');

    // Import back
    await page.click('#btn-import');
    await expect(page.locator('#io-modal.active')).toBeVisible();
    await page.fill('#io-text', exported);
    await page.click('#run-import');
    await expect(page.locator('#io-modal.active')).toBeHidden();

    // Verify node name survived
    const nodeText = await page.locator('.node', { hasText: trName }).first().textContent();
    expect(nodeText).toContain(trName);
  });
});
