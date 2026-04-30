# FC Clean Architecture

Projeto simples em TypeScript com os 4 casos de uso da entidade `Product`:

- `CreateProductUseCase`
- `FindProductUseCase`
- `ListProductUseCase`
- `UpdateProductUseCase`

Cada caso de uso foi implementado com:

- teste de unidade com mocks
- teste de integração com banco SQLite em memória

## Requisitos

- Node.js 16+ 
- npm

## Instalação

```bash
npm install
```

## Rodando os testes

Executa TypeScript check e toda a suíte:

```bash
npm test
```

Executa com cobertura:

```bash
npx jest --coverage
```

## Estrutura dos casos de uso de Product

Os arquivos ficam em `src/usecase/product` separados por responsabilidade:

- `create`
- `find`
- `list`
- `update`
