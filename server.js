import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import os from 'os';
import fs from 'fs/promises';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || '0.0.0.0';
const publicDir = path.join(__dirname, 'public');
const dataDir = path.join(__dirname, 'data');
const usersFile = path.join(dataDir, 'users.json');

app.use(express.json({ limit: '2mb' }));
app.use(express.static(publicDir, {
  etag: true,
  maxAge: process.env.NODE_ENV === 'production' ? '1h' : 0,
}));

const geminiApiKey = process.env.GEMINI_API_KEY || '';
const isProd = String(process.env.NODE_ENV || '').toLowerCase() === 'production';
const isTestMode = String(process.env.TEST_MODE || '') === '1' && !isProd;
const AI_DIAGRAMS = {
  erd: {
    family: 'erd',
    defaultNodeType: 'table',
    instructions: 'Kurumsal veri mimari gibi davran. Sadece gecerli JSON don. ERD icin tablolar, rows alaninda kolonlar (type/isPk/isFk/isNn/isUq/isIdx/defaultVal) ve field-to-field edges uret. Kardinalite, label ve sourceCol/targetCol alanlarini doldur. Kullanici acikca istemedikce yeni kolon uretme.'
  },
  'data-dictionary': {
    family: 'tabular',
    defaultNodeType: 'table-meta',
    instructions: 'Data Dictionary uzmani gibi davran. Sadece gecerli JSON don. metadata.dictionary nesnesinde columns ve rows uret. Satirlarda table, field, type, description, pk, fk, uq, nn, idx, defaultVal alanlarini doldur.'
  },
  'data-lineage': {
    family: 'flow',
    defaultNodeType: 'dataset',
    instructions: 'Data Lineage uzmani gibi davran. Sadece gecerli JSON don. source-system, transform, datastore, consumer node tiplerini ve read/write/transform/consume edge tiplerini kullan. En az bir source -> transform -> datastore/consumer akisi kur.'
  },
  dfd: {
    family: 'flow',
    defaultNodeType: 'process',
    instructions: 'Sistem analisti gibi davran. Sadece gecerli JSON don. DFD node.type process|store|entity olsun. flow label ver.'
  },
  bpmn: {
    family: 'flow',
    defaultNodeType: 'activity',
    instructions: 'BPMN 2.0 modelleyici gibi davran. Sadece gecerli JSON don. node.type event|activity|gateway|pool|lane olabilir. edge.type sequence|message|association olabilir.'
  },
  'uml-class': {
    family: 'uml',
    defaultNodeType: 'class',
    instructions: 'UML Class uzmani gibi davran. node.type class|interface olabilir. edge.type association|inheritance|composition olabilir.'
  },
  'uml-usecase': {
    family: 'uml',
    defaultNodeType: 'usecase',
    instructions: 'UML Use Case uzmani gibi davran. node.type actor|usecase|boundary olabilir. edge.type association|include|extend olabilir.'
  },
  'uml-activity': {
    family: 'uml',
    defaultNodeType: 'activity',
    instructions: 'UML Activity uzmani gibi davran. node.type start|activity|decision|merge|fork|end olabilir. edge.type control-flow olabilir.'
  },
  'uml-sequence': {
    family: 'uml',
    defaultNodeType: 'lifeline',
    instructions: 'UML Sequence uzmani gibi davran. node.type lifeline|activation olabilir. edge.type sync|async|reply|self olabilir.'
  },
  'uml-state': {
    family: 'uml',
    defaultNodeType: 'state',
    instructions: 'UML State Machine uzmani gibi davran. node.type initial|state|final olabilir. edge.type transition olsun ve guard etiketi ekleyebilirsin.'
  },
  roadmap: {
    family: 'timeline',
    defaultNodeType: 'initiative',
    instructions: 'Product roadmap uzmani gibi davran. objective/theme/milestone/release node tipleri ile timeline modeli uret.'
  },
  'story-map': {
    family: 'map',
    defaultNodeType: 'story',
    instructions: 'User Story Map uzmani gibi davran. backbone/epic/story/release slicing node tipleri ile model uret.'
  },
  'impact-map': {
    family: 'tree',
    defaultNodeType: 'goal',
    instructions: 'Impact Map uzmani gibi davran. goal-actor-impact-deliverable zinciri kur.'
  },
  wbs: {
    family: 'tree',
    defaultNodeType: 'deliverable',
    instructions: 'WBS uzmani gibi davran. deliverable tabanli hiyerarsik kirilim uret.'
  },
  gantt: {
    family: 'timeline',
    defaultNodeType: 'task',
    instructions: 'Gantt uzmani gibi davran. task/milestone/phase node tipleri ve dependency edges uret.'
  },
  'pert-cpm': {
    family: 'flow',
    defaultNodeType: 'activity',
    instructions: 'PERT/CPM uzmani gibi davran. dependency graph ve kritik yol odakli model uret.'
  },
  'c4-context': {
    family: 'architecture',
    defaultNodeType: 'system',
    instructions: 'C4 Context uzmani gibi davran. person-system-dis-system relation modeli uret.'
  },
  'c4-container': {
    family: 'architecture',
    defaultNodeType: 'container',
    instructions: 'C4 Container uzmani gibi davran. container seviyesinde relation modeli uret.'
  },
  'c4-component': {
    family: 'architecture',
    defaultNodeType: 'component',
    instructions: 'C4 Component uzmani gibi davran. component seviyesinde dependency modeli uret.'
  },
  'c4-deployment': {
    family: 'architecture',
    defaultNodeType: 'node',
    instructions: 'C4 Deployment uzmani gibi davran. node-instance deployment relation modeli uret.'
  },
  'cloud-topology': {
    family: 'architecture',
    defaultNodeType: 'service',
    instructions: 'Cloud topology uzmani gibi davran. network/gateway/service/db/queue semantik node tipleriyle model uret.'
  },
  microservice: {
    family: 'architecture',
    defaultNodeType: 'service',
    instructions: 'Microservice architecture uzmani gibi davran. api gateway, service, db-per-service, event bus, queue ile model kur.'
  },
  'customer-journey': {
    family: 'cx',
    defaultNodeType: 'stage',
    instructions: 'Customer journey uzmani gibi davran. persona-stage-touchpoint-pain-opportunity modeli uret.'
  },
  'service-blueprint': {
    family: 'cx',
    defaultNodeType: 'action',
    instructions: 'Service blueprint uzmani gibi davran. customer action/frontstage/backstage/support katmanlariyla model uret.'
  },
  vsm: {
    family: 'flow',
    defaultNodeType: 'step',
    instructions: 'Value stream map uzmani gibi davran. process step, wait, cycle time, lead time odakli model uret.'
  },
  sipoc: {
    family: 'tabular',
    defaultNodeType: 'process',
    instructions: 'SIPOC uzmani gibi davran. supplier-input-process-output-customer modeli kur.'
  },
  uml: {
    family: 'uml',
    defaultNodeType: 'class',
    instructions: 'UML genel uzmani gibi davran. class odakli uygun model uret.'
  }
};

