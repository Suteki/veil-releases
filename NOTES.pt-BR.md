# Veil 0.25.0

[English](NOTES.md) · [Українська](NOTES.uk.md) · [Deutsch](NOTES.de.md) · [Español](NOTES.es.md) · [Français](NOTES.fr.md) · [日本語](NOTES.ja.md) · **Português do Brasil** · [简体中文](NOTES.zh-Hans.md) · [한국어](NOTES.ko.md) · [Italiano](NOTES.it.md) · [Polski](NOTES.pl.md) · [繁體中文](NOTES.zh-Hant.md) · [Türkçe](NOTES.tr.md) · [العربية](NOTES.ar.md) · [Nederlands](NOTES.nl.md)

**[Guia do usuário](https://suteki.github.io/veil/0.25.0/pt-BR/)** · [README](README.pt-BR.md)

Veil prepara uma cópia mascarada de arquivos Swift e TypeScript selecionados a partir de um commit do Git. Forneça a cópia mascarada ao agente, depois revise as edições com os nomes originais restaurados.

## Novidades da versão 0.25.0

- **Categorias** · **Exclusões do projeto** → **Aplicar e verificar** · Uma regra por linha. As exclusões ficam salvas neste Mac para a pasta selecionada e suas branches. Um código como F00001 substitui o caminho no relatório. Busque o código nesta verificação. Os códigos podem mudar na próxima verificação.
- Compartilhe com o agente apenas a cópia revisada. Confirme a proteção do Guard separadamente para cada sessão. Após a atualização, reinicie o cliente ou reconecte o MCP.
- **Ferramentas → Comparar agentes** · Atualize as duas cópias, escolha dois agentes e filtre as edições diferentes ou os arquivos alterados por apenas um agente. Confira os nomes restaurados e exiba os espaços. Uma cópia ausente não indica ausência de alterações. A comparação é somente leitura. Volte à cópia escolhida, revise as edições e confirme as alterações individuais no plano do projeto.

Se uma versão antiga não encontrar a atualização, salve os dicionários e encerre o Veil. Baixe o DMG desta versão, substitua o Veil em Aplicativos e abra o app de novo. Para as próximas atualizações, use a função integrada.

## Verificações de segurança e privacidade

**Testes** · 179 aprovados · 5 ignorados

**Segurança e privacidade** · 8/8 · `veil-privacy-0.25.0.zip`

## Escolha o que deseja compartilhar

- Varre uma pasta ou branch local para detalhes sensíveis. Adicione termos do projeto e exporte um relatório em PDF ou TXT.
- Selecione apenas os arquivos necessários para uma tarefa. Crie aliases frescos por sessão ou use dicionários separados para cada agente. Compare as estimativas de token do Ultra com a máscara original e a máscara padrão.
- Inspeccionar a tarefa de saída e o código. Revise as alterações propostas localmente e salve-as separadamente antes de decidir o que commitar.
- Use o Veil sozinho ou conecte o Guard de Integridade AI para snapshots e rollback.

## Controle uma tarefa em execução

- Lendo um repositório, escaneando por detalhes privados e preparando uma cópia exibe o passo atual, um indicador de loading e o tempo decorrido. Pressione Cancelar ou ESC para sair de uma revisão pendente. Resultados atrasados não podem reabrir um painel desconsiderado nem sobrescrever uma seleção mais recente.
- As janelas do CLI e do MCP exibem o tempo restante. O Veil recusa uma solicitação com contexto mascarado após 120 segundos sem aprovação ou se o cliente MCP desconectar.
- Após parar um agente, aguarde que o processo seja encerrado antes de reutilizar a pasta. Verifique a conexão do Guard antes de iniciar outra execução protegida.

## Tente agora

Use os [sete arquivos do Moonpost](examples/moonpost.zip) para verificar uma branch, mascarar um cálculo e comparar três propostas. O guia explica como guardar o dicionário, transferir uma sessão e salvar uma proposta sem alterar o original.

## Idiomas

A interface, avisos, relatórios, guias e demonstrações do Moonpost estão disponíveis em todos os 15 idiomas. Use os links no topo desta página para alternar entre idiomas.

## Instale

Use o DMG assinado no Apple Silicon com macOS 14 ou posterior. O aplicativo também utiliza o DMG para atualizações automáticas. O ZIP contém o mesmo aplicativo para instalação manual. Para verificar o disco de imagem, baixe `SHA256SUMS` no mesmo diretório e execute o comando lá.

```sh
grep '  Veil-0.25.0-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

Nenhuma verificação garante 100% de privacidade. Leia o código mascarado e a tarefa antes de compartilhá-los.
