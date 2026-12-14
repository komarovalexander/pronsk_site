#!/bin/sh
# Заливка собранного сайта (public/) на хостинг REG.RU по SSH.
#   yarn deploy     — собрать и залить
#   yarn upload     — залить уже собранный public/
#   yarn upload -n  — пробный прогон: показать, что изменится, ничего не меняя
# Настройки — в .env.deploy (в git не попадает), образец с пояснениями — .env.deploy.example.
set -e
cd "$(dirname "$0")/.."

if [ ! -f .env.deploy ]; then
  echo "Нет файла .env.deploy: скопируйте .env.deploy.example в .env.deploy и заполните." >&2
  exit 1
fi
. ./.env.deploy
DEPLOY_PORT=${DEPLOY_PORT:-22}
DEPLOY_URL=${DEPLOY_URL:-https://vpronske.ru}
if [ -z "$DEPLOY_USER" ] || [ -z "$DEPLOY_HOST" ] || [ -z "$DEPLOY_PATH" ]; then
  echo "Заполните DEPLOY_USER, DEPLOY_HOST и DEPLOY_PATH в .env.deploy." >&2
  exit 1
fi
if [ ! -f public/index.html ]; then
  echo "В public/ нет сборки — сначала выполните yarn build." >&2
  exit 1
fi

DRY=0
for arg in "$@"; do
  case "$arg" in -n|--dry-run) DRY=1 ;; esac
done

TARGET="$DEPLOY_USER@$DEPLOY_HOST"
# Одно SSH-соединение на весь деплой: если ключа нет, пароль спросят один раз.
SSH="ssh -p $DEPLOY_PORT -o ControlMaster=auto -o ControlPath=/tmp/vpronske-deploy-%C -o ControlPersist=120"

echo "Подключаюсь к $TARGET…"
if ! $SSH "$TARGET" true; then
  echo "Не удалось подключиться по SSH. Проверьте логин и IP в .env.deploy и что тариф поддерживает SSH." >&2
  exit 1
fi

echo "Заливаю public/ → $DEPLOY_PATH/"
if $SSH "$TARGET" "command -v rsync >/dev/null 2>&1"; then
  rsync -rlptzcv -e "$SSH" \
    --chmod=Du=rwx,Dgo=rx,Fu=rw,Fgo=r \
    --exclude='.DS_Store' --exclude='*.map' \
    "$@" public/ "$TARGET:$DEPLOY_PATH/"
elif [ "$DRY" = 1 ]; then
  echo "На сервере нет rsync — при настоящем деплое залью всё архивом."
else
  echo "На сервере нет rsync — заливаю архивом…"
  COPYFILE_DISABLE=1 tar -C public --exclude='.DS_Store' --exclude='*.map' -czf - . |
    $SSH "$TARGET" "mkdir -p '$DEPLOY_PATH' && tar -xzf - -C '$DEPLOY_PATH' && chmod -R u+rwX,go+rX '$DEPLOY_PATH'"
fi
$SSH -O exit "$TARGET" 2>/dev/null || true

if [ "$DRY" = 1 ]; then
  echo "Пробный прогон: на хостинге ничего не изменилось."
  exit 0
fi

# Проверка: сайт должен отдавать тот же styles.*.css, что и свежая сборка.
LOCAL_CSS=$(grep -ao 'styles\.[0-9a-f]*\.css' public/index.html | head -n 1)
LIVE_CSS=$(curl -fsSL "$DEPLOY_URL/?nocache=$(date +%s)" | grep -ao 'styles\.[0-9a-f]*\.css' | head -n 1)
if [ -z "$LIVE_CSS" ]; then
  echo "Залито, но проверить $DEPLOY_URL не вышло: сайт не открылся. Посмотрите его вручную." >&2
  exit 1
elif [ "$LIVE_CSS" = "$LOCAL_CSS" ]; then
  echo "Готово: $DEPLOY_URL отдаёт новую сборку ($LIVE_CSS)."
else
  echo "Залито, но $DEPLOY_URL отдаёт $LIVE_CSS вместо $LOCAL_CSS." >&2
  echo "Скорее всего, DEPLOY_PATH не совпадает с корнем сайта (панель REG.RU → «Сайты» → «Корень документа»)." >&2
  exit 1
fi
