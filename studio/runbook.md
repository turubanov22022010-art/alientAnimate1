# Проверка инструментов студии

Из studio/ в отдельном checkout с Node 24 и Python 3.12 на Linux. Если node_modules является ссылкой на другой проект, сначала изолировать каталог.

```sh
npm ci
npm test
node lab/check-tools.mjs
python -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m pip check
.venv/bin/python tests.py
.venv/bin/python lab/check-analysis.py
```

Первый вызов librosa может занять минуту из-за компиляции Numba. Платные API и ключи не нужны. Проверки не создают видео или артефактов Actions.

Для esbuild передать plugins: [lygiaPlugin] из lab/lygia.mjs. Для других сборщиков на этапе подготовки использовать shader('generative/snoise.glsl') из того же модуля. Поддерживаются локальные включения в двойных кавычках. Перед коммерческой поставкой проверить [условия LYGIA](https://lygia.xyz/license) и лицензии всех включённых функций. В основной рендер шейдеры не добавлены.

Для отката в чистой ветке применить git revert к коммиту установки и заново собрать зависимости в отдельном checkout. До установки базовая ревизия d60c92d.
