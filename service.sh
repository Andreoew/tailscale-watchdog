#!/system/bin/sh
umask 077
STATE=/data/local/tmp/adss_tailscale_watchdog.state
MODE=/data/local/tmp/adss_tailscale_watchdog.mode
pending=0
attempts=0
failures=0
last=-120
boot=$(cat /proc/sys/kernel/random/boot_id) || exit 1
while true; do
  read -r up rest < /proc/uptime
  now=${up%%.*}
  mode=$(cat "$MODE" 2>/dev/null)
  case "$mode" in silent|notify|visible) ;; *) mode=silent ;; esac
  result=waiting
  vpn=unknown
  if [ "$(getprop sys.boot_completed)" = 1 ] && [ "$now" -ge 60 ]; then
    if ! pm path com.tailscale.ipn >/dev/null 2>&1; then
      vpn=missing
      result=not_installed
    elif ! interfaces=$(ip -o addr show 2>/dev/null); then
      result=inspection_error
    elif ! connectivity=$(dumpsys connectivity 2>/dev/null); then
      result=inspection_error
    elif ! packages=$(pm list packages -U com.tailscale.ipn 2>/dev/null); then
      result=inspection_error
    elif ! owner=$(printf '%s\n' "$packages" | awk '$1 == "package:com.tailscale.ipn" && $2 ~ /^uid:[0-9]+$/ { sub(/^uid:/, "", $2); print $2; count++ } END { if (count != 1) exit 1 }'); then
      result=inspection_error
    elif ! detected=$(printf '%s\n' "$connectivity" | awk -v owner="$owner" -v interfaces="$interfaces" '
      BEGIN {
        n = split(interfaces, lines, "\n")
        for (i = 1; i <= n; i++) {
          split(lines[i], fields, /[[:space:]]+/)
          if (fields[2] ~ /^tun[0-9]+$/ && fields[3] == "inet" &&
              fields[4] ~ /^100\.(6[4-9]|[7-9][0-9]|1[01][0-9]|12[0-7])\./)
            tunnels[fields[2]] = 1
        }
      }
      /^[[:space:]]*NetworkAgentInfo\{/ {
        if ($0 !~ ("OwnerUid: " owner "([ ,}]|$)")) next
        if ($0 !~ /Transports: ([A-Z_]+[|])*VPN([| ]|$)/) next
        if (match($0, /InterfaceName: tun[0-9]+ /)) {
          iface = substr($0, RSTART, RLENGTH)
          sub(/^InterfaceName: /, "", iface)
          sub(/ $/, "", iface)
          if (iface in tunnels) found = 1
        }
      }
      END { print (found ? "up" : "down") }
    '); then
      result=inspection_error
    elif [ "$detected" = up ]; then
      vpn=up
      failures=0
      result=healthy
      if [ "$pending" = 1 ]; then
        pending=0
        if [ "$mode" = notify ]; then
          if cmd notification post -t 'Tailscale Watchdog' adss_watchdog 'VPN restabelecida' >/dev/null 2>&1; then
            result=notified
          else
            result=notification_failed
          fi
        fi
      fi
    else
      vpn=down
      failures=$((failures+1))
      result=monitoring
      if [ "$failures" -ge 2 ] && [ "$((now-last))" -ge 120 ]; then
        last=$now
        attempts=$((attempts+1))
        pending=1
        if [ "$mode" = visible ]; then
          if am start -n com.tailscale.ipn/.MainActivity >/dev/null 2>&1; then
            result=launch_requested
          else
            result=launch_failed
          fi
        else
          if am broadcast -a com.tailscale.ipn.CONNECT_VPN -n com.tailscale.ipn/.IPNReceiver >/dev/null 2>&1; then
            result=silent_requested
          else
            result=silent_failed
          fi
        fi
      fi
    fi
  fi
  printf '%s %s %s %s %s %s\n' "$now" "$boot" "$vpn" "$attempts" "$last" "$result" > "$STATE.tmp" || exit 1
  mv "$STATE.tmp" "$STATE" || exit 1
  sleep 30
done
