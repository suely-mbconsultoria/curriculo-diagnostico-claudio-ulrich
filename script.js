/* ============================================================
   CURRÍCULO DIAGNÓSTICO – PROJETO CEO | MB Consultoria
   script.js — lógica de steps, salvamento local, revisão
                e envio real para Google Apps Script
   ============================================================ */

'use strict';

// ─── URL do Web App (Google Apps Script) ─────────────────────
// Ponto único de configuração: altere aqui se a URL mudar.

const WEB_APP_URL =
  'https://script.google.com/macros/s/' +
  'AKfycbybZESxhstvDi40b-UiQn9HdEQrQkgvZgXO9vrg5_TKUvrB3OcIiQnRbm2M0Zlp320/exec';


// ─── Definição das etapas ────────────────────────────────────

const STEPS = [
  {
    id: 'identidade',
    title: 'Identidade e Posicionamento',
    description: 'Apresente quem você é hoje e quem quer ser como CEO.',
    fields: [
      { id: 'nome_completo',    label: 'Nome completo e idade',                   type: 'text' },
      { id: 'cargo_atual',      label: 'Cargo atual e empresa',                   type: 'text' },
      { id: 'tempo_diretoria',  label: 'Há quanto tempo está no nível de diretoria', type: 'text',
        hint: 'Ex.: 4 anos como Diretor Comercial + 2 anos como Diretor Geral' },
      { id: 'frase_hoje',       label: 'Como você se define profissionalmente hoje (em uma frase)', type: 'text' },
      { id: 'frase_ceo',        label: 'Como quer ser reconhecido como CEO (em uma frase)',        type: 'text' },
    ]
  },
  {
    id: 'formacao',
    title: 'Formação Acadêmica',
    description: 'Liste sua trajetória de formação, da graduação às certificações ativas.',
    fields: [
      { id: 'graduacao',        label: 'Graduação (instituição, ano, área)',       type: 'text' },
      { id: 'pos_graduacao',    label: 'Pós-graduação, MBA, mestrado ou doutorado (instituição, país, ano)', type: 'textarea',
        hint: 'Liste todos os títulos, um por linha' },
      { id: 'cursos_exec',      label: 'Cursos executivos e de curta duração relevantes', type: 'textarea',
        hint: 'Nacionais e internacionais, com carga horária e instituição quando possível' },
      { id: 'certificacoes',    label: 'Certificações profissionais ativas',       type: 'textarea' },
      { id: 'idiomas',          label: 'Idiomas',                                  type: 'textarea',
        hint: 'Especifique o nível real de uso profissional (leitura, escrita, conversação fluente, negociação), não autodeclarado' },
    ]
  },
  {
    id: 'trajetoria',
    title: 'Trajetória Profissional Completa',
    description: 'Para cada posição, responda todos os itens. Não resuma — a profundidade das respostas é o insumo do diagnóstico.',
    type: 'repeater',
    repeaterLabel: 'Experiência profissional',
    repeaterButton: '+ Adicionar experiência profissional',
    fields: [
      { id: 'empresa',          label: 'Empresa, setor e porte',                  type: 'text',
        hint: 'Faturamento aproximado e número de funcionários' },
      { id: 'cargo_periodo',    label: 'Cargo e período',                          type: 'text',
        hint: 'Mês/ano de entrada e saída' },
      { id: 'reporte',          label: 'Estrutura de reporte',                     type: 'textarea',
        hint: 'A quem você reportava / quem reportava a você' },
      { id: 'tamanho_equipe',   label: 'Tamanho da equipe sob sua gestão',         type: 'text',
        hint: 'Direta e indireta' },
      { id: 'orcamento',        label: 'Orçamento sob sua responsabilidade',       type: 'text' },
      { id: 'entregas',         label: 'Principais entregas e resultados com números', type: 'textarea', tall: true,
        hint: 'Use o formato: O quê → Como → Resultado' },
      { id: 'decisoes',         label: 'Decisões mais relevantes que tomou nessa posição', type: 'textarea' },
      { id: 'motivo_saida',     label: 'Por que saiu',                             type: 'textarea' },
    ]
  },
  {
    id: 'escopo',
    title: 'Escopo de Gestão Atual',
    description: 'Retrato atual do seu escopo de gestão e responsabilidades financeiras.',
    fields: [
      { id: 'pessoas_gestao',   label: 'Quantas pessoas você gerencia direta e indiretamente', type: 'text' },
      { id: 'areas_comando',    label: 'Quais áreas funcionais estão sob seu comando',         type: 'textarea' },
      { id: 'orcamento_anual',  label: 'Orçamento anual que você gerencia',                    type: 'text' },
      { id: 'impacto_fin',      label: 'Impacto financeiro direto das suas decisões',          type: 'textarea',
        hint: 'Receita, custo, margem gerada ou impactada' },
      { id: 'pl_proprio',       label: 'Tem P&L próprio?',                                     type: 'text',
        hint: 'Parcial ou total — descreva o escopo' },
      { id: 'conselho',         label: 'Relacionamento com conselho ou acionistas',            type: 'textarea',
        hint: 'Com que frequência e em qual formato esse relacionamento ocorre' },
    ]
  },
  {
    id: 'realizacoes',
    title: 'Resultados e Realizações Comprovadas',
    description: 'Liste seus 5 a 10 maiores resultados de carreira com contexto, ação e impacto mensurável.',
    type: 'repeater',
    repeaterLabel: 'Realização',
    repeaterButton: '+ Adicionar realização',
    fields: [
      { id: 'contexto',         label: 'Contexto (situação antes da sua atuação)', type: 'textarea' },
      { id: 'o_que_fez',        label: 'O que você fez especificamente',           type: 'textarea' },
      { id: 'resultado',        label: 'Resultado gerado',                          type: 'textarea',
        hint: 'Números, prazos, impacto — seja preciso' },
      { id: 'reconhecimento',   label: 'Reconhecimento externo gerado',             type: 'textarea',
        hint: 'Promoção, prêmio, destaque de mercado, etc.' },
    ]
  },
  {
    id: 'criticas',
    title: 'Experiência em Situações Críticas',
    description: 'Estas situações são diferenciadoras para o nível de CEO. A ausência delas também é um dado estratégico importante.',
    fields: [
      { id: 'crise',            label: 'Já passou por crise empresarial grave? Descreva como atuou', type: 'textarea', tall: true },
      { id: 'reestruturacao',   label: 'Já fez reestruturação de empresa ou área? Descreva',         type: 'textarea', tall: true },
      { id: 'fusao',            label: 'Já liderou fusão, aquisição ou integração? Descreva',        type: 'textarea', tall: true },
      { id: 'turnaround',       label: 'Já conduziu processo de turnaround? Descreva',               type: 'textarea', tall: true },
      { id: 'demissao_massa',   label: 'Já foi responsável por demissão em massa ou corte profundo de custo? Descreva', type: 'textarea', tall: true },
      { id: 'expansao',         label: 'Já liderou expansão para novo mercado ou novo país? Descreva', type: 'textarea', tall: true },
    ]
  },
  {
    id: 'lideranca',
    title: 'Competências de Liderança',
    description: 'Autoavaliação honesta do seu perfil como líder, com exemplos concretos.',
    fields: [
      { id: 'estilo_lideranca', label: 'Como você descreve seu estilo de liderança',  type: 'textarea', tall: true,
        hint: 'Inclua exemplos concretos que ilustrem esse estilo' },
      { id: 'pontos_fortes',    label: 'Seus pontos fortes como líder',               type: 'textarea' },
      { id: 'limitacoes',       label: 'Suas limitações reconhecidas como líder',     type: 'textarea' },
      { id: 'feedback_360',     label: 'Já recebeu feedback 360°? Quais padrões foram identificados', type: 'textarea' },
      { id: 'eq_multicultural', label: 'Já liderou equipes multiculturais ou geograficamente distribuídas', type: 'textarea' },
      { id: 'conflito',         label: 'Como lida com conflito entre pares ou com superiores',     type: 'textarea',
        hint: 'Dê exemplos reais' },
      { id: 'sucessao',         label: 'Tem casos de sucessão bem-sucedida que você liderou?',     type: 'textarea' },
    ]
  },
  {
    id: 'estrategia',
    title: 'Visão Estratégica e de Negócios',
    description: 'Avalie sua participação e domínio em decisões estratégicas de alto nível.',
    fields: [
      { id: 'decisoes_estrateg', label: 'Participou de decisões estratégicas de alto nível? Quais', type: 'textarea', tall: true },
      { id: 'plano_estrateg',    label: 'Já elaborou ou co-elaborou planejamento estratégico corporativo', type: 'textarea' },
      { id: 'dominio_negocio',   label: 'Como avalia seu domínio sobre o negócio como um todo',   type: 'textarea',
        hint: 'Financeiro, comercial, operacional, gente — seja específico sobre onde é mais e menos forte' },
      { id: 'apresent_conselho', label: 'Já apresentou estratégia para conselho ou acionistas?',  type: 'textarea',
        hint: 'Em qual formato e com qual frequência' },
      { id: 'leitura_mercado',   label: 'Como avalia sua capacidade de leitura de mercado, concorrência e cenário macro', type: 'textarea' },
    ]
  },
  {
    id: 'financeiro',
    title: 'Gestão Financeira',
    description: 'CEOs são cobrados por resultado financeiro. A lacuna neste bloco é um risco real para a candidatura.',
    fields: [
      { id: 'financeiro_nivel',  label: 'Domínio de balanço, DRE e fluxo de caixa',              type: 'range',
        hint: 'Autoavalie de 1 a 10' },
      { id: 'financeiro_justif', label: 'Justifique a autoavaliação acima',                       type: 'textarea' },
      { id: 'pl_completo',       label: 'Já teve responsabilidade por resultado financeiro completo (P&L)', type: 'textarea' },
      { id: 'captacao',          label: 'Já participou de captação, negociação com bancos ou investidores', type: 'textarea' },
      { id: 'valuation',         label: 'Tem noção de valuation, capital de giro e estrutura de capital', type: 'textarea',
        hint: 'Descreva o nível de familiaridade com exemplos práticos, se possível' },
    ]
  },
  {
    id: 'governanca',
    title: 'Governança e Relacionamento Institucional',
    description: 'Experiência com conselhos, órgãos reguladores e estruturas de governança.',
    fields: [
      { id: 'conselho_adm',      label: 'Já se relacionou com conselho de administração?',       type: 'textarea',
        hint: 'Em qual papel: executivo, conselheiro, apresentador' },
      { id: 'cert_governanca',   label: 'Tem certificação em governança (IBGC ou similar)',       type: 'text' },
      { id: 'reguladores',       label: 'Já se relacionou com órgãos reguladores, governo ou associações setoriais', type: 'textarea' },
      { id: 'investidores',      label: 'Tem experiência com investidores, fundos ou acionistas', type: 'textarea' },
      { id: 'comites',           label: 'Já participou de comitês de auditoria, risco ou estratégia', type: 'textarea' },
    ]
  },
  {
    id: 'presenca',
    title: 'Presença Executiva e Reputação de Mercado',
    description: 'Como você é percebido externamente e qual sua visibilidade no mercado.',
    fields: [
      { id: 'reconhecimento_setor', label: 'Como você é reconhecido no setor em que atua',       type: 'textarea' },
      { id: 'publicacoes',          label: 'Palestras, publicações, artigos ou participação em eventos como referência', type: 'textarea' },
      { id: 'perfil_publico',       label: 'Perfil público ativo (LinkedIn, mídia especializada)', type: 'textarea',
        hint: 'Descreva a relevância e alcance da sua presença digital profissional' },
      { id: 'conselhos',            label: 'Membro de conselhos, associações ou entidades de classe', type: 'textarea' },
      { id: 'rede_relacionamento',  label: 'Como avalia sua rede de relacionamento',              type: 'textarea',
        hint: 'Profundidade e amplitude — dê exemplos concretos de quem está na sua rede e como você acessa essas conexões' },
    ]
  },
  {
    id: 'autoavaliacao',
    title: 'Autoavaliação para o Cargo de CEO',
    description: 'Reflexão honesta sobre motivação, preparo e brechas para o cargo.',
    fields: [
      { id: 'por_que_ceo',     label: 'Por que você quer ser CEO',                               type: 'textarea', tall: true },
      { id: 'tipo_empresa',    label: 'Em que tipo de empresa você se imagina como CEO',          type: 'textarea',
        hint: 'Porte, setor, estágio (startup, empresa familiar, corporação, etc.)' },
      { id: 'ceo_admirado',    label: 'Qual CEO você admira e por quê',                          type: 'textarea' },
      { id: 'o_que_falta',     label: 'O que você acredita que ainda falta para estar pronto',   type: 'textarea', tall: true },
      { id: 'medos',           label: 'Seus medos ou inseguranças em relação ao cargo',          type: 'textarea' },
      { id: 'prazo',           label: 'Prazo que você estipula para chegar lá',                  type: 'text',
        hint: 'Ex.: 2 anos, 3 a 5 anos, já estou pronto' },
    ]
  },
  {
    id: 'complementares',
    title: 'Dados Complementares',
    description: 'Informações adicionais para contextualização do projeto.',
    fields: [
      { id: 'relocacao',        label: 'Disponibilidade para relocação',             type: 'textarea',
        hint: 'Nacional e/ou internacional — especifique restrições' },
      { id: 'pretensao',        label: 'Pretensão de remuneração para o cargo de CEO', type: 'text' },
      { id: 'restricoes',       label: 'Restrições setoriais',                       type: 'textarea',
        hint: 'Setores em que não atuaria e por quê' },
      { id: 'exp_internacional', label: 'Experiência internacional',                  type: 'textarea',
        hint: 'Vivência, projetos, viagens de negócios frequentes' },
      { id: 'sociedade',         label: 'Participação societária em alguma empresa',  type: 'textarea' },
    ]
  },
];


