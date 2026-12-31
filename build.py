#!/usr/bin/env python3
"""Собирает index.html из папки src/. Запуск: python3 build.py"""
import json, re, pathlib

root = pathlib.Path(__file__).parent
menu = (root / 'src/menu.html').read_text(encoding='utf-8')

def embed(m):
    page = (root / f'src/{m.group(1)}.html').read_text(encoding='utf-8')
    return json.dumps(page, ensure_ascii=False).replace('</', '<\\/')

(root / 'index.html').write_text(re.sub(r'__(rbmk|vver|tok|loco)__', embed, menu), encoding='utf-8')
print('index.html собран')
