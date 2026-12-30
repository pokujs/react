set -euo pipefail

consumer=$(mktemp -d)
trap 'rm -rf "$consumer"' EXIT
npm pack --pack-destination "$consumer"
mkdir "$consumer/tests"
grep -Fxq 'npm i -D poku tsx @pokujs/react' README.md
sed -n '/^\/\/ poku.config.js$/,/^```$/p' README.md | sed '1d;$d' > "$consumer/poku.config.js"
sed -n '/^\/\/ tests\/my-component.test.tsx$/,/^```$/p' README.md | sed '1d;$d' > "$consumer/tests/my-component.test.tsx"

cd "$consumer"
test -s poku.config.js
test -s tests/my-component.test.tsx
printf '{"private":true,"type":"module"}\n' > package.json
npm install -D ./*.tgz poku@4.6.0 tsx react@18.2.0 react-dom@18.2.0 happy-dom@20 @happy-dom/global-registrator@20
for mode in process none; do
  ./node_modules/.bin/poku tests --isolation="$mode" | tee output.log
  grep -Fq '● renders a heading' output.log
done
