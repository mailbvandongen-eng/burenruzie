#!/bin/bash
# Alle browsertests achter elkaar: tools/alles.sh [url]   (uitslag in /tmp/t_klaar.txt, details in /tmp/t_<naam>.log)
cd "$(dirname "$0")/.."; rm -f /tmp/t_klaar.txt; mkdir -p /tmp/beleg-test
for t in schermen vinger gezin herhaling speel pad vast online potje; do timeout 900 node tools/$t.cjs $1 > /tmp/t_$t.log 2>&1; echo "$t exit $?" >> /tmp/t_klaar.txt; done; echo klaar >> /tmp/t_klaar.txt
