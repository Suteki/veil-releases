# Veil

[![Versão 0.25.1](badges/pt-BR/release.svg)](https://github.com/Suteki/veil/releases/tag/v0.25.1) [![Testes 187/187](badges/pt-BR/total.svg)](#segurança-e-transparência) [![Testes à parte 5/5](badges/pt-BR/separate.svg)](#segurança-e-transparência) [![Segurança e privacidade 8/8](badges/pt-BR/checks.svg)](#segurança-e-transparência) [![macOS Autenticado](badges/pt-BR/apple.svg)](https://github.com/Suteki/veil/releases/tag/v0.25.1) [![Relatórios Assinados](badges/pt-BR/reports.svg)](https://github.com/Suteki/veil/releases/download/v0.25.1/veil-privacy-0.25.1.zip)

[Verificações do desenvolvedor e histórico de versões](#segurança-e-transparência)

[English](README.md) · [Українська](README.uk.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [日本語](README.ja.md) · **Português do Brasil** · [简体中文](README.zh-Hans.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Polski](README.pl.md) · [繁體中文](README.zh-Hant.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md) · [Nederlands](README.nl.md)

**[Guia do usuário](https://suteki.github.io/veil/0.25.1/pt-BR/)** · [Baixar para Mac](https://github.com/Suteki/veil/releases) · [Notas da versão · 0.25.1](NOTES.pt-BR.md)

O **Veil** para macOS ajuda a ocultar nomes internos e compartilhar apenas o código necessário para o agente de IA.

Selecione arquivos Swift ou TypeScript de um único commit do Git. O Veil cria uma cópia separada no seu Mac e substitui os nomes de arquivos, funções e variáveis por aliases. Quando o agente retornar as edições, o Veil restaura os nomes originais para revisão. É você quem decide o que entra no repositório.

Veil funciona sozinho. [AI Integrity Guard](https://github.com/Suteki/ai-integrity-guard) adiciona monitoramento de sessão, instantâneos e reverter.

[GateCheck](https://github.com/Suteki/gatecheck) verifica os ajustes de segurança do macOS, o DNS e os repositórios Git sem fazer alterações.

[Primeiro acesso](#comece-com-uma-verificação-de-privacidade) · [Casos práticos](#compartilhar-código-para-revisão) · [Testar o Moonpost](#tente-uma-edição-reversível) · [Veil + Guard](#proteja-a-sessão-com-o-guard) · [CLI / MCP](#terminal-e-mcp)

![Selecionando um arquivo, mascarando-o, revisando o multiplicador e preparando a entrega](media/veil-flow-pt-BR.gif)

*Moonpost é um serviço de entrega fictício. Essas são telas reais do Veil. O exemplo utiliza edições de arquivos locais e um receptor simulado do Guard. Você pode repeti-lo sem enviar código para qualquer modelo.*

**Nenhuma verificação automática garante 100% de privacidade.** Revise cada arquivo e a tarefa antes de enviá-los. Um agente local com acesso à pasta original ainda pode ler o conteúdo dela.

Os dados do Moonpost são fictícios, inclusive os identificadores de sessão e de cartão.

## Comece com uma verificação de privacidade

Em um Mac com Apple Silicon e macOS 14 ou posterior, abra o DMG assinado e autenticado. Arraste o **Veil** para Aplicativos e abra-o. Na [tela inicial](media/veil-home-pt-BR.png), use a **Verificação de privacidade** antes de criar uma cópia. Para mudar o idioma, abra o menu do globo na barra de ferramentas.

Se uma versão antiga não encontrar a atualização, salve os dicionários e encerre o Veil. Baixe o DMG desta versão, substitua o Veil em Aplicativos e abra o app de novo. Para as próximas atualizações, use a função integrada.

- Escolha uma pasta para incluir os arquivos atuais, itens ocultos e edições locais. Escolha uma ramificação do Git local para inspecionar seus arquivos commitados. A opção de ramificação exclui edições não commitadas.
- Adicione termos privados, como o nome do produto. Abra uma análise para revisá-la localmente. Verifique arquivos pulados e limite mesmo que a varredura não tenha encontrado nada.
- Exporte as seções selecionadas ou o resumo como um relatório em PDF ou TXT. Leia o relatório antes de compartilhá-lo. Um check concluído não certifica o projeto como seguro.

**Verificação de privacidade → Exclusões do projeto → Usar regras do .gitignore**

As regras valem também para subpastas e arquivos rastreados pelo Git. Desmarque a opção para verificar esses arquivos também.

![Exclusões do projeto](media/veil-exclusions-pt-BR.png)

`veil --no-gitignore audit ./`

![Quatro arquivos marcados após adicionar o Moonpost à pesquisa local](media/veil-audit-pt-BR.png)

## Compartilhar código para revisão

**Minhas últimas alterações incluem o nome do cliente?** Execute a [verificação de privacidade](media/veil-audit-pt-BR.png) na pasta usando o nome como termo de busca. Repita na branch. Se o nome aparecer só na pasta, pode estar em alterações locais. Confira os arquivos ignorados nas duas verificações.

**A fórmula de desconto é confidencial.** Leia a [cópia mascarada](media/veil-compare-pt-BR.png). Se `0.17` revelar a taxa negociada, exclua a fórmula da seleção. Forneça ao agente um teste separado com taxas fictícias e revise também o texto da tarefa.

**Preciso de duas propostas independentes.** Crie cópias separadas para [Codex e Claude Code](media/veil-agents-pt-BR.png) a partir do mesmo commit. Guarde o dicionário de cada cópia. Restaure os nomes e execute os mesmos testes nas duas propostas antes de escolher.

**Um colega corrigiu o arquivo enquanto o agente trabalhava.** [Revise as alterações](media/veil-review-pt-BR.png) e salve a proposta separadamente. Compare com o arquivo atual e incorpore apenas o que falta para preservar a correção do colega.

**As linhas parecem iguais. O que mudou?** Na revisão, ative **Mostrar espaços em branco**. Um ponto indica um espaço, ⇥ uma tabulação e ↵ uma quebra de linha. Confira os códigos Unicode antes de aceitar a edição. Essas marcas aparecem apenas na prévia.

![Antes de compartilhar · Relatório de privacidade](media/veil-compare-pt-BR.png)

[Política de mascaramento · Tratamento de números](media/veil-policy-pt-BR.png)

## Segurança e transparência

**0.25.1 · 2027-01-02** · Todos os 187 testes passaram. Os 5 testes ignorados na execução inicial passaram quando executados separadamente. A tabela mostra os resultados originais dos relatórios assinados.

O desenvolvedor assina um resumo dos testes, dos testes de carga e das verificações de segurança e privacidade deste instalador. Os testes ignorados são contados separadamente.

As verificações do desenvolvedor abrangem apenas as compilações e os cenários indicados. Não analisam o conteúdo criptografado nem descartam transferências em outros fluxos. Não constituem uma certificação independente.

| Versão | Compilação | Testes · aprovados | Ignorados | Segurança e privacidade | Relatórios |
|---|---:|---:|---:|---:|---|
| [0.25.1](https://github.com/Suteki/veil/releases/tag/v0.25.1) | 73 | 182 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.25.1/veil-privacy-0.25.1.zip) |
| [0.25.0](https://github.com/Suteki/veil/releases/tag/v0.25.0) | 72 | 179 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.25.0/veil-privacy-0.25.0.zip) |
| [0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1) | 61 | 165 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.24.2.1/veil-privacy-0.24.2.1.zip) |

### Modo offline

Abra **Veil → Segurança e Privacidade** para ver o que permanece no seu Mac, quando o aplicativo se conecta e como verificar a cópia instalada. Ative o **modo offline** para pausar os checks de atualização, downloads, verificações de integridade remota e envio de feedback. Você poderá continuar verificando a assinatura local. Um agente com acesso ao seu projeto original poderá ainda lê-lo.

Habilite-o separadamente em cada aplicativo. Ele não isolará outros agentes, navegadores ou serviços do sistema. Desative para receber atualizações novamente.

![Modo offline](media/veil-privacy-pt-BR.png)

### Verifique o instalador

Baixe o DMG e o `veil-privacy-0.25.1.zip` da mesma versão. Extraia o ZIP em uma pasta vazia e coloque o DMG nessa pasta. Confirme a impressão digital da chave pública por outro canal confiável. Execute os comandos nessa pasta pelo Terminal. Pare se alguma verificação falhar.

```sh
printf '%s  public.pem\n' 70f05bfb3cfa498c35670783a370cc116f269df56aa7a1775878a423a0be71a5 | shasum -a 256 -c - &&
openssl dgst -sha256 -verify public.pem -signature SHA256SUMS.sig SHA256SUMS &&
shasum -a 256 -c SHA256SUMS
```

[Acessibilidade](media/veil-accessibility-pt-BR.png)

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

**Ferramentas → Comparar agentes** · Atualize as duas cópias, escolha dois agentes e filtre as edições diferentes ou os arquivos alterados por apenas um agente. Confira os nomes restaurados e exiba os espaços. Uma cópia ausente não indica ausência de alterações. A comparação é somente leitura. Volte à cópia escolhida, revise as edições e confirme as alterações individuais no plano do projeto.

![Comparar agentes](media/veil-choices-pt-BR.gif)

### O modo Ultra usa menos tokens?

Abra [a comparação de tokens](media/veil-tokens-pt-BR.png). Compare o Ultra com o mascaramento padrão **e** o original. Aliases mais curtos podem reduzir o custo do mascaramento, ainda que um arquivo pequeno possa exigir mais tokens do que o original. Os valores variam conforme o tokenizer e os aliases. Eles não medem os custos dos provedores nem a qualidade das respostas.

![Novos nomes alternativos · Estimativa de token](media/veil-tokens-pt-BR.png)

[Comparar agentes](media/veil-proposals-pt-BR.png)

## Proteja a sessão com o Guard

1. Abra versões compatíveis dos dois aplicativos sob o mesmo usuário do macOS. Preparar uma cópia mascarada fora do repositório original.
2. Escolha **Proteja esta sessão com o Guard**. Aguarde a confirmação e verifique o ID da sessão no Agent Pulse. Verifique o status real do snapshot antes de contar com a recuperação.
3. Para um [handoff](media/veil-guard-pt-BR.png), salve os dicionários ativos antes. Escolha **Transferir para Guard**. O aplicativo receptor reutiliza a cópia e os alias. Revise sua seleção novamente. A permissão de escrita não é transferida.
4. Revise as alterações propostas no Guard. Verifique os caminhos e faça uma cópia de segurança antes de aprovar uma gravação, ou salve separadamente. Se o espaço for baixo ou o original tiver sido modificado, pare e reavaliar.

![Proteja a sessão com o Guard](media/veil-guard-pt-BR.png)

[macOS convidado · Guard](media/veil-guest-pt-BR.png)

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

No Guard, abra **Ajustes → Diagnóstico → Configurar o MCP** e configure Guard e Veil separadamente para o mesmo cliente. Reinicie o cliente e confira `guard_status` e `veil_status`. Para uma transferência protegida, ative **Tarefas protegidas com aprovação** nos dois servidores, reinicie o cliente e confira `guard_preflight` e `veil_connected`.

Para Antigravity, Claude Code, Gemini CLI ou Kiro, `veil run` prepara uma transferência de uso único. Confira o código, o destinatário, a tarefa mascarada e os arquivos antes de aprovar. Sem resposta, a solicitação expira em 120 segundos. Cancele solicitações inesperadas.

![Prompt · Codex CLI](media/veil-prompt-pt-BR.png)

![veil --help](media/cli.png)

## Continue após uma pausa

Use **Verificação de Saúde** para verificar o Git, as políticas locais, o tokenizer e o processo de recuperação antes de uma tarefa longa. Em **Ferramentas → Política de Máscara → Privacidade Avançada**, escolha como os nomes serão atribuídos. Uma nova preparação gera aliases frescos. Reaberta uma sessão existente mantém seu dicionário.

Em **Ferramentas → Gerenciar dados…**, exporte o cofre e mantenha a chave separadamente. Verifique o arquivo antes de apagar os dados. Se uma sessão foi interrompida, reabra o comprovante e verifique o commit e o workspace antes de importar as edições.

![Gerenciar dados · Cofre do Veil](media/veil-vault-pt-BR.png)

## Limites e recuperação

- Este fluxo direciona arquivos Swift e TypeScript selecionados de um commit. O histórico do Git, arquivos não relacionados e mídias não são incluídos na cópia mascarada. Nunca envie o dicionário, comparação original, caminhos locais ou instruções não revisadas com a cópia.
- Nomes podem mudar enquanto a estrutura, números, dependências e comportamento permanecem identificáveis. Códigos mascarados podem não compilar. Revise o código restaurado e teste localmente.
- Uma pasta mascarada não consegue isolar um processo do restante do Mac. Utilize um ambiente de hospedagem separado com acesso apenas à cópia revisada quando a isolamento for essencial.
- Um dicionário perdido pode tornar impossível recuperar os nomes originais.

![Recuperar alterações · Regras de recuperação](media/veil-rules-pt-BR.png)
