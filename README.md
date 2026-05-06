# FC Clean Architecture

Projeto em TypeScript baseado no repositório da Full Cycle com:

- casos de uso de `Product`
- API para listagem de produtos
- testes unitários, integração e E2E

## Requisitos

- Node.js 16+
- npm

## Instalação

```bash
npm install
```

## Rodando a API

```bash
npm run dev
```

Servidor padrão:

- `http://localhost:3000`

Endpoint implementado:

- `GET /product`

Exemplo JSON:

```bash
curl http://localhost:3000/product
```

Exemplo XML:

```bash
curl -H "Accept: application/xml" http://localhost:3000/product
```

## Rodando os testes

Executa TypeScript check e toda a suíte:

```bash
npm test
```

Executa somente o teste E2E de produtos:

```bash
npx jest src/infrastructure/api/__tests__/product.e2e.spec.ts --runInBand
```

Executa os testes dos use cases de produto com cobertura:

```bash
npx jest src/usecase/product --coverage --collectCoverageFrom='src/usecase/product/**/*.ts' --runInBand
```
