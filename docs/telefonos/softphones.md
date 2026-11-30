# Teléfonos IP y softphones

Con las extensiones creadas solo falta **registrar los terminales**. Da igual que sea un teléfono físico o una aplicación: todos necesitan los mismos tres datos.

| Campo | Valor de ejemplo |
| --- | --- |
| Servidor / Dominio SIP | `192.168.1.10` |
| Usuario / ID de autenticación | `103` |
| Contraseña | la definida en `pjsip.conf` |
| Transporte | UDP, puerto 5060 |

## Softphone Zoiper (Windows, Linux, Android, iOS)

<div class="dos-columnas">
  <img src="/capturas/softphone.svg" alt="Pantalla de configuración de un softphone">
  <div>

1. Descarga **Zoiper 5** (versión gratuita) e instálalo.
2. En la primera pantalla escribe el usuario con el formato `103@192.168.1.10` y la contraseña.
3. Zoiper detecta automáticamente que el servidor usa **SIP UDP**. Pulsa *Siguiente* hasta terminar.
4. El indicador de la cuenta se pone **en verde** cuando el registro es correcto.
5. Marca **600** para hacer la prueba de eco y después **101** para llamar a Recepción.

Otras alternativas gratuitas: **MicroSIP** (Windows, muy ligero), **Linphone** (multiplataforma y libre) o **Groundwire** en iOS.

  </div>
</div>

## Teléfono IP de sobremesa (Yealink / Grandstream)

1. Conecta el teléfono a un puerto del switch con **PoE** (o usa su alimentador).
2. Consulta la IP que ha recibido en *Menú → Estado*.
3. Entra con el navegador en esa IP (usuario y contraseña por defecto `admin` / `admin`, **cámbialos**).
4. Ve a **Account → Register** y rellena:

```ini
Line Active        = Enabled
Label              = Recepción
Display Name       = Recepción
Register Name      = 101
User Name          = 101
Password           = Rec3pc10n#2026
SIP Server 1       = 192.168.1.10
Port               = 5060
Transport          = UDP
```

5. Guarda. La pantalla del teléfono mostrará la extensión **101** y el icono de línea registrada.

::: tip Aprovisionamiento automático
En instalaciones grandes no se configura teléfono por teléfono: se usa **auto‑provisioning**. El servidor DHCP entrega la opción 66 con la URL de un servidor TFTP/HTTP donde hay un archivo de configuración por cada dirección MAC. Issabel incluye el módulo *Endpoint Configurator* para generarlos.
:::

## Solución de problemas

```bash
# Ver en directo los registros y llamadas SIP
sudo asterisk -rx "pjsip set logger on"
sudo tail -f /var/log/asterisk/full

# Comprobar qué contactos están registrados
sudo asterisk -rx "pjsip show contacts"
```

::: warning Audio en un solo sentido
Si la llamada conecta pero **solo se oye en una dirección**, casi siempre es un problema de **NAT** o de firewall: revisa que el rango RTP 10000‑20000/UDP esté abierto y que `rtp_symmetric`, `force_rport` y `rewrite_contact` estén a `yes` en el endpoint.
:::
