# 🖥️ Monitor de Sistema Node.js

> Um monitor de sistema em tempo real desenvolvido em Node.js que exibe e registra informações detalhadas do seu computador.

## 📋 Sobre o Projeto

Este projeto é um monitor de sistema que coleta e exibe informações importantes do seu computador a cada segundo, incluindo:

- Sistema operacional e arquitetura
- Modelo do processador (CPU)
- Tempo de atividade do sistema
- Uso de memória RAM em tempo real

Os logs são salvos automaticamente em um arquivo de texto para consulta posterior.

## ✨ Funcionalidades

- 🔄 **Atualização em tempo real** - Dados atualizados a cada segundo
- 💾 **Salvamento automático de logs** - Histórico completo de monitoramento
- 🎯 **Interface limpa no console** - Visualização clara e organizada
- 📊 **Métricas detalhadas** - CPU, RAM, uptime e mais
- 🌐 **Multiplataforma** - Suporta Windows, Linux, macOS e FreeBSD

## 🚀 Como Usar

### Pré-requisitos

- Node.js instalado (versão 14 ou superior)

### Instalação

1. Clone o repositório ou copie o código
2. Navegue até a pasta do projeto
3. Execute o monitor:

```bash
node index.js
```

## 📁 Estrutura do Projeto

```
Monitor-de-sistema/
│
├── index.js           # Arquivo principal
├── log/               # Pasta criada automaticamente
│   └── system_log.txt # Logs salvos aqui
└── README.md          # Este arquivo
```

## 📊 Exemplo de Saída

### Console:

```
SYSTEM DETAILS
Operation System: Windows
Architecture: x64
CPU: Intel(R) Core(TM) i7-9700K CPU @ 3.60GHz
System Uptime: 2d 5h 32m 18s
Memory Usage: 8.45 GB (53%) / 16.00 GB Total
```

### Arquivo de Log:

```
[2025-01-10T15:30:45.123Z] SYSTEM DETAILS | OS: Windows | Arch: x64 | CPU: Intel(R) Core(TM) i7-9700K CPU @ 3.60GHz | Uptime: 2d 5h 32m 18s | Memory: 8.45GB/16.00GB (53%)
```

## 🛠️ Tecnologias Utilizadas

- **Node.js** - Ambiente de execução JavaScript
- **Módulos Nativos:**
  - `os` - Informações do sistema operacional
  - `fs` - Sistema de arquivos
  - `path` - Manipulação de caminhos

## 💡 Melhorias Futuras

- [ ] Adicionar gráficos de uso de recursos
- [ ] Monitorar uso de CPU por processo
- [ ] Exportar logs em formato JSON
- [ ] Interface web com dashboard
- [ ] Alertas quando recursos atingem limites críticos
- [ ] Suporte para múltiplos idiomas

## 📄 Licença

Este projeto está sob a licença MIT. Sinta-se livre para usar, modificar e distribuir.
