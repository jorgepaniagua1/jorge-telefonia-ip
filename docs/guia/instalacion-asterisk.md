# Instalación de Asterisk

En esta página instalamos **Asterisk 20 LTS** compilándolo desde el código fuente en un servidor **Debian 12**. Es la forma recomendada para tener siempre una versión estable y con soporte a largo plazo.

## Requisitos

- Servidor o máquina virtual con Debian 12 (2 CPU, 2 GB de RAM y 20 GB de disco son suficientes para una oficina de 50 extensiones).
- IP fija en la red local, por ejemplo `192.168.1.10`.
- Acceso como `root` o con `sudo`.

::: warning IP estática obligatoria
Los teléfonos se registran contra la IP de la centralita. Si el servidor obtiene la IP por DHCP y cambia, **todos los teléfonos dejarán de funcionar**. Configura una IP fija o una reserva DHCP antes de continuar.
:::

## 1. Actualizar el sistema e instalar dependencias

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y build-essential wget git curl \
  libssl-dev libncurses5-dev libnewt-dev libxml2-dev \
  libsqlite3-dev uuid-dev libjansson-dev libedit-dev
```

## 2. Descargar y compilar Asterisk

```bash
cd /usr/src
sudo wget https://downloads.asterisk.org/pub/telephony/asterisk/asterisk-20-current.tar.gz
sudo tar xzf asterisk-20-current.tar.gz
cd asterisk-20.*/

# Descarga las librerías adicionales (incluye soporte MP3 y PJSIP)
sudo contrib/scripts/get_mp3_source.sh
sudo contrib/scripts/install_prereq install

# Configurar, compilar e instalar
sudo ./configure --with-jansson-bundled
sudo make menuselect      # opcional: elegir módulos, códecs y sonidos en español
sudo make -j$(nproc)
sudo make install
sudo make samples         # archivos de configuración de ejemplo en /etc/asterisk
sudo make config          # servicio systemd
sudo ldconfig
```

::: tip Sonidos en español
En `make menuselect`, entra en **Core Sound Packages** y marca `CORE-SOUNDS-ES-GSM` para que los mensajes del buzón de voz y del IVR se reproduzcan en castellano.
:::

## 3. Crear el usuario asterisk

Por seguridad, Asterisk no debe ejecutarse como `root`:

```bash
sudo groupadd asterisk
sudo useradd -r -d /var/lib/asterisk -g asterisk asterisk
sudo chown -R asterisk:asterisk /etc/asterisk /var/{lib,log,spool}/asterisk /usr/lib/asterisk
```

Y en `/etc/default/asterisk` indicamos el usuario:

```ini
AST_USER="asterisk"
AST_GROUP="asterisk"
```

## 4. Arrancar el servicio

```bash
sudo systemctl enable --now asterisk
sudo systemctl status asterisk
```

## 5. Abrir los puertos del firewall

```bash
sudo ufw allow 5060/udp            # señalización SIP
sudo ufw allow 10000:20000/udp     # audio RTP
sudo ufw reload
```

## 6. Comprobar que funciona

Entramos en la consola de Asterisk (CLI):

```bash
sudo asterisk -rvvv
```

```text
Asterisk 20.10.0, Copyright (C) 1999 - 2024, Sangoma Technologies Corporation and others.
Connected to Asterisk 20.10.0 currently running on pbx (pid = 1234)
pbx*CLI> core show version
pbx*CLI> pjsip show endpoints
```

::: info Comandos útiles de la CLI
- `core reload` recarga toda la configuración.
- `pjsip show endpoints` lista las extensiones y si están registradas.
- `dialplan show interno` muestra el plan de marcado de un contexto.
- `core set verbose 5` muestra con detalle lo que ocurre en cada llamada.
:::

Con Asterisk funcionando, el siguiente paso es crear las [extensiones SIP](/telefonos/extensiones-sip).
