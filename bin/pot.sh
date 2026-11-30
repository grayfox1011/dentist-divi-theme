#!/usr/bin/env bash
# Writes theme/perla/languages/perla.pot, the list of every text of the theme for translators.
# Run it after changing texts. Needs the test site (./bin/setup.sh).
set -euo pipefail
cd "$(dirname "$0")/.."

docker compose --progress quiet run --rm -T cli sh -c 'wp i18n make-pot wp-content/themes/perla /tmp/perla.pot --slug=perla --domain=perla >&2 && cat /tmp/perla.pot' > theme/perla/languages/perla.pot.new
mv theme/perla/languages/perla.pot.new theme/perla/languages/perla.pot
echo "Wrote theme/perla/languages/perla.pot ($(grep -c '^msgid "' theme/perla/languages/perla.pot) texts)"
