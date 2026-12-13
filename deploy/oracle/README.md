# Deploy na Oracle Cloud (Always Free) + Cloudflare Access

Alvo: VM **Ampere A1 Flex** na home region (GRU), Ubuntu 24.04 ARM64,
cota gratuita de **2 OCPU / 12 GB** (1.500 OCPU-h + 9.000 GB-h/mês),
boot volume de 50 GB. O app roda num único processo Node (`127.0.0.1:8790`)
servindo `app/dist` + APIs do coach/role-play/ditado — exposição via túnel
Cloudflare, **sem portas de entrada abertas** na VM além do SSH.

## 1. Instância (console OCI ou MCP `invoke_oci_api`)

- Shape `VM.Standard.A1.Flex`, 2 OCPU / 12 GB (dentro da cota; conferir com
  `LimitsClient.list_limit_values`);
- Imagem platform `Canonical-Ubuntu-24.04-aarch64-*` mais recente;
- Subnet pública existente (ex.: `subnet-20220201-2215` na VCN
  `vcn-20220201-2215`), IP público automático;
- `ssh_authorized_keys` = chave pública de deploy local
  (`~/.ssh/estudo-ingles-oracle.pub` — a privada nunca sai desta máquina);
- Se der `Out of host capacity`, repetir mais tarde (capacidade A1 em GRU
  é intermitente; a região tem 1 AD).

## 2. Bootstrap da VM

```bash
ssh -i ~/.ssh/estudo-ingles-oracle ubuntu@<IP_PUBLICO>
git clone https://github.com/luizalvino/estudo-ingles.git /tmp/ei \
  && sudo bash /tmp/ei/deploy/oracle/bootstrap.sh
# preencher a chave: sudo nano /opt/estudo-ingles/.env
sudo systemctl restart estudo-ingles
curl -s http://127.0.0.1:8790/api/health
```

O bootstrap instala Node 22, ffmpeg, compila o whisper.cpp (ARM) com o
modelo `base.en`, faz `npm ci` + build com `VITE_COACH=1`, cria o `.env`
(se não existir) e instala o serviço systemd `estudo-ingles`.

## 3. Cloudflare Tunnel + Access (privado por padrão)

1. Zero Trust → Networks → Tunnels → criar túnel (connector) e instalar o
   `cloudflared` na VM com o token fornecido
   (`cloudflared service install <TOKEN>` via pacote oficial arm64);
2. Public hostname: `app.<seu-dominio>` → `http://localhost:8790`;
3. Zero Trust → Access → Applications: self-hosted em `app.<seu-dominio>`,
   policy permitindo **só o seu e-mail/IdP**;
4. Pronto: `https://app.<seu-dominio>/estudo-ingles/` exige login; a API do
   coach/ditado fica atrás da mesma policy (mesma origem, cookie acompanha).

## 4. Migrar para público (depois, sem tocar na VM)

- Público total: apagar/desativar a aplicação do Access — mesma URL/túnel;
- Intermediário: Access só nas rotas `/api/*` (site público, APIs protegidas);
- Antes de abrir as APIs, revisar rate-limit e teto de gasto da chave.

## Notas

- A Security List padrão da VCN abre SSH para `0.0.0.0/0`: acesso é só por
  chave (senha desabilitada nas imagens OCI). Para restringir, troque a
  regra por `22/tcp` a partir do seu IP /32 ou remova após configurar o túnel.
- Instância Always Free pode ser retomada pela Oracle se ficar ociosa por
  longo período: o bootstrap é idempotente para recriar rápido.
- Segredos só existem na VM (`/opt/estudo-ingles/.env`, permissão do usuário
  `ubuntu`) e no `~/.oci/config` local — nunca no repo.
