import { PrismaClient, TipoItem } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.item.createMany({
    data: [
      { codigo: 1, nome: 'Almoço por kg', tipo: 'REFEICAO_PESO', preco: 1.00 },
      { codigo: 2, nome: 'Almoço livre', tipo: 'REFEICAO_FIXO', preco: 49.00 },
      { codigo: 3, nome: 'Sopa de Legumes (prato)', tipo: 'REFEICAO_FIXO', preco: 20.00 },
      { codigo: 4, nome: 'Pudim de leite', tipo: 'SOBREMESA', preco: 7.00 },
      { codigo: 5, nome: 'Rapadura leite', tipo: 'SOBREMESA', preco: 6.00 },
      { codigo: 6, nome: 'Rapadura amendoim', tipo: 'SOBREMESA', preco: 6.00 },
      { codigo: 7, nome: 'Torta de aveia (fatia)', tipo: 'SOBREMESA', preco: 8.00 },
      { codigo: 8, nome: 'Arroz com leite', tipo: 'SOBREMESA', preco: 7.00 },
      { codigo: 9, nome: 'Torta sem açúcar', tipo: 'SOBREMESA', preco: 9.00 },
      { codigo: 10, nome: 'Brownie', tipo: 'SOBREMESA', preco: 8.00 },
      { codigo: 11, nome: 'Torta de aveia (meia fatia)', tipo: 'SOBREMESA', preco: 5.00 },
      { codigo: 12, nome: 'Iogurte', tipo: 'SOBREMESA', preco: 6.00 },
      { codigo: 13, nome: 'Focaccia', tipo: 'SOBREMESA', preco: 6.00 },
      { codigo: 14, nome: 'Pão', tipo: 'PAO', preco: 1.50 },

      // Sucos
      { codigo: 20, nome: 'Suco tangerina 200ml', tipo: 'SUCO', preco: 4.00 },
      { codigo: 21, nome: 'Suco tangerina 340ml', tipo: 'SUCO', preco: 5.50 },
      { codigo: 22, nome: 'Suco tangerina litro', tipo: 'SUCO', preco: 10.00 },
      { codigo: 23, nome: 'Suco uva 200ml', tipo: 'SUCO', preco: 4.00 },
      { codigo: 24, nome: 'Suco uva 340ml', tipo: 'SUCO', preco: 5.50 },
      { codigo: 25, nome: 'Suco uva litro', tipo: 'SUCO', preco: 10.00 },
      { codigo: 26, nome: 'Suco verde 200ml', tipo: 'SUCO', preco: 4.50 },
      { codigo: 27, nome: 'Suco verde 340ml', tipo: 'SUCO', preco: 6.00 },
      { codigo: 28, nome: 'Suco bergamota 200ml', tipo: 'SUCO', preco: 4.00 },
      { codigo: 29, nome: 'Suco bergamota 340ml', tipo: 'SUCO', preco: 5.50 },
      { codigo: 30, nome: 'Suco butiá 200ml', tipo: 'SUCO', preco: 4.00 },
      { codigo: 31, nome: 'Suco butiá 340ml', tipo: 'SUCO', preco: 5.50 },
      { codigo: 32, nome: 'Suco pêssego 340ml', tipo: 'SUCO', preco: 5.50 },

      // Outros líquidos
      { codigo: 40, nome: 'Água com gás', tipo: 'OUTRO', preco: 3.50 },
      { codigo: 41, nome: 'Água mineral 500ml', tipo: 'OUTRO', preco: 3.00 },
      { codigo: 42, nome: 'Água saborizada lata', tipo: 'OUTRO', preco: 5.00 },
      { codigo: 43, nome: 'Kombucha', tipo: 'OUTRO', preco: 8.00 },
    ],
    skipDuplicates: true,
  })

  console.log('Seed finalizado com sucesso!')
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e)
    prisma.$disconnect()
    process.exit(1)
  })
