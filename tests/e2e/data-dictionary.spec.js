import { test, expect } from '@playwright/test';
import fs from 'fs/promises';
import {
  ensureLoggedIn,
  openModule,
  tryLoadTemplate,
  exportJson,
  importJson
} from '../helpers/ui.js';

const TR_COL = 'a\u00E7\u0131klama_\u00E7\u011F\u0131\u015F\u00FC';
const TR_VAL = 'M\u00FC\u015Fteri \u00E7\u00F6z\u00FCm i\u015Flemi a\u00E7\u0131klamas\u0131';

async function getDictHeaderCount(page) {
  return page.locator('#sidebar-body thead th').count();
}

test.describe('Data Dictionary module', () => {
  test('@e2e dictionary happy: row add/column add/inline edit/row delete/column delete', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'data-dictionary');
    await tryLoadTemplate(page);

    const rowDeleteButtonsBefore = await page.locator('[data-action="dict-del-row"]').count();
    await page.click('#btn-dd-add-row');
    await expect(page.locator('[data-action="dict-del-row"]')).toHaveCount(rowDeleteButtonsBefore + 1);

    const headerBefore = await getDictHeaderCount(page);
    page.once('dialog', async (dialog) => dialog.accept('status'));
    await page.click('#btn-dd-add-col');
    await expect.poll(async () => getDictHeaderCount(page)).toBe(headerBefore + 1);

    const targetCell = page.locator('[data-action="dict-cell"][data-col-name="status"]').first();
    await targetCell.evaluate((el, value) => {
      el.textContent = String(value);
      el.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
    }, 'active');
    await expect(targetCell).toContainText('active');

    await page.locator('[data-action="dict-del-row"]').last().click();
    await expect(page.locator('[data-action="dict-del-row"]')).toHaveCount(rowDeleteButtonsBefore);

    await page.locator('[data-action="dict-del-col"][data-col-index]').last().click();
    await expect.poll(async () => getDictHeaderCount(page)).toBe(headerBefore);
  });

  test('@e2e dictionary happy: CSV export content', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'data-dictionary');
    await tryLoadTemplate(page);

    const dl = page.waitForEvent('download');
    await page.click('#btn-dd-export-csv');
    const download = await dl;
    const path = await download.path();
    const content = await fs.readFile(path, 'utf8');
    expect(content).toContain('table,field,type');
  });

  test('@e2e dictionary happy: CSV import grid creation', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'data-dictionary');

    await page.click('#btn-dd-import-csv');
    await page.fill('#io-text', 'table,field,type,description\ncustomer,customer_id,bigint,PK\ncustomer,email,varchar(200),mail');
    await page.click('#run-import');
    await expect(page.locator('#io-modal.active')).toBeHidden();
    await expect(page.locator('[data-action="dict-cell"][data-col-name="field"]').first()).toContainText('customer_id');
    await expect(page.locator('[data-action="dict-cell"][data-col-name="description"]').nth(1)).toContainText('mail');
  });

  test('@e2e dictionary happy: ERD -> Dictionary refresh and Dictionary -> ERD apply', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'erd');
    await importJson(page, {
      id: 'erd_for_dictionary_sync',
      type: 'erd',
      name: 'ERD for dictionary sync',
      metadata: { erdView: 'physical' },
      nodes: [
        {
          id: 'tbl_sync_1',
          type: 'table',
          name: 'SYNC_TEST_TABLE',
          x: 180,
          y: 120,
          rows: [
            { name: 'sync_test_col', type: 'bigint', isPk: false, isFk: false, isNn: true, isUq: false, defaultVal: '' }
          ]
        }
      ],
      edges: [],
      groups: [],
      annotations: []
    });
    await page.selectOption('#cfg-erd-view', 'physical');

    await openModule(page, 'data-dictionary');
    await page.click('#btn-dd-sync-erd');
    await expect(page.locator('[data-action="dict-cell"][data-col-name="table"]').first()).toBeVisible();

    const firstTypeCell = page.locator('[data-action="dict-cell"][data-col-name="type"]').first();
    await firstTypeCell.evaluate((el) => {
      el.textContent = 'varchar(777)';
      el.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
    });
    await page.click('#btn-dd-apply-erd');

    await openModule(page, 'erd');
    const exported = await exportJson(page);
    const hasUpdatedType = (exported.nodes || []).some((node) =>
      (node.rows || []).some((row) => String(row.type || '') === 'varchar(777)')
    );
    expect(hasUpdatedType).toBeTruthy();
  });

  test('@e2e dictionary alt: TR characters in column and description survive export/import', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'data-dictionary');
    await tryLoadTemplate(page);

    page.once('dialog', async (dialog) => dialog.accept(TR_COL));
    await page.click('#btn-dd-add-col');

    const trCell = page.locator(`[data-action="dict-cell"][data-col-name="${TR_COL}"]`).first();
    await trCell.evaluate((el, value) => {
      el.textContent = String(value);
      el.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
    }, TR_VAL);
    await expect(trCell).toContainText(TR_VAL);

    const exported = await exportJson(page);
    expect(JSON.stringify(exported)).toContain(TR_COL);
    expect(JSON.stringify(exported)).toContain(TR_VAL);

    await importJson(page, exported);
    const reExported = await exportJson(page);
    expect(JSON.stringify(reExported)).toContain(TR_COL);
    expect(JSON.stringify(reExported)).toContain(TR_VAL);
  });

  test('@e2e dictionary ai: prompt produces dictionary metadata rows', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'data-dictionary');
    await page.fill('#ai-input', 'm\u00FC\u015Fteri verisi i\u00E7in data dictionary olu\u015Ftur. JSON \u00FCret.');
    await page.click('#btn-ai');
    await expect.poll(async () => await page.locator('[data-action="dict-cell"]').count()).toBeGreaterThan(0);
    const exported = await exportJson(page);
    expect(Array.isArray(exported.metadata?.dictionary?.rows)).toBeTruthy();
    expect((exported.metadata?.dictionary?.rows || []).length).toBeGreaterThan(0);
  });

  test('@e2e dictionary negative: empty column name, malformed CSV, invalid apply fallback', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'data-dictionary');
    await tryLoadTemplate(page);

    const headerBefore = await getDictHeaderCount(page);
    page.once('dialog', async (dialog) => dialog.accept(''));
    await page.click('#btn-dd-add-col');
    await expect.poll(async () => getDictHeaderCount(page)).toBe(headerBefore);

    await page.click('#btn-dd-import-csv');
    await page.fill('#io-text', '\n');
    await page.click('#run-import');
    await expect(page.locator('#toasts .toast').last()).toContainText('CSV');
    await page.keyboard.press('Escape');

    const beforeApply = await exportJson(page);
    await page.click('#btn-dd-add-row');
    const newRow = page.locator('[data-action="dict-del-row"]').last();
    const rowIndex = await newRow.getAttribute('data-row-index');
    const tableCell = page.locator(`[data-action="dict-cell"][data-row-index="${rowIndex}"][data-col-name="table"]`);
    const fieldCell = page.locator(`[data-action="dict-cell"][data-row-index="${rowIndex}"][data-col-name="field"]`);
    const typeCell = page.locator(`[data-action="dict-cell"][data-row-index="${rowIndex}"][data-col-name="type"]`);
    await tableCell.evaluate((el) => { el.textContent = 'not_existing_table'; el.dispatchEvent(new FocusEvent('focusout', { bubbles: true })); });
    await fieldCell.evaluate((el) => { el.textContent = 'not_existing_field'; el.dispatchEvent(new FocusEvent('focusout', { bubbles: true })); });
    await typeCell.evaluate((el) => { el.textContent = 'bigint'; el.dispatchEvent(new FocusEvent('focusout', { bubbles: true })); });
    await page.click('#btn-dd-apply-erd');
    const afterApply = await exportJson(page);
    expect(JSON.stringify(afterApply)).toContain('not_existing_table');
    expect(JSON.stringify(beforeApply)).not.toContain('not_existing_table');
  });
});
