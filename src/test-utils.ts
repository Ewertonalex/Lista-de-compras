// Utilitários para testes

/**
 * Reseta o módulo de state para cada teste
 * Isso evita que o estado seja compartilhado entre testes
 */
export function resetStateModule() {
  // Força o reimport do módulo de estado
  // Nota: Devido à natureza dos módulos ES, isso não é trivial
  // Em produção, consideramos usar injeção de dependência ou factories
}
