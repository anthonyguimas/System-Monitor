# Monitor de Sistema

Script em Node.js que mostra no console, a cada segundo, os dados da máquina e grava tudo em um arquivo de log: sistema operacional, arquitetura, modelo da CPU, uptime e uso de memória RAM.

Roda em Windows, Linux, macOS e FreeBSD. Usa só módulos nativos (`os`, `fs` e `path`).

## Como rodar

Precisa do Node.js 14 ou superior. Na pasta do projeto:

```bash
node index.js
```

Não há dependências para instalar.

## Saída

No console:

```
SYSTEM DETAILS
Operation System: Windows
Architecture: x64
CPU: Intel(R) Core(TM) i7-9700K CPU @ 3.60GHz
System Uptime: 2d 5h 32m 18s
Memory Usage: 8.45 GB (53%) / 16.00 GB Total
```

No arquivo `log/system_log.txt` (a pasta é criada automaticamente):

```
[2025-01-10T15:30:45.123Z] SYSTEM DETAILS | OS: Windows | Arch: x64 | CPU: Intel(R) Core(TM) i7-9700K CPU @ 3.60GHz | Uptime: 2d 5h 32m 18s | Memory: 8.45GB/16.00GB (53%)
```

## Ideias para depois

- Gráficos de uso de recursos
- Uso de CPU por processo
- Logs em JSON
- Dashboard web
- Alertas quando o uso passar de um limite
- Outros idiomas
