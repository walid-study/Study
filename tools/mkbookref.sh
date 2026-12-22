#!/bin/bash
# الاستعمال: tools/mkbookref.sh كتاب.pdf out.pdf "20-69" "81-89" ... — ينسخ صفحات مصغّرة (صور) من الكتاب إلى ملف مرجع أخف
src=$1; out=$2; shift 2; d=$(mktemp -d); n=0
for r in "$@"; do a=${r%-*}; b=${r#*-}; pdftoppm -r 65 -jpeg -jpegopt quality=55 -f $a -l $b "$src" $d/p$(printf %03d $n); n=$((n+1)); done
convert $d/*.jpg -quality 55 "$out" && rm -rf $d
