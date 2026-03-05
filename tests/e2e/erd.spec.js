import { test, expect } from '@playwright/test';
import {
  ensureLoggedIn,
  openModule,
  tryLoadTemplate,
  addNode,
  addFieldToFirstNode,
  selectOptionByContains,
  exportJson,
  importJson,
  validationText,
  canonicalizeRoundtrip
} from '../helpers/ui.js';

test.describe('ERD module', () => {
  test('@e2e erd happy: table+field+relation + export/import', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'erd');
    await tryLoadTemplate(page);

    await addNode(page, 'invoice');
    await addFieldToFirstNode(page, 'customer_ref', 'bigint');

    await page.selectOption('#rel-source', { index: 1 });
    await page.selectOption('#rel-target', { index: 2 });
    await page.fill('#rel-label', 'invoice_customer');
    await page.click('#btn-add-rel');
    await expect(page.locator('.edge-label', { hasText: 'invoice_customer' })).toBeVisible();

    const before = await exportJson(page);
    await importJson(page, before);
    const after = await exportJson(page);
    expect(canonicalizeRoundtrip(after)).toEqual(canonicalizeRoundtrip(before));
  });

  test('@e2e erd alt: conceptual/logical/physical switch view difference', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'erd');
    await tryLoadTemplate(page);

    await page.selectOption('#cfg-erd-view', 'conceptual');
    await expect(page.locator('.node-row').first()).toHaveCount(0);

    await page.selectOption('#cfg-erd-view', 'logical');
    await expect(page.locator('.node-row').first()).toBeVisible();

    await page.selectOption('#cfg-erd-view', 'physical');
    await expect(page.locator('.node-row-type').first()).toBeVisible();
  });

  test('@e2e erd ai: prompt produces tables with relations', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'erd');
    await page.fill('#ai-input', 'Araç kiralama veritabanı tasarla. JSON dön. Alanlar ve ilişkiler dahil olsun.');
    await page.click('#btn-ai');
    await expect(page.locator('.node.erd-node').first()).toBeVisible();
    await expect.poll(async () => await page.locator('.node.erd-node').count()).toBeGreaterThanOrEqual(2);
    await expect.poll(async () => await page.locator('.edge-path').count()).toBeGreaterThanOrEqual(1);
  });

  test('@e2e erd quick relation default OFF links existing fields without creating extra FK', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'erd');
    await tryLoadTemplate(page);

    await addNode(page, 'invoice');
    const invoiceNode = page.locator('.node.erd-node', { hasText: 'INVOICE' }).first();
    await invoiceNode.locator('[data-action="new-row"]').dispatchEvent('click');
    await page.fill('#field-name', 'customer_id');
    await page.fill('#field-type', 'bigint');
    await page.click('#btn-save-field');

    await selectOptionByContains(page, '#rel-source', 'CUSTOMER');
    await selectOptionByContains(page, '#rel-target', 'INVOICE');
    await selectOptionByContains(page, '#rel-source-field', 'customer_id');
    await selectOptionByContains(page, '#rel-target-field', 'customer_id');
    await expect(page.locator('#rel-auto-fk')).not.toBeChecked();
    await page.fill('#rel-label', 'customer_invoice');
    await page.click('#btn-add-rel');

    const exported = await exportJson(page);
    const invoice = exported.nodes.find((n) => n.name === 'INVOICE');
    expect(invoice).toBeTruthy();
    const invoiceRows = (invoice.rows || []).map((r) => r.name);
    expect(invoiceRows).toContain('customer_id');
    expect(invoiceRows).not.toContain('customer_customer_id');
    expect(exported.edges.some((e) => e.label === 'customer_invoice')).toBeTruthy();
  });

  test('@e2e erd quick relation auto-create FK ON creates deterministic target field', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'erd');
    await tryLoadTemplate(page);

    await addNode(page, 'shipment');
    await selectOptionByContains(page, '#rel-source', 'CUSTOMER');
    await selectOptionByContains(page, '#rel-target', 'SHIPMENT');
    await selectOptionByContains(page, '#rel-source-field', 'customer_id');
    await page.check('#rel-auto-fk');
    await page.fill('#rel-label', 'customer_shipment');
    await page.click('#btn-add-rel');

    const exported = await exportJson(page);
    const shipment = exported.nodes.find((n) => n.name === 'SHIPMENT');
    expect(shipment).toBeTruthy();
    const shipmentRows = (shipment.rows || []).map((r) => r.name);
    expect(shipmentRows).toContain('customer_customer_id');
    expect(exported.edges.some((e) => e.label === 'customer_shipment')).toBeTruthy();
  });

  test('@e2e erd relation editor changes source/target fields and keeps single rendered line', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'erd');
    await tryLoadTemplate(page);

    const orderNode = page.locator('.node.erd-node', { hasText: 'ORDER' }).first();
    await orderNode.locator('[data-action="new-row"]').dispatchEvent('click');
    await page.fill('#field-name', 'order_ref');
    await page.fill('#field-type', 'varchar(100)');
    await page.click('#btn-save-field');
    const customerNode = page.locator('.node.erd-node', { hasText: 'CUSTOMER' }).first();
    await customerNode.locator('[data-action="new-row"]').dispatchEvent('click');
    await page.fill('#field-name', 'customer_ref');
    await page.fill('#field-type', 'varchar(100)');
    await page.click('#btn-save-field');

    await selectOptionByContains(page, '#rel-source', 'CUSTOMER');
    await selectOptionByContains(page, '#rel-target', 'ORDER');
    await selectOptionByContains(page, '#rel-source-field', 'email');
    await selectOptionByContains(page, '#rel-target-field', 'customer_id');
    await page.fill('#rel-label', 'email_link');
    await page.click('#btn-add-rel');
    const beforeEdit = await exportJson(page);
    const beforeEdge = beforeEdit.edges.find((e) => e.label === 'email_link');
    expect(beforeEdge).toBeTruthy();
    const sourceNode = beforeEdit.nodes.find((n) => n.id === beforeEdge.source);
    const targetNode = beforeEdit.nodes.find((n) => n.id === beforeEdge.target);
    const altSourceField = (sourceNode?.rows || []).find((r) => r.id !== beforeEdge.sourceCol);
    const targetField = (targetNode?.rows || []).find((r) => r.id === beforeEdge.targetCol) || (targetNode?.rows || [])[0];
    expect(altSourceField?.id).toBeTruthy();
    expect(targetField?.id).toBeTruthy();

    await page.locator('.edge-handle.route').first().dispatchEvent('contextmenu');
    await page.evaluate(() => document.querySelector('#ctx-edge-edit')?.click());
    await expect(page.locator('#edge-modal.active')).toBeVisible();
    await page.evaluate(({ sourceNodeId, sourceFieldId, targetNodeId, targetFieldId }) => {
      const sourceNodeEl = document.querySelector('#edge-source-node');
      const targetNodeEl = document.querySelector('#edge-target-node');
      const sourceFieldEl = document.querySelector('#edge-source-field');
      const targetFieldEl = document.querySelector('#edge-target-field');
      sourceNodeEl.value = sourceNodeId;
      sourceNodeEl.dispatchEvent(new Event('change', { bubbles: true }));
      targetNodeEl.value = targetNodeId;
      targetNodeEl.dispatchEvent(new Event('change', { bubbles: true }));
      sourceFieldEl.value = sourceFieldId;
      targetFieldEl.value = targetFieldId;
    }, {
      sourceNodeId: beforeEdge.source,
      sourceFieldId: altSourceField.id,
      targetNodeId: beforeEdge.target,
      targetFieldId: targetField.id
    });
    await page.click('#btn-save-edge');
    await expect(page.locator('#edge-modal.active')).toBeHidden();

    const exported = await exportJson(page);
    const edited = exported.edges.find((e) => e.label === 'email_link');
    expect(edited).toBeTruthy();
    expect(edited.sourceCol).toBeTruthy();
    expect(edited.targetCol).toBeTruthy();
    expect(edited.sourceCol).not.toBe(beforeEdge.sourceCol);
    await expect(page.locator('.edge-label', { hasText: 'email_link' })).toHaveCount(1);
  });

  test('@e2e erd multi-edge same target field remains valid and readable', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'erd');
    await tryLoadTemplate(page);

    await addNode(page, 'invoice');
    const invoiceNode = page.locator('.node.erd-node', { hasText: 'INVOICE' }).first();
    await invoiceNode.locator('[data-action="new-row"]').dispatchEvent('click');
    await page.fill('#field-name', 'customer_id');
    await page.fill('#field-type', 'bigint');
    await page.click('#btn-save-field');

    await selectOptionByContains(page, '#rel-source', 'INVOICE');
    await selectOptionByContains(page, '#rel-target', 'ORDER');
    await selectOptionByContains(page, '#rel-source-field', 'customer_id');
    await selectOptionByContains(page, '#rel-target-field', 'customer_id');
    await page.fill('#rel-label', 'invoice_order_customer');
    await page.click('#btn-add-rel');

    await selectOptionByContains(page, '#rel-source', 'CUSTOMER');
    await selectOptionByContains(page, '#rel-target', 'ORDER');
    await selectOptionByContains(page, '#rel-source-field', 'email');
    await selectOptionByContains(page, '#rel-target-field', 'customer_id');
    await page.fill('#rel-label', 'customer_order_customer');
    await page.click('#btn-add-rel');

    await expect(page.locator('.edge-label', { hasText: 'invoice_order_customer' })).toBeVisible();
    await expect(page.locator('.edge-label', { hasText: 'customer_order_customer' })).toBeVisible();

    const exported = await exportJson(page);
    const order = exported.nodes.find((n) => n.name === 'ORDER');
    const targetFieldId = (order.rows || []).find((r) => r.name === 'customer_id')?.id;
    expect(targetFieldId).toBeTruthy();
    const incomingSameField = exported.edges.filter((e) => e.target === order.id && e.targetCol === targetFieldId);
    expect(incomingSameField.length).toBeGreaterThanOrEqual(2);
  });

  test('@e2e erd styles and relations persist through JSON export/import', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'erd');
    await tryLoadTemplate(page);

    await selectOptionByContains(page, '#rel-source', 'CUSTOMER');
    await selectOptionByContains(page, '#rel-target', 'ORDER');
    await selectOptionByContains(page, '#rel-source-field', 'email');
    await selectOptionByContains(page, '#rel-target-field', 'customer_id');
    await page.fill('#rel-label', 'style_relation');
    await page.click('#btn-add-rel');

    const base = await exportJson(page);
    base.nodes[0].style = {
      ...(base.nodes[0].style || {}),
      fill: '#fff7ed',
      stroke: '#9a3412',
      headerFill: '#ea580c'
    };
    if (!base.edges.length) throw new Error('Expected at least one ERD relation for style persistence test.');
    base.edges[0].style = {
      ...(base.edges[0].style || {}),
      stroke: '#b91c1c',
      strokeWidth: 3
    };

    await importJson(page, base);
    const after = await exportJson(page);
    expect(String(after.nodes[0]?.style?.fill || '').toLowerCase()).toBe('#fff7ed');
    expect(String(after.edges[0]?.style?.stroke || '').toLowerCase()).toBe('#b91c1c');
    expect(canonicalizeRoundtrip(after)).toEqual(canonicalizeRoundtrip(base));
  });

  test('@e2e erd negative: invalid relation + empty field name validation', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'erd');
    await tryLoadTemplate(page);

    await page.locator('.node.erd-node').first().locator('[data-action="new-row"]').click();
    await page.fill('#field-name', '');
    await page.click('#btn-save-field');
    await expect(page.locator('#toasts .toast').last()).toContainText('zorunlu');
    await page.keyboard.press('Escape');

    await importJson(page, {
      id: 'invalid_erd',
      type: 'erd',
      name: 'Invalid ERD',
      metadata: {},
      nodes: [
        {
          id: 'n1',
          name: 'T1',
          schema: 'public',
          type: 'table',
          x: 120,
          y: 120,
          rows: [{ id: 'r1', name: 'id', type: 'bigint', isPk: true }]
        }
      ],
      edges: [
        {
          id: 'e1',
          source: 'n1',
          target: 'n1',
          sourceCol: 'r1',
          targetCol: 'r1',
          startCard: '1-req',
          endCard: 'N-opt',
          label: 'invalid-self',
          type: 'association'
        }
      ],
      groups: [],
      annotations: []
    });

    const issues = await validationText(page);
    expect(issues).toContain('ERD relation source and target cannot be the same table.');
  });
});
