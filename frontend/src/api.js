// src/api.js — o único lugar do app que conhece a URL da API e usa fetch
const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:2904/api'

export class ApiError extends Error {
  constructor(status, statusText, message, details = []) {
    super(message || `${status} ${statusText}`)
    this.name = 'ApiError'
    this.status = status
    this.statusText = statusText
    this.details = details
  }
}

// Mensagem amigável por status, usada quando a API não manda uma própria
function mensagemPorStatus(status) {
  if (status === 400) return 'Dados inválidos.'
  if (status === 404) return 'Item não encontrado.'
  if (status === 409) return 'Esse item já existe.'
  if (status >= 500) return 'Erro no servidor. Tente de novo em instantes.'
  return `Erro HTTP ${status}.`
}

async function lerCorpo(resp) {
  try {
    return await resp.json()
  } catch {
    return null
  }
}

async function requisicao(caminho, opcoes = {}) {
  const { signal, body, ...resto } = opcoes
  const configuracoes = {
    headers: { 'Content-Type': 'application/json' },
    ...resto,
    ...(signal ? { signal } : {})
  }
  if (body !== undefined) {
    configuracoes.body = JSON.stringify(body)
  }

  let resp
  try {
    resp = await fetch(`${BASE_URL}${caminho}`, configuracoes)
  } catch (e) {
    if (e.name === 'AbortError') throw e
    throw new Error('Falha de rede: não foi possível conectar à API.')
  }

  if (!resp.ok) {
    const corpo = await lerCorpo(resp)
    const detalhes = corpo?.details ?? []
    const mensagem = detalhes.length > 0
      ? detalhes.map((d) => d.message).join(' ')
      : corpo?.error ?? mensagemPorStatus(resp.status)
    throw new ApiError(resp.status, resp.statusText, mensagem, detalhes)
  }

  if (resp.status === 204) return null
  return await resp.json()
}

export function apiGet(caminho, opcoes = {}) {
  return requisicao(caminho, { method: 'GET', ...opcoes })
}

export function apiPost(caminho, body, opcoes = {}) {
  return requisicao(caminho, { method: 'POST', body, ...opcoes })
}

export function apiPut(caminho, body, opcoes = {}) {
  return requisicao(caminho, { method: 'PUT', body, ...opcoes })
}

export function apiDelete(caminho, opcoes = {}) {
  return requisicao(caminho, { method: 'DELETE', ...opcoes })
}

// Health
export const getHealth = (opcoes) => apiGet('/health', opcoes)

// Monta a query string ignorando filtros vazios
function montarQuery(filtros = {}) {
  const params = new URLSearchParams()
  for (const [chave, valor] of Object.entries(filtros)) {
    if (valor !== undefined && valor !== null && String(valor).trim() !== '') {
      params.set(chave, String(valor).trim())
    }
  }
  const query = params.toString()
  return query ? `?${query}` : ''
}

// Chapters
export const listChapters = (filtros, opcoes) => apiGet(`/chapters${montarQuery(filtros)}`, opcoes)
export const createChapter = (dados) => apiPost('/chapters', dados)
export const updateChapter = (id, dados) => apiPut(`/chapters/${id}`, dados)
export const getChapter = (id) => apiGet(`/chapters/${id}`)
export const deleteChapter = (id) => apiDelete(`/chapters/${id}`)

// Playthroughs
export const listPlaythroughs = (opcoes) => apiGet('/playthroughs', opcoes)
export const getPlaythrough = (id, opcoes) => apiGet(`/playthroughs/${id}`, opcoes)
export const createPlaythrough = (dados) => apiPost('/playthroughs', dados)
export const updatePlaythrough = (id, dados) => apiPut(`/playthroughs/${id}`, dados)
export const deletePlaythrough = (id) => apiDelete(`/playthroughs/${id}`)

// Playthrough chapters (associações)
export const listPlaythroughChapters = (playthroughId, opcoes) =>
  apiGet(`/playthroughs/${playthroughId}/chapters`, opcoes)
export const addPlaythroughChapter = (playthroughId, chapterId) =>
  apiPost(`/playthroughs/${playthroughId}/chapters`, { chapter_id: chapterId })
export const removePlaythroughChapter = (playthroughId, chapterId) =>
  apiDelete(`/playthroughs/${playthroughId}/chapters/${chapterId}`)

// Sessions
export const listSessions = (filtros, opcoes) => apiGet(`/sessions${montarQuery(filtros)}`, opcoes)
export const getSession = (id) => apiGet(`/sessions/${id}`)
export const createSession = (dados) => apiPost('/sessions', dados)
export const deleteSession = (id) => apiDelete(`/sessions/${id}`)
