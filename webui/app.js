const MODES = ['silent', 'notify', 'visible'];
const MODE_FILE = '/data/local/tmp/adss_tailscale_watchdog.mode';
const STATE_FILE = '/data/local/tmp/adss_tailscale_watchdog.state';
const LANG_KEY = 'adss_tailscale_watchdog.lang';
const LANGS = ['en', 'pt-BR'];

const I18N = {
  en: {
    language: 'Language',
    refresh: 'Refresh',
    statusHeading: 'Service status',
    service: 'Service',
    vpn: 'VPN',
    activity: 'Last activity',
    attempts: 'Recovery attempts',
    recovery: 'Recovery mode',
    modeSilent: 'Silent',
    modeSilentDesc: 'Reconnects in the background without opening Tailscale.',
    modeNotify: 'Notification (Experimental)',
    modeNotifyDesc: 'Reconnects in the background and asks Android to show a notice when the VPN returns.',
    modeVisible: 'Visible',
    modeVisibleDesc: 'Opens the Tailscale app so recovery can be completed on screen.',
    permissions: 'Module permissions',
    openSettings: 'Open module settings',
    disclaimer: 'Independent community project. Not affiliated with Tailscale Inc.',
    bannerAlt: 'Tailscale Watchdog — Automatic VPN Monitoring and Recovery',
    checking: 'Checking',
    running: 'Running',
    stopped: 'Stopped',
    unavailable: 'Unavailable',
    unknown: 'Unknown',
    vpnUp: 'VPN detected',
    vpnDown: 'VPN missing',
    vpnMissing: 'Tailscale not installed',
    vpnUnknown: 'Waiting for check',
    vpnStopped: 'Unknown while the service is stopped',
    activityAge: '{n} s ago',
    activityNone: 'No recent activity',
    attemptsValue: '{n}',
    bridgeHint: 'Check the shell bridge permission.',
    modeSaved: 'Mode saved',
    modeSaveFailed: 'Could not save the mode',
    permUnavailable: 'Module permissions could not be read.',
    permBridgeOff: 'The shell bridge is off. Status and mode changes need Full access and the WebUI bridge.',
    permReady: 'Permissions below come from the Shizuku module bridge.',
    yes: 'Granted',
    no: 'Denied',
    enabled: 'Module enabled',
    accessMode: 'Access mode',
    trusted: 'Full Trust',
    background: 'Background actions',
    shellBridge: 'Shell bridge',
    declaresShellBridge: 'Declares shell bridge',
    action: 'Action',
    servicePerm: 'Service',
    webBridge: 'WebUI bridge',
    webNetwork: 'WebUI network',
    webDownload: 'WebUI download',
    accessSafe: 'Safe',
    accessFull: 'Full',
    accessCustom: 'Custom',
    versionLabel: 'Version {version}',
    result_waiting: 'Waiting for startup',
    result_healthy: 'VPN interface present',
    result_monitoring: 'Watching for a missing VPN',
    result_launch_requested: 'Tailscale launch requested',
    result_launch_failed: 'Could not open Tailscale',
    result_not_installed: 'App not found',
    result_inspection_error: 'Inspection failed',
    result_silent_requested: 'Silent connection requested',
    result_silent_failed: 'Silent request failed',
    result_notified: 'VPN detected; Android notice requested',
    result_notification_failed: 'VPN detected; notice unavailable',
  },
  'pt-BR': {
    language: 'Idioma',
    refresh: 'Atualizar',
    statusHeading: 'Estado do serviço',
    service: 'Serviço',
    vpn: 'VPN',
    activity: 'Última atividade',
    attempts: 'Tentativas de recuperação',
    recovery: 'Modo de recuperação',
    modeSilent: 'Silencioso',
    modeSilentDesc: 'Reconecta em segundo plano sem abrir o Tailscale.',
    modeNotify: 'Notificação (Experimental)',
    modeNotifyDesc: 'Reconecta em segundo plano e pede ao Android um aviso quando a VPN volta.',
    modeVisible: 'Visível',
    modeVisibleDesc: 'Abre o aplicativo Tailscale para concluir a recuperação na tela.',
    permissions: 'Permissões do módulo',
    openSettings: 'Abrir configurações do módulo',
    disclaimer: 'Projeto comunitário independente. Sem afiliação com a Tailscale Inc.',
    bannerAlt: 'Tailscale Watchdog — Monitoramento e recuperação automática da VPN',
    checking: 'Verificando',
    running: 'Ativo',
    stopped: 'Parado',
    unavailable: 'Indisponível',
    unknown: 'Desconhecido',
    vpnUp: 'VPN detectada',
    vpnDown: 'VPN ausente',
    vpnMissing: 'Tailscale não instalado',
    vpnUnknown: 'Aguardando verificação',
    vpnStopped: 'Desconhecida enquanto o serviço está parado',
    activityAge: 'há {n} s',
    activityNone: 'Sem atividade recente',
    attemptsValue: '{n}',
    bridgeHint: 'Verifique a permissão da ponte de shell.',
    modeSaved: 'Modo salvo',
    modeSaveFailed: 'Falha ao salvar',
    permUnavailable: 'Não foi possível ler as permissões do módulo.',
    permBridgeOff: 'A ponte de shell está desligada. O status e a troca de modo exigem Acesso total e a ponte da WebUI.',
    permReady: 'As permissões abaixo vêm da ponte do módulo no Shizuku.',
    yes: 'Concedida',
    no: 'Negada',
    enabled: 'Módulo ativado',
    accessMode: 'Modo de acesso',
    trusted: 'Confiança total',
    background: 'Ações em segundo plano',
    shellBridge: 'Ponte de shell',
    declaresShellBridge: 'Declara ponte de shell',
    action: 'Ação',
    servicePerm: 'Serviço',
    webBridge: 'Ponte da WebUI',
    webNetwork: 'Rede da WebUI',
    webDownload: 'Download da WebUI',
    accessSafe: 'Seguro',
    accessFull: 'Total',
    accessCustom: 'Personalizado',
    versionLabel: 'Versão {version}',
    result_waiting: 'Aguardando inicialização',
    result_healthy: 'Interface VPN presente',
    result_monitoring: 'Monitorando ausência da VPN',
    result_launch_requested: 'Abertura do Tailscale solicitada',
    result_launch_failed: 'Falha ao abrir Tailscale',
    result_not_installed: 'Aplicativo não encontrado',
    result_inspection_error: 'Falha na inspeção',
    result_silent_requested: 'Conexão silenciosa solicitada',
    result_silent_failed: 'Falha na solicitação silenciosa',
    result_notified: 'VPN detectada; aviso solicitado ao Android',
    result_notification_failed: 'VPN detectada; aviso indisponível',
  },
};