function normalizeEmail(value = '') {
  return String(value || '').trim().toLowerCase();
}

function isValidEmail(value = '') {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim());
}

async function readUsers() {
  try {
    const raw = await fs.readFile(usersFile, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    if (error?.code === 'ENOENT') return [];
    throw error;
  }
}

async function writeUsers(users) {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(usersFile, JSON.stringify(users, null, 2), 'utf8');
}

function getLanUrls(portNumber) {
  const interfaces = os.networkInterfaces();
  const urls = [];
  Object.values(interfaces).forEach((items) => {
    (items || []).forEach((item) => {
      if (!item || item.internal || item.family !== 'IPv4') return;
      urls.push(`http://${item.address}:${portNumber}`);
    });
  });
  return urls;
}

function toPascalCase(input = '') {
  return String(input)
    .replace(/[_-]+/g, ' ')
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join('');
}

function makeMockResponse(diagramType, prompt) {
  const kind = String(diagramType || '').toLowerCase();
  if (kind === 'dfd' || kind === 'bpmn') {
    return {
      nodes: [
        kind === 'bpmn'
          ? { name: 'Start Event', type: 'event', details: 'Surec baslangici' }
          : { name: 'Musteri', type: 'entity', details: 'Dis varlik' },
        kind === 'bpmn'
          ? { name: 'Basvuru Degerlendirme', type: 'activity', details: `Istek: ${prompt}` }
          : { name: 'Siparis Servisi', type: 'process', details: `Istek: ${prompt}` },
        kind === 'bpmn'
          ? { name: 'Onay Gateway', type: 'gateway', details: 'Karar noktasi' }
          : { name: 'Siparis Deposu', type: 'store', details: 'Veri deposu' }
      ],
      edges: [
        kind === 'bpmn'
          ? { source: 'Start Event', target: 'Basvuru Degerlendirme', label: 'sequence', type: 'sequence' }
          : { source: 'Musteri', target: 'Siparis Servisi', label: 'siparis gonderir', type: 'association' },
        kind === 'bpmn'
          ? { source: 'Basvuru Degerlendirme', target: 'Onay Gateway', label: 'decision', type: 'sequence' }
          : { source: 'Siparis Servisi', target: 'Siparis Deposu', label: 'siparisi kaydeder', type: 'association' }
      ]
    };
  }

  if (kind.startsWith('uml-') || kind === 'uml') {
    const umlKind = kind;
    if (umlKind === 'uml-usecase') {
      return {
        nodes: [
          { name: 'Kullanici', type: 'actor', details: '' },
          { name: 'Girisi Yap', type: 'usecase', details: '' },
          { name: 'Sistem', type: 'boundary', details: '' }
        ],
        edges: [
          { source: 'Kullanici', target: 'Girisi Yap', label: 'association', type: 'association' },
          { source: 'Sistem', target: 'Girisi Yap', label: 'contains', type: 'association' }
        ]
      };
    }
    return {
      nodes: [
        { name: 'OrderService', type: 'class', details: '+ createOrder()\n+ cancelOrder()' },
        { name: 'PaymentGateway', type: 'interface', details: '+ authorize()\n+ capture()' }
      ],
      edges: [
        { source: 'OrderService', target: 'PaymentGateway', label: 'uses', type: 'association' }
      ]
    };
  }

  if (kind === 'data-dictionary') {
    return {
      metadata: {
        dictionary: {
          columns: ['table', 'field', 'type', 'description', 'pk', 'fk', 'uq', 'nn', 'idx', 'defaultVal'],
          rows: [
            { table: 'customer', field: 'customer_id', type: 'bigint', description: 'Musteri benzersiz anahtari', pk: 'Y', fk: '', uq: 'Y', nn: 'Y', idx: 'Y', defaultVal: '' },
            { table: 'customer', field: 'email', type: 'varchar(200)', description: 'Musteri e-posta adresi', pk: '', fk: '', uq: 'Y', nn: 'Y', idx: 'Y', defaultVal: '' },
            { table: 'order', field: 'customer_id', type: 'bigint', description: 'Siparisin bagli oldugu musteri', pk: '', fk: 'Y', uq: '', nn: 'Y', idx: 'Y', defaultVal: '' }
          ]
        }
      },
      nodes: []
    };
  }

  if (kind === 'data-lineage') {
    return {
      nodes: [
        { name: 'CRM', type: 'source-system', details: 'OLTP kaynak sistem' },
        { name: 'ETL Job', type: 'transform', details: 'Gunluk donusum isi' },
        { name: 'DWH', type: 'datastore', details: 'Kurumsal veri ambarı' },
        { name: 'BI Dashboard', type: 'consumer', details: 'Raporlama katmani' }
      ],
      edges: [
        { source: 'CRM', target: 'ETL Job', type: 'read', label: 'extract' },
        { source: 'ETL Job', target: 'DWH', type: 'write', label: 'load curated' },
        { source: 'DWH', target: 'BI Dashboard', type: 'consume', label: 'consume' }
      ]
    };
  }

  return {
    nodes: [
      {
        name: 'CUSTOMER',
        schema: 'public',
        rows: [
          { name: 'customer_id', type: 'bigint', isPk: true, isNn: true },
          { name: 'full_name', type: 'varchar(200)', isNn: true },
          { name: 'email', type: 'varchar(200)', isUq: true }
        ]
      },
      {
        name: 'ORDER',
        schema: 'public',
        rows: [
          { name: 'order_id', type: 'bigint', isPk: true, isNn: true },
          { name: 'customer_id', type: 'bigint', isFk: true, isNn: true },
          { name: 'order_date', type: 'timestamp', defaultVal: 'CURRENT_TIMESTAMP' }
        ]
      }
    ],
    edges: [
      {
        source: 'CUSTOMER',
        sourceCol: 'customer_id',
        target: 'ORDER',
        targetCol: 'customer_id',
        startCard: '1-req',
        endCard: 'N-req',
        label: toPascalCase(prompt).slice(0, 30) || 'iliski'
      }
    ]
  };
}

function cleanAIJson(raw) {
  if (raw && typeof raw === 'object') return raw;
  const text = String(raw || '').trim();
  if (!text) throw new Error('AI bos yanit dondurdu.');
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : text;
  const start = candidate.indexOf('{');
  const end = candidate.lastIndexOf('}');
  if (start === -1 || end === -1 || end < start) {
    throw new Error('AI gecerli JSON dondurmedi.');
  }
  return JSON.parse(candidate.slice(start, end + 1));
}

function normalizeAIResult(result, { family, defaultNodeType }) {
  const nodes = Array.isArray(result?.nodes) ? result.nodes : [];
  const edges = Array.isArray(result?.edges) ? result.edges : [];
  const operations = (result?.operations && typeof result.operations === 'object') ? result.operations : {};

  const cleanNodes = nodes
    .filter((n) => n && typeof n === 'object' && n.name)
    .map((n) => {
      if (family === 'erd') {
        return {
          name: String(n.name).toUpperCase(),
          schema: n.schema ? String(n.schema) : 'public',
          rows: Array.isArray(n.rows)
            ? n.rows
                .filter((r) => r && r.name)
                .map((r) => ({
                  name: String(r.name),
                  type: String(r.type || 'varchar(255)'),
                  isPk: Boolean(r.isPk),
                  isFk: Boolean(r.isFk),
                  isNn: Boolean(r.isNn),
                  isUq: Boolean(r.isUq),
                  defaultVal: r.defaultVal ? String(r.defaultVal) : ''
                }))
            : []
        };
      }

      return {
        name: String(n.name),
        type: String(n.type || defaultNodeType || 'process'),
        details: String(n.details || '')
      };
    });

  const cleanEdges = edges
    .filter((e) => e && e.source && e.target)
    .map((e) => ({
      source: String(e.source),
      target: String(e.target),
      sourceCol: e.sourceCol ? String(e.sourceCol) : '',
      targetCol: e.targetCol ? String(e.targetCol) : '',
      startCard: String(e.startCard || '1-req'),
      endCard: String(e.endCard || 'N-opt'),
      label: e.label ? String(e.label) : '',
      type: e.type ? String(e.type) : 'association'
    }));

  const cleanOperations = {
    clearAll: Boolean(operations.clearAll),
    deleteNodes: Array.isArray(operations.deleteNodes)
      ? operations.deleteNodes.map((item) => String(item || '').trim()).filter(Boolean)
      : [],
    deleteRows: Array.isArray(operations.deleteRows)
      ? operations.deleteRows
          .filter((item) => item && typeof item === 'object')
          .map((item) => ({
            table: String(item.table || '').trim(),
            row: String(item.row || '').trim()
          }))
          .filter((item) => item.table && item.row)
      : [],
    deleteEdges: Array.isArray(operations.deleteEdges)
      ? operations.deleteEdges
          .filter((item) => item && typeof item === 'object')
          .map((item) => ({
            source: item.source ? String(item.source) : '',
            target: item.target ? String(item.target) : '',
            sourceCol: item.sourceCol ? String(item.sourceCol) : '',
            targetCol: item.targetCol ? String(item.targetCol) : '',
            label: item.label ? String(item.label) : '',
            type: item.type ? String(item.type) : ''
          }))
      : []
  };

  const metadata = (result?.metadata && typeof result.metadata === 'object') ? result.metadata : {};
  if (family === 'tabular') {
    const dictionary = (result?.dictionary && typeof result.dictionary === 'object')
      ? result.dictionary
      : (metadata.dictionary && typeof metadata.dictionary === 'object' ? metadata.dictionary : null);
    if (dictionary) {
      metadata.dictionary = {
        columns: Array.isArray(dictionary.columns) ? dictionary.columns.map((col) => String(col || '').trim()).filter(Boolean) : [],
        rows: Array.isArray(dictionary.rows) ? dictionary.rows : []
      };
    }
  }

  return { nodes: cleanNodes, edges: cleanEdges, operations: cleanOperations, metadata };
}

function hasDeleteIntent(text) {
  const s = String(text || '').toLowerCase();
  return /(sil|kaldir|kaldır|remove|delete|drop)/i.test(s);
}

function augmentDeleteOperations(normalized, { prompt, currentState, family }) {
  if (!hasDeleteIntent(prompt)) return normalized;
  const ops = normalized?.operations && typeof normalized.operations === 'object'
    ? normalized.operations
    : { clearAll: false, deleteNodes: [], deleteRows: [], deleteEdges: [] };

  const stateNodes = Array.isArray(currentState?.nodes) ? currentState.nodes : [];
  if (!stateNodes.length) {
    return { ...normalized, operations: ops };
  }

  const incomingNodes = Array.isArray(normalized?.nodes) ? normalized.nodes : [];
  const toKey = (v) => String(v || '').trim().toUpperCase();
  const stateByName = new Map(stateNodes.filter((n) => n?.name).map((n) => [toKey(n.name), n]));
  const incomingByName = new Map(incomingNodes.filter((n) => n?.name).map((n) => [toKey(n.name), n]));

  if (!ops.clearAll) {
    const extraDeleteNodes = [...stateByName.keys()].filter((name) => !incomingByName.has(name));
    if (extraDeleteNodes.length) {
      const merged = new Set([...(ops.deleteNodes || []).map((n) => toKey(n)), ...extraDeleteNodes]);
      ops.deleteNodes = [...merged];
    }
  }

  if (family === 'erd') {
    const rowOps = Array.isArray(ops.deleteRows) ? ops.deleteRows.slice() : [];
    incomingByName.forEach((incomingNode, nodeName) => {
      const stateNode = stateByName.get(nodeName);
      if (!stateNode) return;
      const incomingRows = Array.isArray(incomingNode?.rows) ? incomingNode.rows : [];
      const stateRows = Array.isArray(stateNode?.rows) ? stateNode.rows : [];
      if (!incomingRows.length || !stateRows.length) return;
      const incomingRowSet = new Set(incomingRows.filter((r) => r?.name).map((r) => String(r.name).trim().toLowerCase()));
      stateRows.forEach((row) => {
        const rowName = String(row?.name || '').trim();
        if (!rowName) return;
        if (!incomingRowSet.has(rowName.toLowerCase())) {
          rowOps.push({ table: incomingNode.name || stateNode.name, row: rowName });
        }
      });
    });

    const uniqRowOps = new Map();
    rowOps.forEach((item) => {
      const table = String(item?.table || '').trim();
      const row = String(item?.row || '').trim();
      if (!table || !row) return;
      uniqRowOps.set(`${table.toUpperCase()}|${row.toLowerCase()}`, { table, row });
    });
    ops.deleteRows = [...uniqRowOps.values()];
  }

  return { ...normalized, operations: ops };
}

async function callGemini({ modelInstructions, userPrompt }) {
  const model = process.env.GEMINI_MODEL || 'gemini-1.5-flash';
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(geminiApiKey)}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'content-type': 'application/json'
    },
    body: JSON.stringify({
      contents: [
        {
          role: 'user',
          parts: [{ text: userPrompt }]
        }
      ],
      systemInstruction: {
        parts: [{ text: modelInstructions }]
      },
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.2
      }
    })
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const apiError = payload?.error?.message || payload?.error?.status || `Gemini API hata verdi (${response.status})`;
    throw new Error(apiError);
  }

  const text = payload?.candidates?.[0]?.content?.parts
    ?.filter((part) => typeof part?.text === 'string')
    .map((part) => part.text)
    .join('\n')
    .trim() || '';

  return text;
}

