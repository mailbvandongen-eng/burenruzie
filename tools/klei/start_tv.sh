#!/bin/sh
# Beginschermen voor de tv maken (met geheugengrens): uit/start_tv_{nl,en}[_z].png
cd /root/data/burenruzie-bron/me; rm -f uit/starttvklaar; B="systemd-run --scope -q -p MemoryMax=5500M nice -n 15 /root/data/burenruzie-bron/blender/blender -b --python-exit-code 1 -P scene_start_tv.py --"
for a in "--nl" "--en" "--nl --zonder" "--en --zonder"; do $B $a > uit/start_tv.log 2>&1; echo "[$a] $?" >> uit/starttvklaar; done; echo alles >> uit/starttvklaar
