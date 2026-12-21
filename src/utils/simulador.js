import { simulador } from '../data/homeContent.js'

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export const formatBRL = (valor) => brl.format(valor)

export function valorHora(horasTotais) {
  return simulador.faixas.find((f) => horasTotais >= f.min).valor
}

export function mesesDeAula(horasTotais, horasSemana) {
  const meses = (horasTotais * 12) / (horasSemana * simulador.semanasDeAulaPorAno)
  return Math.max(1, Math.ceil(meses - 1e-9))
}

export function simular({ horasTotais, horasSemana, parcelas }) {
  const hora = valorHora(horasTotais)
  const total = horasTotais * hora
  const meses = mesesDeAula(horasTotais, horasSemana)
  const maxParcelas = Math.min(meses, simulador.maxParcelas)
  const nParcelas = Math.min(parcelas, maxParcelas)
  const outrosTotal = horasTotais * simulador.outrosValorHora
  return {
    hora,
    total,
    meses,
    maxParcelas,
    parcelas: nParcelas,
    parcela: total / nParcelas,
    outrosParcela: outrosTotal / nParcelas,
    economia: outrosTotal - total,
  }
}
