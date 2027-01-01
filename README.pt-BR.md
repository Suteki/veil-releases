# Veil

[![Versão 0.23.1.1](badges/pt-BR/release.svg)](https://github.com/Suteki/veil-releases/releases/tag/v0.23.1.1) [![Testes Swift 139 aprovados](badges/pt-BR/swift.svg)](#segurança-e-transparência) [![Ignorados 5](badges/pt-BR/skips.svg)](#segurança-e-transparência) [![Segurança e privacidade 8/8](badges/pt-BR/checks.svg)](#segurança-e-transparência) [![macOS Autenticado](badges/pt-BR/apple.svg)](https://github.com/Suteki/veil-releases/releases/tag/v0.23.1.1) [![Relatórios Assinados](badges/pt-BR/reports.svg)](https://github.com/Suteki/veil-releases/releases/download/v0.23.1.1/veil-privacy-0.23.1.1.zip)

[Verificações do desenvolvedor e histórico de versões](#segurança-e-transparência)

[English](README.md) · [Українська](README.uk.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [日本語](README.ja.md) · **Português do Brasil** · [简体中文](README.zh-Hans.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Polski](README.pl.md) · [繁體中文](README.zh-Hant.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md) · [Nederlands](README.nl.md)

**[Guia do usuário](https://suteki.github.io/veil-releases/0.23.1.1/pt-BR/)** · [Baixar para Mac](https://github.com/Suteki/veil-releases/releases) · [Notas da versão · 0.23.1.1](NOTES.pt-BR.md)

O **Veil** para macOS ajuda a ocultar nomes internos e compartilhar apenas o código necessário para o agente de IA.

Selecione arquivos Swift ou TypeScript de um único commit do Git. O Veil cria uma cópia separada no seu Mac e substitui os nomes de arquivos, funções e variáveis por aliases. Quando o agente retornar as edições, o Veil restaura os nomes originais para revisão. É você quem decide o que entra no repositório.

Veil funciona sozinho. [AI Integrity Guard](https://github.com/Suteki/ai-integrity-guard) adiciona monitoramento de sessão, instantâneos e reverter.

![Selecionando um arquivo, mascarando-o, revisando o multiplicador e preparando a entrega](media/veil-flow-pt-BR.gif)

*Moonpost é um serviço de entrega fictício. Essas são telas reais do Veil. O exemplo utiliza edições de arquivos locais e um receptor simulado do Guard. Você pode repeti-lo sem enviar código para qualquer modelo.*

**Nenhuma verificação automática garante 100% de privacidade.** Revise cada arquivo e a tarefa antes de enviá-los. Um agente local com acesso à pasta original ainda pode ler o conteúdo dela.

## Comece com uma verificação de privacidade

Em um Mac com Apple Silicon e macOS 14 ou posterior, abra o DMG assinado e autenticado. Arraste o **Veil** para Aplicativos e abra-o. Na [tela inicial](media/veil-home-pt-BR.png), use a **Verificação de privacidade** antes de criar uma cópia. Para mudar o idioma, abra o menu do globo na barra de ferramentas.

- Escolha uma pasta para incluir os arquivos atuais, itens ocultos e edições locais. Escolha uma ramificação do Git local para inspecionar seus arquivos commitados. A opção de ramificação exclui edições não commitadas.
- Adicione termos privados, como o nome do produto. Abra uma análise para revisá-la localmente. Verifique arquivos pulados e limite mesmo que a varredura não tenha encontrado nada.
- Exporte as seções selecionadas ou o resumo como um relatório em PDF ou TXT. Leia o relatório antes de compartilhá-lo. Um check concluído não certifica o projeto como seguro.

![Quatro arquivos marcados após adicionar o Moonpost à pesquisa local](media/veil-audit-pt-BR.png)

## Modo offline

Abra **Veil → Segurança e Privacidade** para ver o que permanece no seu Mac, quando o aplicativo se conecta e como verificar a cópia instalada. Ative o **modo offline** para pausar os checks de atualização, downloads, verificações de integridade remota e envio de feedback. Você poderá continuar verificando a assinatura local. Um agente com acesso ao seu projeto original poderá ainda lê-lo.

Habilite-o separadamente em cada aplicativo. Ele não isolará outros agentes, navegadores ou serviços do sistema. Desative para receber atualizações novamente.

## Segurança e transparência

O desenvolvedor executa os testes Swift e informa separadamente os testes ignorados. As oito verificações abrangem o código Swift, segredos nos arquivos e no histórico do Git, vulnerabilidades conhecidas das dependências, mudanças em chamadas sensíveis, o manifesto de privacidade, o comportamento da CLI e do MCP em ambiente isolado, a assinatura e a autenticação da Apple.

As verificações do desenvolvedor abrangem apenas as compilações e os cenários indicados. Não analisam o conteúdo criptografado nem descartam transferências em outros fluxos. Não constituem uma certificação independente.

| Versão | Compilação | Testes Swift · aprovados | Ignorados | Segurança e privacidade | Relatórios |
|---|---:|---:|---:|---:|---|
| [0.23.1.1](https://github.com/Suteki/veil-releases/releases/tag/v0.23.1.1) | 42 | 139 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil-releases/releases/download/v0.23.1.1/veil-privacy-0.23.1.1.zip) · [PDF](https://github.com/Suteki/veil-releases/releases/download/v0.23.1.1/Audit-Summary-0.23.1.1.pdf) |
| [0.23.0.1](https://github.com/Suteki/veil-releases/releases/tag/v0.23.0.1) | 38 | 133 | 4 | 8/8 | [ZIP](https://github.com/Suteki/veil-releases/releases/download/v0.23.0.1/veil-privacy-0.23.0.1.zip) · [PDF](https://github.com/Suteki/veil-releases/releases/download/v0.23.0.1/Audit-Summary-0.23.0.1.pdf) |
| [0.22.1](https://github.com/Suteki/veil-releases/releases/tag/v0.22.1) | 36 | · | · | · | Sem relatório publicado |

O PDF resume os dois apps. O ZIP contém os relatórios assinados deste app.

Na versão 0.23.0.1, os números do Swift vêm dos registros dos testes finais. O PDF resume os dois apps. O ZIP contém os relatórios assinados das oito verificações.

### Verifique o instalador

Baixe o DMG e `veil-privacy-0.23.1.1.zip` da mesma release. Extraia o ZIP ao lado do DMG. O diretório contém relatórios assinados em PDF e JSON, um inventário de software e um verificador independente. Confirme o print de chave pública por meio de um canal de confiança separado. No Terminal, abra o diretório contendo `verify.py` e execute este comando com Python 3.10 ou posterior.

```sh
python3 -B verify.py ../Veil-0.23.1.1-macOS-arm64.dmg . --trusted-key-sha256 70f05bfb3cfa498c35670783a370cc116f269df56aa7a1775878a423a0be71a5
```

## Tente uma edição reversível

A tarefa é aumentar o nível de reserva de combustível para um voo Moonpost de 5% para 8%. O agente só precisa de `Reserve.swift`. Os detalhes de contato e os endereços de despacho podem ficar de fora no conteúdo.

[Baixe os sete arquivos de exemplo](examples/moonpost.zip) e siga [a configuração local do Git](examples/README.md#português-do-brasil). Utilize um diretório novo, fora de repositórios existentes.

1. Varre `flight/reserve` com `Moonpost` como termo personalizado. Quatro dos sete arquivos devem ser marcados.
2. Abra essa branch para mascarar o código. [Selecione apenas `Reserve.swift`](media/veil-scope-pt-BR.png), escolha **Por agente → Antigravity** e ative **Ultra**. Isso não inicia nenhum agente.
3. [Compare as duas versões](media/veil-compare-pt-BR.png) no Veil. Os nomes `landingReserve`, `usableFuel` e `safetyMargin` devem estar ausentes da [cópia mascarada](media/veil-ultra-pt-BR.png). O multiplicador deve continuar visível.
4. Exportar para um novo pasta fora do repositório. No arquivo Swift exportado, altere apenas `0.05` para `0.08` usando um editor de texto.
5. Escolha **Verificar edições**. Leia a diferença com os nomes originais, selecione `Reserve.swift` e escolha **Salvar separadamente…**. Compare a proposta salva com o original. O repositório deve continuar exibindo `0.05`.

![Revisando a alteração proposta com os nomes das funções restaurados](media/veil-review-pt-BR.png)

## Compare três propostas

Use **Per Session** para um conjunto fresco de alias cada vez. Escolha **Per Agent** para fornecer a cada destinatário uma cópia e dicionário separados. Mantenha cada proposta com seu próprio dicionário. Salve cópias criptografadas dos dicionários antes de encerrar a sessão ou transferir os trabalhos.

![Cópias separadas para Codex, Claude Code e Antigravity](media/veil-agents-pt-BR.png)

O exemplo atribui 7% ao Codex, 9% ao Claude Code e 8% ao Antigravity. Trata-se de entradas de teste. Compare as propostas com o mesmo commit inicial. Escolha a alteração de 8% e execute os testes do projeto antes de commitar.

### O modo Ultra usa menos tokens?

Abra [a comparação de tokens](media/veil-tokens-pt-BR.png). Compare o Ultra com o mascaramento padrão **e** o original. Aliases mais curtos podem reduzir o custo do mascaramento, ainda que um arquivo pequeno possa exigir mais tokens do que o original. Os valores variam conforme o tokenizer e os aliases. Eles não medem os custos dos provedores nem a qualidade das respostas.

## Proteja a sessão com o Guard

1. Abra versões compatíveis dos dois aplicativos sob o mesmo usuário do macOS. Preparar uma cópia mascarada fora do repositório original.
2. Escolha **Proteja esta sessão com o Guard**. Aguarde a confirmação e verifique o ID da sessão no Agent Pulse. Verifique o status real do snapshot antes de contar com a recuperação.
3. Para um [handoff](media/veil-guard-pt-BR.png), salve os dicionários ativos antes. Escolha **Transferir para Guard**. O aplicativo receptor reutiliza a cópia e os alias. Revise sua seleção novamente. A permissão de escrita não é transferida.
4. Revise as alterações propostas no Guard. Verifique os caminhos e faça uma cópia de segurança antes de aprovar uma gravação, ou salve separadamente. Se o espaço for baixo ou o original tiver sido modificado, pare e reavaliar.

## Terminal e MCP

A partir da pasta Moonpost extraída, após criar a branch de demonstração, execute esses testes locais.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

O exemplo do CLI utiliza as regras integradas e marca três arquivos. O quarto match na tela é resultado da adição do nome `Moonpost`.

Use `"$veil" --help` para seleção de escopo, pacotes criptografados, revisão de propostas, relatórios e recuperação. O CLI mantém registros de sessão separados do aplicativo. Uma configuração básica do MCP não concede acesso a pastas arbitrárias.

Para proteger uma tarefa, conecte o cliente em **Verificação de integridade → Configurar MCP** no Guard. Reinicie o cliente e confira `guard_preflight` e `veil_connected`. O modo de fluxo de trabalho permite aprovar a solicitação em uma janela local. Para Antigravity, Claude Code, Gemini CLI ou Kiro, `veil run` prepara uma transferência de uso único. Confira o código, o destinatário, a tarefa mascarada e os arquivos antes de aprovar. Sem resposta, a solicitação expira em 120 segundos. Cancele solicitações inesperadas.

## Continue após uma pausa

Use **Verificação de Saúde** para verificar o Git, as políticas locais, o tokenizer e o processo de recuperação antes de uma tarefa longa. Em **Ferramentas → Política de Máscara → Privacidade Avançada**, escolha como os nomes serão atribuídos. Uma nova preparação gera aliases frescos. Reaberta uma sessão existente mantém seu dicionário.

Em **Ferramentas → Gerenciar dados…**, exporte o cofre e mantenha a chave separadamente. Verifique o arquivo antes de apagar os dados. Se uma sessão foi interrompida, reabra o comprovante e verifique o commit e o workspace antes de importar as edições.

## Limites e recuperação

- Este fluxo direciona arquivos Swift e TypeScript selecionados de um commit. O histórico do Git, arquivos não relacionados e mídias não são incluídos na cópia mascarada. Nunca envie o dicionário, comparação original, caminhos locais ou instruções não revisadas com a cópia.
- Nomes podem mudar enquanto a estrutura, números, dependências e comportamento permanecem identificáveis. Códigos mascarados podem não compilar. Revise o código restaurado e teste localmente.
- Uma pasta mascarada não consegue isolar um processo do restante do Mac. Utilize um ambiente de hospedagem separado com acesso apenas à cópia revisada quando a isolamento for essencial.
- Um dicionário perdido pode tornar impossível recuperar os nomes originais.
