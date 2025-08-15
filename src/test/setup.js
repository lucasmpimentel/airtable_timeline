import '@testing-library/jest-dom'

// Mock do window.innerWidth para testes
Object.defineProperty(window, 'innerWidth', {
  writable: true,
  configurable: true,
  value: 1200,
})

// Mock do ResizeObserver se necessário
global.ResizeObserver = class ResizeObserver {
  constructor(cb) {
    this.cb = cb
  }
  observe() { }
  unobserve() { }
  disconnect() { }
}

// Configurações globais para React
global.React = require('react')