app.get('/health', (_req, res) => {
  res.json({ ok: true, aiConfigured: Boolean(geminiApiKey) });
});
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, aiConfigured: Boolean(geminiApiKey) });
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const email = normalizeEmail(req.body?.email);
    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Gecerli bir e-posta girin.' });
    }

    const users = await readUsers();
    const exists = users.some((user) => normalizeEmail(user.email) === email);
    if (exists) {
      return res.status(409).json({ error: 'Bu e-posta zaten kayitli.' });
    }

    const user = {
      id: `usr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
      email,
      createdAt: new Date().toISOString()
    };
    users.push(user);
    await writeUsers(users);

    return res.json({ ok: true, user });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Kayit islemi basarisiz oldu.' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const email = normalizeEmail(req.body?.email);
    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Gecerli bir e-posta girin.' });
    }

    const users = await readUsers();
    const user = users.find((item) => normalizeEmail(item.email) === email);
    if (!user) {
      return res.status(404).json({ error: 'Bu e-posta ile kayit bulunamadi.' });
    }

    return res.json({ ok: true, user });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Giris islemi basarisiz oldu.' });
  }
});

app.post('/api/generate', async (req, res) => {
  try {
    const { prompt, sysType, diagramType, currentState } = req.body || {};
    const requestedType = String(diagramType || sysType || '').trim().toLowerCase();
    const adapter = AI_DIAGRAMS[requestedType] || AI_DIAGRAMS[String(sysType || '').trim().toLowerCase()];
    const family = adapter?.family || null;

    if (!prompt || !String(prompt).trim()) {
      return res.status(400).json({ error: 'Prompt zorunlu.' });
    }
    if (!adapter || !family) {
      return res.status(400).json({ error: 'Gecersiz sysType.' });
    }

    if (String(process.env.TEST_MODE || '') === '1' && isProd) {
      return res.status(403).json({ error: 'TEST_MODE production ortaminda kullanilamaz.' });
    }

    if (isTestMode) {
      const mock = makeMockResponse(requestedType || family, String(prompt));
      const normalized = normalizeAIResult(mock, { family, defaultNodeType: adapter.defaultNodeType });
      return res.json({ ...normalized, __mock: true, __mode: 'test' });
    }

    if (!geminiApiKey) {
      if (String(process.env.ALLOW_AI_MOCK).toLowerCase() === 'true' && !isProd) {
        const mock = makeMockResponse(requestedType || family, String(prompt));
        const normalized = normalizeAIResult(mock, { family, defaultNodeType: adapter.defaultNodeType });
        return res.json({ ...normalized, __mock: true, __mode: 'allow_ai_mock' });
      }
      return res.status(503).json({ error: 'AI servisi yapilandirilmamis. GEMINI_API_KEY ekleyin.' });
    }

    const modeInstructions = adapter.instructions;

    const stateText = JSON.stringify(currentState || { nodes: [], edges: [] });
    const instructions = `${modeInstructions}\nMevcut state verildiyse yeni tasarimi bunun uzerine ekleme veya guncelleme icin optimize et. Acikca soylenmedikce mevcut nesneleri silme. Kullanici silme emri verirse bunu mutlaka operations alaninda acikca belirt. Sadece gecerli JSON dondur.`;
    const userPrompt = `json yanit uret. sadece json dondur. Kullanici istegi:\n${String(prompt)}\n\nMevcut state json:\n${stateText}`;

    const rawText = await callGemini({ modelInstructions: instructions, userPrompt });
    const parsed = cleanAIJson(rawText);
    const normalized = normalizeAIResult(parsed, { family, defaultNodeType: adapter.defaultNodeType });
    const finalResult = augmentDeleteOperations(normalized, { prompt, currentState, family });

    return res.json(finalResult);
  } catch (error) {
    console.error(error);
    const message = error?.message || 'AI istegi basarisiz oldu.';
    return res.status(500).json({ error: message });
  }
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

app.listen(port, host, () => {
  console.log(`Data Architect Studio Pro running on http://localhost:${port}`);
  if (host === '0.0.0.0') {
    const urls = getLanUrls(port);
    urls.forEach((url) => console.log(`LAN access: ${url}`));
  }
});
