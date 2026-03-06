import { describe, it, expect } from 'vitest'
import { getAllPosts } from './lib/posts'

import fs from 'fs'
import path from 'path'

describe('Validação de Posts do Blog', () => {
  const posts = getAllPosts()

  // Função para ler as tags permitidas do agents.md
  const getAllowedTags = () => {
    const agentsPath = path.join(process.cwd(), 'agents.md')
    if (!fs.existsSync(agentsPath)) return []
    
    const content = fs.readFileSync(agentsPath, 'utf8')
    // Regex para pegar as tags listadas com backticks entre "- `tag`"
    const matches = content.match(/- `([^`]+)`/g)
    return matches ? matches.map(m => m.match(/`([^`]+)`/)![1]) : []
  }

  const allowedTags = getAllowedTags()

  it('não deve haver posts com títulos repetidos', () => {
    const titles = posts.map(post => post.title)
    const uniqueTitles = new Set(titles)
    
    // Se o tamanho for diferente, há duplicatas
    if (titles.length !== uniqueTitles.size) {
      const duplicates = titles.filter((item, index) => titles.indexOf(item) !== index)
      throw new Error(`Títulos duplicados encontrados: ${duplicates.join(', ')}`)
    }

    expect(titles.length).toBe(uniqueTitles.size)
  })

  it('todas as tags devem seguir o padrão permitido', () => {
    if (allowedTags.length === 0) {
      throw new Error('Nenhuma tag permitida encontrada no agents.md')
    }

    posts.forEach(post => {
      post.tags.forEach(tag => {
        // Validar se a tag está na lista de permitidas
        if (!allowedTags.includes(tag)) {
          throw new Error(`Tag inválida no post "${post.title}": "${tag}". Use uma das tags permitidas no agents.md: ${allowedTags.join(', ')}.`)
        }

        // Validar se a tag é minúscula (exceto acentos permitidos) e segue o formato simples
        const isSimpleTag = /^[a-z0-9áéíóúâêîôûãõç-]+$/.test(tag)
        if (!isSimpleTag) {
          throw new Error(`Tag no post "${post.title}" fora do padrão (deve ser simples/minúscula): "${tag}"`)
        }
      })
    })
  })
})
