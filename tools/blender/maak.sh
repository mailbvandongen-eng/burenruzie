#!/bin/bash
# tools/blender/maak.sh huis wijk ver lucht grond mens spul   (met geheugengrens: te veel = alleen Blender stopt, niet de server)
cd "$(dirname "$0")"; B=/root/data/burenruzie-bron/beelden; mkdir -p $B
for g in "$@"; do systemd-run --scope -q -p MemoryMax=6G -p MemorySwapMax=0 nice -n 10 /root/data/burenruzie-bron/blender/blender -b --python-exit-code 1 -P beelden.py -- $g > $B/$g.log 2>&1; echo "$g exit $?" >> $B/klaar.txt; done
