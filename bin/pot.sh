#!/usr/bin/env bash
# Writes theme/dimora/languages/dimora.pot, the list of every text of the theme for translators.
# Run it after changing texts. Needs the test site (./bin/setup.sh).
set -euo pipefail
cd "$(dirname "$0")/.."

docker compose --progress quiet run --rm -T cli sh -c 'wp i18n make-pot wp-content/themes/dimora /tmp/dimora.pot --slug=dimora --domain=dimora >&2 && cat /tmp/dimora.pot' > theme/dimora/languages/dimora.pot.new
mv theme/dimora/languages/dimora.pot.new theme/dimora/languages/dimora.pot
echo "Wrote theme/dimora/languages/dimora.pot ($(grep -c '^msgid "' theme/dimora/languages/dimora.pot) texts)"