// ─── Estado da aplicação ─────────────────────────────────────

let currentStep = 0;
const formData  = {};   // { stepId: { fieldId: value } | [{ fieldId: value }, ...] }
let saveTimer   = null;


// ─── Inicialização ───────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  loadFromStorage();
  initConsent();
  buildNavList();
  buildSteps();
  renderNavList();
  updateProgress();
  updateNavButtons();
});

function initConsent() {
  const check = document.getElementById('consent-check');
  const btn   = document.getElementById('btn-start');
  check.addEventListener('change', () => { btn.disabled = !check.checked; });
  btn.addEventListener('click', startForm);
}

function startForm() {
  showScreen('form');
  goToStep(0);
}


// ─── Navegação ───────────────────────────────────────────────

function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + name).classList.add('active');
}

function navigate(dir) {
  if (dir === 1 && currentStep === STEPS.length - 1) {
    showReview();
    return;
  }
  const next = Math.max(0, Math.min(STEPS.length - 1, currentStep + dir));
  goToStep(next);
}

function goToStep(idx) {
  currentStep = idx;
  document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
  document.getElementById('step-' + STEPS[idx].id)?.classList.add('active');
  renderNavList();
  updateProgress();
  updateNavButtons();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateNavButtons() {
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  btnPrev.style.display = currentStep === 0 ? 'none' : 'inline-flex';
  btnNext.textContent = currentStep === STEPS.length - 1
    ? 'Revisar e Finalizar ✓'
    : 'Próximo →';
}

function updateProgress() {
  const pct = Math.round(((currentStep + 1) / STEPS.length) * 100);
  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('progress-label').textContent = pct + '% concluído';
}

function renderNavList() {
  const ul = document.getElementById('nav-list');
  ul.innerHTML = '';
  STEPS.forEach((step, i) => {
    const li = document.createElement('li');
    li.className = 'nav-item' +
      (i === currentStep ? ' active' : '') +
      (i < currentStep  ? ' done'   : '');
    li.innerHTML = `<span class="nav-step-num">${String(i + 1).padStart(2, '0')}</span>${step.title}`;
    li.addEventListener('click', () => goToStep(i));
    ul.appendChild(li);
  });
}


// ─── Construção dos steps ────────────────────────────────────

function buildNavList() { /* renderNavList cuida disso */ }

function buildSteps() {
  const container = document.getElementById('steps-container');
  STEPS.forEach((step, idx) => {
    const div = document.createElement('div');
    div.id        = 'step-' + step.id;
    div.className = 'step';

    div.innerHTML = `
      <div class="step-header">
        <div class="step-eyebrow">Bloco ${idx + 1} de ${STEPS.length}</div>
        <h2 class="step-title">${step.title}</h2>
        <p class="step-description">${step.description}</p>
      </div>
    `;

    if (step.type === 'repeater') {
      div.appendChild(buildRepeaterSection(step));
    } else {
      const fieldGroup = document.createElement('div');
      fieldGroup.className = 'field-group';
      step.fields.forEach(f => fieldGroup.appendChild(buildField(step.id, null, f)));
      div.appendChild(fieldGroup);
    }

    container.appendChild(div);
  });
}

function buildField(stepId, repeaterIdx, field) {
  const wrap = document.createElement('div');
  wrap.className = 'field';

  const labelEl = document.createElement('label');
  labelEl.textContent = field.label;
  wrap.appendChild(labelEl);

  if (field.hint) {
    const hint = document.createElement('span');
    hint.className = 'hint';
    hint.textContent = field.hint;
    wrap.appendChild(hint);
  }

  let input;
  const storageKey = repeaterIdx !== null
    ? `${stepId}[${repeaterIdx}].${field.id}`
    : `${stepId}.${field.id}`;

  if (field.type === 'range') {
    const rangeRow = document.createElement('div');
    rangeRow.className = 'range-row';

    input = document.createElement('input');
    input.type  = 'range';
    input.min   = 1;
    input.max   = 10;
    input.value = getFieldValue(stepId, repeaterIdx, field.id) || 5;

    const valueDisplay = document.createElement('span');
    valueDisplay.className    = 'range-value';
    valueDisplay.textContent  = input.value;

    input.addEventListener('input', () => {
      valueDisplay.textContent = input.value;
      saveField(stepId, repeaterIdx, field.id, input.value);
      scheduleSave();
    });

    rangeRow.appendChild(input);
    rangeRow.appendChild(valueDisplay);
    wrap.appendChild(rangeRow);

    const labels = document.createElement('div');
    labels.className = 'range-labels';
    labels.innerHTML = '<span>1 – Nenhum domínio</span><span>10 – Domínio pleno</span>';
    wrap.appendChild(labels);
    return wrap;

  } else if (field.type === 'textarea') {
    input = document.createElement('textarea');
    if (field.tall) input.classList.add('tall');
  } else {
    input = document.createElement('input');
    input.type = 'text';
  }

  input.value = getFieldValue(stepId, repeaterIdx, field.id) || '';
  input.setAttribute('data-key', storageKey);

  input.addEventListener('input', () => {
    saveField(stepId, repeaterIdx, field.id, input.value);
    scheduleSave();
  });

  wrap.appendChild(input);
  return wrap;
}


// ─── Repeater ────────────────────────────────────────────────

function buildRepeaterSection(step) {
  const container = document.createElement('div');
  container.id = `repeater-${step.id}`;

  if (!formData[step.id] || !Array.isArray(formData[step.id])) {
    formData[step.id] = [{}];
  }

  formData[step.id].forEach((_, idx) => {
    container.appendChild(buildRepeaterBlock(step, idx));
  });

  const btnAdd = document.createElement('button');
  btnAdd.className   = 'btn-add';
  btnAdd.textContent = step.repeaterButton;
  btnAdd.addEventListener('click', () => {
    formData[step.id].push({});
    const newIdx   = formData[step.id].length - 1;
    const newBlock = buildRepeaterBlock(step, newIdx);
    container.insertBefore(newBlock, btnAdd);
    scheduleSave();
  });

  container.appendChild(btnAdd);
  return container;
}

function buildRepeaterBlock(step, idx) {
  const block = document.createElement('div');
  block.className = 'repeater-block';
  block.id        = `repeater-${step.id}-${idx}`;

  const header  = document.createElement('div');
  header.className = 'repeater-block-header';

  const titleEl = document.createElement('span');
  titleEl.className    = 'repeater-block-title';
  titleEl.textContent  = `${step.repeaterLabel} ${idx + 1}`;

  const btnRemove = document.createElement('button');
  btnRemove.className   = 'btn-remove';
  btnRemove.textContent = '✕ Remover';
  btnRemove.addEventListener('click', () => {
    if (formData[step.id].length > 1) {
      formData[step.id].splice(idx, 1);
      block.remove();
      const container = document.getElementById(`repeater-${step.id}`);
      container.querySelectorAll('.repeater-block-title').forEach((el, i) => {
        el.textContent = `${step.repeaterLabel} ${i + 1}`;
      });
      scheduleSave();
    }
  });

  header.appendChild(titleEl);
  header.appendChild(btnRemove);
  block.appendChild(header);

  const body = document.createElement('div');
  body.className = 'repeater-block-body';

  step.fields.forEach(f => body.appendChild(buildField(step.id, idx, f)));
  block.appendChild(body);
  return block;
}


// ─── Armazenamento local ─────────────────────────────────────

const STORAGE_KEY = 'mb_ceo_diagnostico_v1';

function saveField(stepId, repeaterIdx, fieldId, value) {
  if (repeaterIdx !== null) {
    if (!formData[stepId]) formData[stepId] = [{}];
    if (!formData[stepId][repeaterIdx]) formData[stepId][repeaterIdx] = {};
    formData[stepId][repeaterIdx][fieldId] = value;
  } else {
    if (!formData[stepId]) formData[stepId] = {};
    formData[stepId][fieldId] = value;
  }
}

function getFieldValue(stepId, repeaterIdx, fieldId) {
  if (repeaterIdx !== null) {
    return formData[stepId]?.[repeaterIdx]?.[fieldId] || '';
  }
  return formData[stepId]?.[fieldId] || '';
}

function scheduleSave() {
  clearTimeout(saveTimer);
  document.getElementById('save-status').textContent = '⏳ Salvando…';
  saveTimer = setTimeout(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
      document.getElementById('save-status').textContent = '✓ Salvo';
    } catch (e) {
      document.getElementById('save-status').textContent = '⚠ Erro ao salvar';
    }
  }, 800);
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      Object.assign(formData, parsed);
    }
  } catch (e) { /* ignora */ }
}