const VPN_KEYS = {
  up: 'vpnUp',
  down: 'vpnDown',
  missing: 'vpnMissing',
  unknown: 'vpnUnknown',
};

let lang = 'en';
let lastConfigKey = '';
let snapshot = {
  service: 'checking',
  vpn: 'unknown',
  activity: null,
  attempts: null,
  result: '',
  bridgeError: false,
};
let moduleInfo = null;

function t(key, vars) {
  const table = I18N[lang] || I18N.en;
  let value = table[key] || I18N.en[key] || key;
  if (vars) {
    Object.keys(vars).forEach(function (name) {
      value = value.replace('{' + name + '}', String(vars[name]));
    });
  }
  return value;
}

function readStoredLang() {
  try {
    const stored = localStorage.getItem(LANG_KEY);
    if (LANGS.includes(stored)) return stored;
  } catch (e) {}
  return 'en';
}

function storeLang(next) {
  try {
    localStorage.setItem(LANG_KEY, next);
  } catch (e) {}
}

function exec(command) {
  return JSON.parse(window.Shizuku.exec(command));
}

function readModuleInfo() {
  try {
    if (!window.Shizuku || typeof window.Shizuku.getModuleInfo !== 'function') return null;
    return JSON.parse(window.Shizuku.getModuleInfo());
  } catch (e) {
    return null;
  }
}

function bridgeAllowed(info) {
  if (!info) return false;
  if (info.shellBridge === true) return true;
  return !!(info.permissions && info.permissions.webBridge === true);
}

function applyI18n() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(function (node) {
    node.textContent = t(node.getAttribute('data-i18n'));
  });
  document.getElementById('banner').src = lang === 'pt-BR' ? 'banner-pt-BR.png' : 'banner.png';
  document.getElementById('banner').alt = t('bannerAlt');
  document.getElementById('lang-en').setAttribute('aria-pressed', lang === 'en' ? 'true' : 'false');
  document.getElementById('lang-pt').setAttribute('aria-pressed', lang === 'pt-BR' ? 'true' : 'false');
  if (lastConfigKey) document.getElementById('config').textContent = t(lastConfigKey);
  renderStatus();
  renderPermissions();
}

