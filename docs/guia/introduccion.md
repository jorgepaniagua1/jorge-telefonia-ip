# Introducción a la Telefonía IP

La **telefonía IP** (o VoIP, *Voice over IP*) transporta la voz como paquetes de datos sobre la red de la empresa, en lugar de usar las líneas analógicas clásicas. El corazón del sistema es una **centralita PBX** (*Private Branch Exchange*) que registra los teléfonos, decide a dónde va cada llamada y conecta la oficina con el exterior.

## ¿Por qué pasar a VoIP?

| Telefonía tradicional | Telefonía IP |
| --- | --- |
| Un cable por teléfono | Usa la misma red Ethernet que los PC |
| Centralita propietaria y cara | Asterisk / Issabel son software libre |
| Añadir una extensión requiere un técnico | Una extensión nueva se crea en minutos |
| Sin teletrabajo | El empleado puede usar un softphone desde casa |

## Esquema de la red

La siguiente imagen muestra la topología que montaremos en esta guía: una centralita Asterisk en la red local, teléfonos IP de sobremesa, softphones en ordenadores y móviles, y un *trunk* SIP con el operador para llamar al exterior.

![Topología de la red de telefonía IP](/capturas/topologia-red.svg)

## Protocolos que intervienen

- **SIP** (*Session Initiation Protocol*): señalización. Se encarga de registrar el teléfono, llamar, colgar y transferir. Puerto **5060/UDP**.
- **RTP** (*Real-time Transport Protocol*): transporta el audio de la conversación. Rango de puertos **10000‑20000/UDP**.
- **Códecs**: comprimen la voz. Los más usados son **G.711** (alaw/ulaw, 64 kbps, máxima calidad) y **G.729** u **Opus** cuando hay poco ancho de banda.

::: info ¿Qué es una extensión?
Una extensión es el número interno de un usuario (por ejemplo, **101** para Recepción). Cada teléfono IP o softphone se registra en la centralita con el usuario y la contraseña de su extensión.
:::

## Asterisk e Issabel

<div class="dos-columnas">
  <img src="/capturas/asterisk-issabel.svg" alt="Asterisk e Issabel">
  <div>

**Asterisk** es el motor de telefonía de código abierto más utilizado del mundo. Se configura con archivos de texto (`pjsip.conf`, `extensions.conf`, `voicemail.conf`...) y ofrece control total.

**Issabel** es una distribución basada en Rocky/CentOS que instala Asterisk junto con una **interfaz web** (FreePBX) para gestionar extensiones, troncales, colas y grabaciones sin tocar la consola. Es la continuación libre del antiguo Elastix.

En esta guía veremos **las dos formas**: primero Asterisk "a mano" para entender cómo funciona por dentro, y después Issabel para administrarlo desde el navegador.

  </div>
</div>

::: tip Consejo
Separa la telefonía en su propia **VLAN de voz** (por ejemplo, VLAN 20) y activa **QoS** en los switches. Así el audio tiene prioridad sobre el resto del tráfico y las llamadas no se cortan.
:::
