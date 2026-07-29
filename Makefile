.PHONY: install test lint start

install:
	npm install

test:
	npm run build

lint:
	npm run lint

start:
	npm run dev