// ─── Revisão final ───────────────────────────────────────────

function showReview() {
  const content = document.getElementById('review-content');
  content.innerHTML = '';

  STEPS.forEach(step => {
    const section = document.createElement('div');
    section.className = 'review-section';

    const hdr = document.createElement('div');
    hdr.className   = 'review-section-header';
    hdr.textContent = step.title;
    section.appendChild(hdr);

    const body = document.createElement('div');
    body.className = 'review-section-body';

    if (step.type === 'repeater') {
      const entries = formData[step.id] || [{}];
      entries.forEach((entry, i) => {
        const blockTitle = document.createElement('div');
        blockTitle.className   = 'field-group-title';
        blockTitle.textContent = `${step.repeaterLabel} ${i + 1}`;
        body.appendChild(blockTitle);

        step.fields.forEach(f => {
          const rf = document.createElement('div');
          rf.className = 'review-field';
          rf.innerHTML = `
            <div class="review-field-label">${f.label}</div>
            <div class="review-field-value ${!entry[f.id] ? 'empty' : ''}">${entry[f.id] || '(não preenchido)'}</div>
          `;
          body.appendChild(rf);
        });
      });
    } else {
      step.fields.forEach(f => {
        const val = formData[step.id]?.[f.id];
        const rf  = document.createElement('div');
        rf.className = 'review-field';
        rf.innerHTML = `
          <div class="review-field-label">${f.label}</div>
          <div class="review-field-value ${!val ? 'empty' : ''}">${val || '(não preenchido)'}</div>
        `;
        body.appendChild(rf);
      });
    }

    section.appendChild(body);
    content.appendChild(section);
  });

  showScreen('review');
  window.scrollTo({ top: 0 });
}

