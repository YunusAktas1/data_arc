import { expect } from '@playwright/test';

export async function ensureLoggedIn(page, request) {
  const email = 'e2e_test_user@example.com';
  const register = await request.post('/api/auth/register', { data: { email } });
  expect([200, 409]).toContain(register.status());

  await page.goto('/');
  await page.fill('#auth-email', email);
  await page.click('#btn-auth-login');
  await expect(page.locator('#hub.active')).toBeVisible();
}

export async function goHub(page) {
  const inEditor = (await page.locator('#editor.active').count()) > 0;
  if (inEditor) {
    await page.evaluate(() => {
      const btn = document.querySelector('#btn-home');
      if (btn) btn.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    });
  }
  await expect(page.locator('#hub.active')).toBeVisible();
}

export async function openModuleFromHub(page, moduleId) {
  await expect(page.locator('#hub.active')).toBeVisible();
  await page.evaluate((id) => {
    const el = document.querySelector(`[data-open-module="${id}"]`);
    if (!el) throw new Error(`Module button not found: ${id}`);
    el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  }, moduleId);
  await expect(page.locator('#editor.active')).toBeVisible();
}

export async function openModule(page, moduleId) {
  await goHub(page);
  await openModuleFromHub(page, moduleId);
}

export async function tryLoadTemplate(page) {
  const loadBtn = page.locator('#btn-load-template');
  if (await loadBtn.count()) {
    await loadBtn.click();
    await expect(loadBtn).toBeVisible();
  }
}

export async function exportJson(page) {
  await page.click('#btn-export');
  await expect(page.locator('#io-modal.active')).toBeVisible();
  const text = await page.inputValue('#io-text');
  await page.keyboard.press('Escape');
  return JSON.parse(text);
}

export async function importJson(page, payload) {
  const jsonText = typeof payload === 'string' ? payload : JSON.stringify(payload, null, 2);
  await page.click('#btn-import');
  await expect(page.locator('#io-modal.active')).toBeVisible();
  await page.fill('#io-text', jsonText);
  await page.click('#run-import');
  await expect(page.locator('#io-modal.active')).toBeHidden();
}

export async function addNode(page, name, type) {
  await page.click('#btn-add-node');
  if (type) await page.selectOption('#node-type', type);
  await page.fill('#node-name', name);
  await page.click('#btn-save-node');
}

export async function addFieldToFirstNode(page, name, type = 'varchar(255)') {
  await page.locator('.node.erd-node').first().locator('[data-action="new-row"]').dispatchEvent('click');
  await page.fill('#field-name', name);
  await page.fill('#field-type', type);
  await page.click('#btn-save-field');
}

export async function selectOptionByContains(page, selector, textContains) {
  await page.evaluate(({ selector: sel, text }) => {
    const el = document.querySelector(sel);
    if (!el) throw new Error(`select not found: ${sel}`);
    const option = [...el.options].find((opt) => String(opt.textContent || '').toLowerCase().includes(String(text).toLowerCase()));
    if (!option) throw new Error(`option not found in ${sel}: ${text}`);
    el.value = option.value;
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }, { selector, text: textContains });
}

export async function validationText(page) {
  return (await page.locator('#validation-panel').innerText()).trim();
}

export function canonicalizeRoundtrip(doc) {
  const type = doc.type;
  const nodes = (doc.nodes || []).map((node) => {
    const n = { ...node };
    delete n._ganttLeft;
    delete n._ganttWidth;
    if (type === 'gantt') {
      delete n.startDate;
      delete n.endDate;
    }
    return n;
  });
  return {
    type,
    metadata: doc.metadata || {},
    nodes,
    edges: doc.edges || [],
    groups: doc.groups || [],
    annotations: doc.annotations || []
  };
}
