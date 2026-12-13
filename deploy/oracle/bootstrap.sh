#!/usr/bin/env bash
# Provisiona o Estudo de Ingles em VM Oracle Cloud (Ubuntu 24.04 ARM64).
# Idempotente: pode rodar de novo; nao sobrescreve .env existente.
# Uso (na VM, como ubuntu):  sudo bash deploy/oracle/bootstrap.sh
set -euo pipefail

REPO_URL="${REPO_URL:-https://github.com/luizalvino/estudo-ingles.git}"
APP_DIR="${APP_DIR:-/opt/estudo-ingles}"
WHISPER_DIR="${WHISPER_DIR:-/opt/whisper.cpp}"
NODE_MAJOR="${NODE_MAJOR:-22}"

echo "==> pacotes base"
sudo apt-get update -y
sudo DEBIAN_FRONTEND=noninteractive apt-get install -y \
  git curl ffmpeg build-essential cmake pkg-config ca-certificates gnupg

echo "==> Node ${NODE_MAJOR} (NodeSource)"
if ! command -v node >/dev/null || [ "$(node -v | cut -dv -f2 | cut -d. -f1)" != "$NODE_MAJOR" ]; then
  curl -fsSL "https://deb.nodesource.com/setup_${NODE_MAJOR}.x" | sudo -E bash -
  sudo DEBIAN_FRONTEND=noninteractive apt-get install -y nodejs
fi
node -v

echo "==> whisper.cpp (ARM64) + modelo base.en"
if [ ! -x "$WHISPER_DIR/build/bin/whisper-cli" ]; then
  if [ ! -d "$WHISPER_DIR/.git" ]; then
    sudo git clone --depth 1 https://github.com/ggml-org/whisper.cpp "$WHISPER_DIR"
  fi
  sudo cmake -S "$WHISPER_DIR" -B "$WHISPER_DIR/build" -DCMAKE_BUILD_TYPE=Release
  sudo cmake --build "$WHISPER_DIR/build" -j2 --target whisper-cli
fi
MODEL="$WHISPER_DIR/models/ggml-base.en.bin"
if [ ! -f "$MODEL" ]; then
  sudo mkdir -p "$WHISPER_DIR/models"
  sudo curl -fL -o "$MODEL" \
    "https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-base.en.bin"
fi

echo "==> app em $APP_DIR"
if [ -d "$APP_DIR/.git" ]; then
  git -C "$APP_DIR" pull --ff-only
else
  sudo git clone "$REPO_URL" "$APP_DIR"
  sudo chown -R "$(id -un)" "$APP_DIR"
fi
cd "$APP_DIR/app"
npm ci
VITE_COACH=1 npm run build

echo "==> .env (cria modelo se nao existir; preencha a chave e reinicie)"
if [ ! -f "$APP_DIR/.env" ]; then
  cat > "$APP_DIR/.env" <<EOF
OPENCODE_API_KEY=
OPENCODE_MODEL=deepseek-v4.1-flash
COACH_PORT=8790
WHISPER_BIN=$WHISPER_DIR/build/bin/whisper-cli
WHISPER_MODEL=$MODEL
FFMPEG_BIN=ffmpeg
EOF
  echo "    EDITE $APP_DIR/.env com a sua chave antes de reiniciar o servico."
fi

echo "==> servico systemd"
sudo cp "$APP_DIR/deploy/oracle/estudo-ingles.service" /etc/systemd/system/estudo-ingles.service
sudo systemctl daemon-reload
sudo systemctl enable --now estudo-ingles

echo "==> smoke local"
sleep 2
curl -fsS http://127.0.0.1:8790/api/health || \
  echo "health falhou: veja journalctl -u estudo-ingles -e"

echo "Bootstrap concluido."