function goBackToForm() {
  showScreen('form');
  window.scrollTo({ top: 0 });
}


// ─── Montagem do payload ─────────────────────────────────────

/**
 * montarPayload()
 * Converte o objeto formData (estrutura interna do app) no
 * formato JSON esperado pelo Code.gs:
 *
 *  {
 *    participante: { nome, email },
 *    blocos: [
 *      { etapa, perguntas: [{ pergunta, resposta }, ...] },
 *      ...
 *    ]
 *  }
 *
 * Campos de repeater geram perguntas prefixadas com o número
 * da entrada (ex.: "Experiência 1 – Empresa, setor e porte").
 * Campos vazios são incluídos aqui e filtrados pelo Code.gs.
 */
function montarPayload() {
  // Dados do participante: extraídos do bloco "identidade"
  const identidade = formData['identidade'] || {};
  const nome  = (identidade['nome_completo'] || '').trim();
  const email = '';   // campo de e-mail não existe no formulário atual;
                      // deixado vazio para compatibilidade futura

  const blocos = STEPS.map(step => {
    const perguntas = [];

    if (step.type === 'repeater') {
      // Entradas múltiplas: cada entrada vira um conjunto de perguntas numeradas
      const entradas = Array.isArray(formData[step.id]) ? formData[step.id] : [{}];
      entradas.forEach((entrada, i) => {
        const prefixo = `${step.repeaterLabel} ${i + 1} – `;
        step.fields.forEach(f => {
          perguntas.push({
            pergunta: prefixo + f.label,
            resposta: (entrada[f.id] || '').toString().trim()
          });
        });
      });
    } else {
      // Campos simples
      const dados = formData[step.id] || {};
      step.fields.forEach(f => {
        perguntas.push({
          pergunta: f.label,
          resposta: (dados[f.id] || '').toString().trim()
        });
      });
    }

    return {
      etapa:     step.title,
      perguntas: perguntas
    };
  });

  return {
    participante: { nome, email },
    blocos:       blocos
  };
}