function setLang(next) {
  if (!LANGS.includes(next)) return;
  lang = next;
  storeLang(next);
  applyI18n();
}

function setTone(id, tone) {
  document.getElementById(id).setAttribute('data-tone', tone);
}

function renderStatus() {
  const status = document.getElementById('status');
  const vpn = document.getElementById('vpn');
  const detail = document.getElementById('detail');
  const attempts = document.getElementById('attempts');
  const resultEl = document.getElementById('result');

  if (snapshot.bridgeError) {
    status.textContent = t('unavailable');
    vpn.textContent = t('unavailable');
    detail.textContent = t('bridgeHint');
    attempts.textContent = t('unavailable');
    resultEl.textContent = '';
    setTone('card-service', 'warn');
    setTone('card-vpn', 'warn');
    setTone('card-activity', 'warn');
    setTone('card-attempts', 'warn');
    return;
  }

  if (snapshot.service === 'checking') {
    status.textContent = t('checking');
    vpn.textContent = t('unknown');
    detail.textContent = '—';
    attempts.textContent = '—';
    resultEl.textContent = '';
    setTone('card-service', 'idle');
    setTone('card-vpn', 'idle');
    setTone('card-activity', 'idle');
    setTone('card-attempts', 'idle');
    return;
  }

  if (snapshot.service === 'running') {
    status.textContent = t('running');
    vpn.textContent = t(VPN_KEYS[snapshot.vpn] || 'unknown');
    detail.textContent = snapshot.activity == null ? t('activityNone') : t('activityAge', { n: snapshot.activity });
    attempts.textContent = snapshot.attempts == null ? '—' : t('attemptsValue', { n: snapshot.attempts });
    resultEl.textContent = snapshot.result ? t('result_' + snapshot.result) : '';
    setTone('card-service', 'ok');
    setTone('card-vpn', snapshot.vpn === 'up' ? 'ok' : snapshot.vpn === 'unknown' ? 'idle' : 'bad');
    setTone('card-activity', 'ok');
    setTone('card-attempts', 'idle');
    return;
  }

  status.textContent = t('stopped');
  vpn.textContent = t('vpnStopped');
  detail.textContent = t('activityNone');
  attempts.textContent = '—';
  resultEl.textContent = '';
  setTone('card-service', 'bad');
  setTone('card-vpn', 'idle');
  setTone('card-activity', 'bad');
  setTone('card-attempts', 'idle');
}

function permissionRows(info) {
  const perms = info.permissions || {};
  const access = String(info.accessMode || '').toLowerCase();
  const accessKey = access === 'full' ? 'accessFull' : access === 'custom' ? 'accessCustom' : access === 'safe' ? 'accessSafe' : '';
  return [
    { key: 'enabled', state: info.enabled === true ? 'yes' : 'no', value: info.enabled === true ? t('yes') : t('no') },
    { key: 'accessMode', state: 'info', value: accessKey ? t(accessKey) : (info.accessMode || t('unknown')) },
    { key: 'trusted', state: info.trusted === true ? 'yes' : 'no', value: info.trusted === true ? t('yes') : t('no') },
    { key: 'background', state: info.background === true ? 'yes' : 'no', value: info.background === true ? t('yes') : t('no') },
    { key: 'shellBridge', state: bridgeAllowed(info) ? 'yes' : 'no', value: bridgeAllowed(info) ? t('yes') : t('no') },
    { key: 'declaresShellBridge', state: perms.declaresShellBridge === true ? 'yes' : 'no', value: perms.declaresShellBridge === true ? t('yes') : t('no') },
    { key: 'action', state: perms.action === true ? 'yes' : 'no', value: perms.action === true ? t('yes') : t('no') },
    { key: 'servicePerm', state: perms.service === true ? 'yes' : 'no', value: perms.service === true ? t('yes') : t('no') },
    { key: 'webBridge', state: perms.webBridge === true || info.shellBridge === true ? 'yes' : 'no', value: perms.webBridge === true || info.shellBridge === true ? t('yes') : t('no') },
    { key: 'webNetwork', state: perms.webNetwork === true ? 'yes' : 'no', value: perms.webNetwork === true ? t('yes') : t('no') },
    { key: 'webDownload', state: perms.webDownload === true ? 'yes' : 'no', value: perms.webDownload === true ? t('yes') : t('no') },
  ];
}

