# Issabel PBX (interfaz web)

**Issabel** es una distribución completa: al instalarla desde su ISO obtenemos el sistema operativo, Asterisk, la base de datos y un panel web para administrarlo todo. Es la opción más cómoda para empresas que no quieren editar archivos de texto.

## Instalación desde la ISO

1. Descarga la ISO de Issabel 5 desde su web oficial y grábala en un USB o móntala en una máquina virtual.
2. Arranca y elige **Install Issabel** en el menú.
3. Configura idioma, zona horaria (`Europe/Madrid`), disco y la **IP estática** de la red.
4. Define la contraseña de `root` y, al terminar, la contraseña del usuario `admin` de la web.

También se puede instalar sobre un Rocky Linux 8 limpio con el script oficial:

```bash
curl -fsSL https://raw.githubusercontent.com/IssabelFoundation/issabel-iso/master/install.sh | bash
```

## Acceso al panel

Desde un navegador de la misma red entramos en `https://192.168.1.10` con el usuario `admin`.

<div class="dos-columnas">
  <img src="/capturas/panel-issabel.svg" alt="Esquema del panel de Issabel">
  <div>

El panel se organiza en módulos:

- **PBX → Configuración PBX → Extensiones**: alta de extensiones SIP/PJSIP.
- **Troncales**: conexión con el operador (trunk SIP).
- **Rutas salientes / entrantes**: qué número se marca para salir y a qué extensión llegan las llamadas.
- **IVR y Colas**: menús de bienvenida y grupos de atención.
- **Informes → CDR**: registro de todas las llamadas.

Todo lo que se configura en la web se guarda en archivos de Asterisk (`extensions_additional.conf`, `pjsip.endpoint.conf`...). Por eso **no hay que editar esos archivos a mano**: se sobrescriben al pulsar *Aplicar cambios*.

  </div>
</div>

## Crear una extensión en Issabel

1. Ve a **PBX → Configuración PBX → Extensiones**.
2. Elige el dispositivo **Generic PJSIP Device** y pulsa *Enviar*.
3. Rellena **Extensión de usuario** (`101`), **Nombre a mostrar** (`Recepción`) y **Secreto** (contraseña larga).
4. Guarda y pulsa el botón rojo **Aplicar cambios**.

::: warning Seguridad
Las centralitas expuestas a Internet reciben ataques constantes de robots que prueban contraseñas SIP para hacer llamadas internacionales de pago. Usa **contraseñas largas**, activa **Fail2ban** (Issabel lo incluye en *Seguridad → Firewall*) y **no abras el puerto 5060** a Internet si no es imprescindible.
:::
