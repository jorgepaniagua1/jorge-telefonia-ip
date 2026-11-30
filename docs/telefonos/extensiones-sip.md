# Extensiones SIP con PJSIP

Desde Asterisk 13 el canal recomendado es **PJSIP** (el antiguo `chan_sip` ya está eliminado en Asterisk 21). Todas las extensiones se definen en el archivo `/etc/asterisk/pjsip.conf`.

## Plan de numeración

Antes de crear nada conviene decidir qué número tendrá cada puesto:

| Extensión | Usuario | Dispositivo |
| --- | --- | --- |
| 101 | Recepción | Teléfono IP Yealink T31P |
| 102 | Dirección | Teléfono IP Grandstream GRP2602 |
| 103 | Soporte técnico | Softphone Zoiper (PC) |
| 104 | Comercial | Softphone en el móvil |

## Estructura de una extensión

Cada extensión en PJSIP se compone de tres secciones que comparten nombre:

- **endpoint**: el "teléfono" (códecs, contexto del plan de marcado, buzón...).
- **auth**: usuario y contraseña.
- **aor** (*Address of Record*): dónde está registrado el teléfono y cuántos dispositivos admite.

## Archivo pjsip.conf

```ini
; ======================================================
;  /etc/asterisk/pjsip.conf  -  Centralita de la oficina
; ======================================================

[transport-udp]
type=transport
protocol=udp
bind=0.0.0.0:5060
; Si la centralita está detrás de NAT, descomenta:
;external_media_address=IP_PUBLICA
;external_signaling_address=IP_PUBLICA
;local_net=192.168.1.0/24

; ---------- Plantilla común (se hereda con el símbolo !) ----------
[endpoint-oficina](!)
type=endpoint
context=interno
disallow=all
allow=alaw,ulaw,opus
direct_media=no
rtp_symmetric=yes
force_rport=yes
rewrite_contact=yes

[auth-oficina](!)
type=auth
auth_type=userpass

[aor-oficina](!)
type=aor
max_contacts=2
remove_existing=yes
qualify_frequency=60

; ---------- Extensión 101: Recepción ----------
[101](endpoint-oficina)
auth=101
aors=101
callerid="Recepción" <101>
mailboxes=101@default

[101](auth-oficina)
username=101
password=Rec3pc10n#2026

[101](aor-oficina)

; ---------- Extensión 102: Dirección ----------
[102](endpoint-oficina)
auth=102
aors=102
callerid="Dirección" <102>
mailboxes=102@default

[102](auth-oficina)
username=102
password=D1recc10n#2026

[102](aor-oficina)

; ---------- Extensión 103: Soporte ----------
[103](endpoint-oficina)
auth=103
aors=103
callerid="Soporte" <103>

[103](auth-oficina)
username=103
password=S0p0rt3#2026

[103](aor-oficina)
```

::: tip Plantillas
Las secciones marcadas con `(!)` son **plantillas**. Cada extensión hereda de ellas con `[101](endpoint-oficina)`, así solo escribimos lo que cambia (nombre, contraseña y buzón). Añadir 50 extensiones es copiar y pegar 10 líneas.
:::

## Aplicar y comprobar

```bash
sudo asterisk -rx "pjsip reload"
sudo asterisk -rx "pjsip show endpoints"
```

Cuando un teléfono se registra correctamente, su estado pasa de `Unavailable` a `Not in use`:

```text
 Endpoint:  101/101                                    Not in use    0 of inf
     InAuth:  101/101
        Aor:  101                                          2
      Contact:  101/sip:101@192.168.1.51:5060      a3f1c2d4e5 Avail        12.204
```

::: warning Contraseñas
Nunca uses como contraseña el mismo número de la extensión (`101` / `101`). Es lo primero que prueban los ataques automatizados.
:::

Siguiente paso: decidir qué ocurre cuando se marca un número en el [plan de marcado](/telefonos/plan-de-marcado).