function renderPermissions() {
  const list = document.getElementById('permissions');
  const note = document.getElementById('perm-note');
  const meta = document.getElementById('module-meta');
  const settings = document.getElementById('open-settings');
  list.textContent = '';

  const canOpenSettings = !!(window.Shizuku && typeof window.Shizuku.openSettings === 'function');
  settings.hidden = !canOpenSettings;

  if (!moduleInfo) {
    note.textContent = t('permUnavailable');
    meta.textContent = '';
    return;
  }

  meta.textContent = moduleInfo.version ? t('versionLabel', { version: moduleInfo.version }) : '';
  note.textContent = bridgeAllowed(moduleInfo) ? t('permReady') : t('permBridgeOff');

  permissionRows(moduleInfo).forEach(function (row) {
    const item = document.createElement('li');
    item.className = 'perm';
    item.setAttribute('data-state', row.state);
    const label = document.createElement('span');
    label.textContent = t(row.key);
    const value = document.createElement('span');
    value.className = 'perm-state';
    value.textContent = row.value;
    item.appendChild(label);
    item.appendChild(value);
    list.appendChild(item);
  });
}

function selectMode(mode) {
  document.querySelectorAll('#mode [data-mode]').forEach(function (button) {
    button.setAttribute('aria-checked', button.getAttribute('data-mode') === mode ? 'true' : 'false');
  });
}

function saveMode(mode) {
  const config = document.getElementById('config');
  if (!MODES.includes(mode)) return;
  try {
    const result = exec(
      "umask 077; printf '%s\\n' '" + mode + "' > " + MODE_FILE + ".tmp && mv " + MODE_FILE + ".tmp " + MODE_FILE
    );
    if (!result.ok) throw Error();
    lastConfigKey = 'modeSaved';
    config.textContent = t('modeSaved');
    selectMode(mode);
  } catch (e) {
    lastConfigKey = 'modeSaveFailed';
    config.textContent = t('modeSaveFailed');
  }
}

function loadMode() {
  try {
    const result = exec('cat ' + MODE_FILE + ' 2>/dev/null || echo silent');
    const mode = result.stdout.trim();
    if (MODES.includes(mode)) selectMode(mode);
  } catch (e) {}
}

function refresh() {
  moduleInfo = readModuleInfo();
  renderPermissions();

  try {
    const result = exec(
      'cat /proc/uptime; cat /proc/sys/kernel/random/boot_id; cat ' + STATE_FILE + ' 2>/dev/null || echo missing'
    );
    if (!result.ok) throw Error();

    const tokens = result.stdout.trim().split(/\s+/);
    const now = Number(tokens[0]);
    const last = Number(tokens[3]);
    const age = now - last;
    const active = tokens[2] === tokens[4] && Number.isFinite(last) && age >= 0 && age <= 75;

    snapshot = {
      service: active ? 'running' : 'stopped',
      vpn: active ? tokens[5] : 'unknown',
      activity: active ? Math.floor(age) : null,
      attempts: active ? tokens[6] : null,
      result: active ? tokens[8] : '',
      bridgeError: false,
    };
  } catch (e) {
    snapshot = {
      service: 'unavailable',
      vpn: 'unknown',
      activity: null,
      attempts: null,
      result: '',
      bridgeError: true,
    };
  }

  renderStatus();
}

document.getElementById('lang-en').addEventListener('click', function () { setLang('en'); });
document.getElementById('lang-pt').addEventListener('click', function () { setLang('pt-BR'); });
document.getElementById('refresh').addEventListener('click', refresh);
document.getElementById('open-settings').addEventListener('click', function () {
  try {
    window.Shizuku.openSettings();
  } catch (e) {}
});

document.getElementById('mode').addEventListener('click', function (event) {
  const button = event.target.closest('[data-mode]');
  if (!button) return;
  saveMode(button.getAttribute('data-mode'));
});

lang = readStoredLang();
applyI18n();
loadMode();
refresh();
setInterval(refresh, 10000);
