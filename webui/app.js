const MODES = ['silent', 'notify', 'visible'];
const MODE_FILE = '/data/local/tmp/adss_tailscale_watchdog.mode';
const STATE_FILE = '/data/local/tmp/adss_tailscale_watchdog.state';

const VPN_LABELS = {
  up: 'VPN detectada',
  down: 'VPN ausente',
  missing: 'Tailscale não instalado',
  unknown: 'Aguardando verificação',
};

const RESULT_LABELS = {
  waiting: 'Aguardando inicialização',
  healthy: 'Interface VPN presente',
  monitoring: 'Monitorando ausência da VPN',
  launch_requested: 'Abertura do Tailscale solicitada',
  launch_failed: 'Falha ao abrir Tailscale',
  not_installed: 'Aplicativo não encontrado',
  inspection_error: 'Falha na inspeção',
  silent_requested: 'Conexão silenciosa solicitada',
  silent_failed: 'Falha na solicitação silenciosa',
  notified: 'VPN detectada; aviso solicitado ao Android',
  notification_failed: 'VPN detectada; aviso indisponível',
};

function exec(command) {
  return JSON.parse(window.Shizuku.exec(command));
}

function saveMode(mode) {
  const config = document.getElementById('config');
  if (!MODES.includes(mode)) return;
  try {
    const result = exec(
      "umask 077; printf '%s\\n' '" + mode + "' > " + MODE_FILE + ".tmp && mv " + MODE_FILE + ".tmp " + MODE_FILE
    );
    if (!result.ok) throw Error();
    config.textContent = 'Modo salvo';
  } catch (e) {
    config.textContent = 'Falha ao salvar';
  }
}

function loadMode() {
  try {
    const result = exec('cat ' + MODE_FILE + ' 2>/dev/null || echo silent');
    const mode = result.stdout.trim();
    if (MODES.includes(mode)) document.getElementById('mode').value = mode;
  } catch (e) {}
}

function refresh() {
  const status = document.getElementById('status');
  const detail = document.getElementById('detail');
  const vpn = document.getElementById('vpn');
  const attempts = document.getElementById('attempts');
  const resultEl = document.getElementById('result');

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

    status.textContent = active ? 'Ativo' : 'Parado';
    status.style.color = active ? '#69df90' : '#ff7777';
    detail.textContent = active ? 'Última atividade há ' + Math.floor(age) + ' s' : 'Sem atividade recente';
    vpn.textContent = active ? (VPN_LABELS[tokens[5]] || 'VPN desconhecida') : 'VPN: estado desconhecido';
    attempts.textContent = active ? 'Tentativas nesta execução: ' + tokens[6] : '';
    resultEl.textContent = active ? (RESULT_LABELS[tokens[8]] || '') : '';
  } catch (e) {
    status.textContent = 'Indisponível';
    status.style.color = '#ffcf70';
    detail.textContent = 'Verifique a permissão da ponte de shell.';
    vpn.textContent = attempts.textContent = resultEl.textContent = '';
  }
}

document.getElementById('mode').addEventListener('change', function () {
  saveMode(this.value);
});
document.getElementById('refresh').addEventListener('click', refresh);

loadMode();
refresh();
setInterval(refresh, 10000);