// ─── Envio para o Google Apps Script ─────────────────────────

/**
 * submitForm()
 * Chamado pelo botão "Enviar para MB Consultoria" na tela de revisão.
 * Monta o payload, envia via fetch() para a Web App e trata a resposta.
 *
 * Estados visuais durante o envio:
 *   - Botão desabilitado com texto "Enviando…"
 *   - Em caso de erro: mensagem clara sem recarregar a página
 *   - Em caso de sucesso: exibe a tela de confirmação
 */
async function submitForm() {
  const btnEnviar = document.querySelector('.review-actions .btn-primary');

  // Desabilitar botão e sinalizar envio em andamento
  btnEnviar.disabled    = true;
  btnEnviar.textContent = 'Enviando…';

  try {
    const payload = montarPayload();

    // fetch() com no-cors não permite ler a resposta, mas o Apps Script
    // publicado como "Qualquer pessoa" aceita requisições cross-origin
    // via modo 'cors' quando configurado corretamente.
    // O Google Apps Script retorna a resposta via redirect (302) que o
    // fetch segue automaticamente no modo 'cors'.
    const resposta = await fetch(WEB_APP_URL, {
      method:  'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body:    JSON.stringify(payload)
    });

    // O Apps Script pode retornar 200 com JSON ou redirecionar (302)
    // A resposta final após o redirect ainda contém nosso JSON.
    if (!resposta.ok) {
      throw new Error(`Servidor retornou status ${resposta.status}.`);
    }

    const dados = await resposta.json();

    if (dados.status === 'ok') {
      // Sucesso: avança para a tela de confirmação
      showScreen('confirm');
      window.scrollTo({ top: 0 });

      // Limpar localStorage após envio bem-sucedido
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}

    } else {
      // Backend retornou erro explícito
      throw new Error(dados.mensagem || 'Erro desconhecido no servidor.');
    }

  } catch (erro) {
    // Restaurar botão para que o usuário possa tentar novamente
    btnEnviar.disabled    = false;
    btnEnviar.textContent = 'Enviar para MB Consultoria →';

    exibirErroEnvio(erro.message);
  }
}

/**
 * exibirErroEnvio(mensagem)
 * Exibe uma mensagem de erro inline acima dos botões da revisão,
 * sem usar alert() e sem perder os dados do usuário.
 */
function exibirErroEnvio(mensagem) {
  // Remove erro anterior, se houver
  const anterior = document.getElementById('envio-erro');
  if (anterior) anterior.remove();

  const div = document.createElement('div');
  div.id        = 'envio-erro';
  div.className = 'envio-erro';
  div.innerHTML = `
    <strong>Não foi possível enviar o diagnóstico.</strong><br>
    ${mensagem}<br>
    <small>Verifique sua conexão e tente novamente. Seus dados estão salvos localmente.</small>
  `;

  const actions = document.querySelector('.review-actions');
  actions.parentNode.insertBefore(div, actions);
  div.scrollIntoView({ behavior: 'smooth', block: 'center' });
}


// ─── PDF (placeholder) ────────────────────────────────────────

function downloadPDF() {
  alert(
    'A exportação em PDF estará disponível em breve.\n\n' +
    'Por enquanto, use a função de impressão do navegador ' +
    '(Ctrl+P ou Cmd+P) e escolha "Salvar como PDF".'
  );
}
