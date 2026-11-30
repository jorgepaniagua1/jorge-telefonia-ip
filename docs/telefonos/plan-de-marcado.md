# Plan de marcado (extensions.conf)

El **plan de marcado** (*dialplan*) indica a Asterisk qué hacer con cada número que se marca. Se escribe en `/etc/asterisk/extensions.conf` y se organiza en **contextos**. En `pjsip.conf` asignamos a las extensiones el contexto `interno`.

## Flujo de una llamada

![Flujo de una llamada entre dos extensiones](/capturas/flujo-llamada.svg)

## Archivo extensions.conf

```ini
; ======================================================
;  /etc/asterisk/extensions.conf
; ======================================================

[general]
static=yes
writeprotect=no

[globals]
TRUNK=operador          ; nombre del trunk SIP con el proveedor

; ---------- Llamadas entre extensiones ----------
[interno]
; Cualquier número de 3 cifras que empiece por 1 (101-199)
exten => _1XX,1,NoOp(Llamada interna de ${CALLERID(num)} a ${EXTEN})
 same => n,Dial(PJSIP/${EXTEN},20,tTr)
 same => n,VoiceMail(${EXTEN}@default,u)
 same => n,Hangup()

; 800: escuchar el propio buzón de voz
exten => 800,1,Answer()
 same => n,VoiceMailMain(${CALLERID(num)}@default)
 same => n,Hangup()

; 600: prueba de eco (comprueba audio y latencia)
exten => 600,1,Answer()
 same => n,Playback(demo-echotest)
 same => n,Echo()
 same => n,Hangup()

; Salida al exterior: marcar 0 + número (ej. 0 912345678)
exten => _0XXXXXXXXX,1,Set(CALLERID(num)=910000000)
 same => n,Dial(PJSIP/${EXTEN:1}@${TRUNK},60)
 same => n,Hangup()

; Emergencias siempre permitidas
exten => 112,1,Dial(PJSIP/112@${TRUNK})

; ---------- Llamadas entrantes desde el operador ----------
[entrantes]
exten => _X.,1,Goto(ivr-principal,s,1)

; ---------- IVR sencillo ----------
[ivr-principal]
exten => s,1,Answer()
 same => n,Wait(1)
 same => n,Background(custom/bienvenida)   ; "Pulse 1 para ventas, 2 para soporte..."
 same => n,WaitExten(5)

exten => 1,1,Dial(PJSIP/104,20)            ; Comercial
exten => 2,1,Dial(PJSIP/103,20)            ; Soporte
exten => 0,1,Dial(PJSIP/101,20)            ; Recepción
exten => i,1,Playback(pbx-invalid)
 same => n,Goto(s,1)
exten => t,1,Goto(0,1)                     ; sin respuesta -> Recepción
```

## Patrones más usados

| Patrón | Significado | Ejemplo |
| --- | --- | --- |
| `X` | cualquier cifra del 0 al 9 | `_1XX` → 100‑199 |
| `Z` | cifra del 1 al 9 | `_ZXX` → 100‑999 |
| `N` | cifra del 2 al 9 | `_6NXXXXXXX` → móviles |
| `.` | una o más cifras cualesquiera | `_0.` |
| `${EXTEN:1}` | el número marcado sin la primera cifra | `0912…` → `912…` |

## Buzón de voz

El buzón se define en `/etc/asterisk/voicemail.conf`:

```ini
[default]
101 => 1234,Recepción,recepcion@empresa.local
102 => 5678,Dirección,direccion@empresa.local
```

Recargamos todo:

```bash
sudo asterisk -rx "dialplan reload"
sudo asterisk -rx "voicemail reload"
```

::: info Prueba rápida
Marca **600** desde cualquier extensión. Si oyes tu propia voz con un pequeño retardo, el audio RTP funciona en los dos sentidos.
:::
