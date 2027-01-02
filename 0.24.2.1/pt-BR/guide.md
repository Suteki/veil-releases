# Veil · 0.24.2.1

[Guia do usuário](https://suteki.github.io/veil/0.24.2.1/pt-BR/) · [Baixar para Mac](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)


### Primeiros passos

- [Visão geral](#overview)
- [Comece com uma verificação de privacidade](#install)
- [Compartilhar código para revisão](#cases)
- [Limites e recuperação](#limits)

### Projeto de exemplo

- [Moonpost · Git](#moonpost-git)
- [Tente uma edição reversível](#moonpost)
- [Compare três propostas](#compare)

### Guias práticos

- [Demonstração · Mascaramento e restauração](#v-demo)
- [Verificação de privacidade · Motivos para pular](#v-audit)
- [Branch e arquivos · Dependências](#v-scope)
- [Política de mascaramento · Tratamento de números](#v-numbers)
- [Novos nomes alternativos · Estimativa de token](#v-rotation)
- [Antes de compartilhar · Relatório de privacidade](#v-export)
- [Por agente · Comparar agentes](#v-recipients)
- [Cópia para outro agente · ZIP](#v-zip)
- [Prompt · Codex CLI](#v-codex)
- [Proteger a sessão com o Guard](#v-guard)
- [macOS convidado · Guard](#v-guest)
- [Recuperar alterações · Regras de recuperação](#v-return)
- [Mostrar espaços em branco](#review-changes)
- [Revise o plano do projeto · Desfazer](#v-apply)
- [Retomar sessão · Cofre criptografado](#v-recovery)
- [Gerenciar dados · Cofre do Veil](#v-vault)
- [Diagnóstico · Relatórios](#v-diagnostics)
- [Integridade do App · Atualizações do Veil](#v-updates)
- [Proteja a sessão com o Guard](#connected)
- [Continue após uma pausa](#recovery)

### Referência

- [Atalhos e preferências](#shortcuts)
- [Acessibilidade](#accessibility)
- [Terminal e MCP](#terminal)
- [Referência da CLI](#cli-reference)
- [Ferramentas MCP](#mcp-tools)
- [Modo offline](#offline)
- [Controle uma tarefa em execução](#cancel)
- [Notas da versão](#release)

<a id="overview"></a>

## Visão geral

O **Veil** para macOS ajuda a ocultar nomes internos e compartilhar apenas o código necessário para o agente de IA.

Selecione arquivos Swift ou TypeScript de um único commit do Git. O Veil cria uma cópia separada no seu Mac e substitui os nomes de arquivos, funções e variáveis por aliases. Quando o agente retornar as edições, o Veil restaura os nomes originais para revisão. É você quem decide o que entra no repositório.

Veil funciona sozinho. [AI Integrity Guard](https://suteki.github.io/ai-integrity-guard/0.24.2.1/pt-BR/) adiciona monitoramento de sessão, instantâneos e reverter.

[GateCheck](https://github.com/Suteki/gatecheck) verifica os ajustes de segurança do macOS, o DNS e os repositórios Git sem fazer alterações.

![Selecionando um arquivo, mascarando-o, revisando o multiplicador e preparando a entrega](../media/veil-flow-pt-BR.gif)

*Moonpost é um serviço de entrega fictício. Essas são telas reais do Veil. O exemplo utiliza edições de arquivos locais e um receptor simulado do Guard. Você pode repeti-lo sem enviar código para qualquer modelo.*

**Nenhuma verificação automática garante 100% de privacidade.** Revise cada arquivo e a tarefa antes de enviá-los. Um agente local com acesso à pasta original ainda pode ler o conteúdo dela.

<a id="install"></a>

## Comece com uma verificação de privacidade

[Baixar para Mac · 0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)

Se o Veil antigo não conseguir atualizar, instale a versão atual manualmente uma vez. Salve os dicionários, encerre o Veil e substitua o app em Aplicativos. Abra o app de novo e confira a versão.

Abrir o app novamente leva à janela ativa da mesma conta do macOS. CLI e MCP podem funcionar em paralelo.

Em um Mac com Apple Silicon e macOS 14 ou posterior, abra o DMG assinado e autenticado. Arraste o **Veil** para Aplicativos e abra-o. Na [tela inicial](../media/veil-home-pt-BR.png), use a **Verificação de privacidade** antes de criar uma cópia. Para mudar o idioma, abra o menu do globo na barra de ferramentas.

![Veil](../media/veil-home-pt-BR.png)

- Escolha uma pasta para incluir os arquivos atuais, itens ocultos e edições locais. Escolha uma ramificação do Git local para inspecionar seus arquivos commitados. A opção de ramificação exclui edições não commitadas.
- Adicione termos privados, como o nome do produto. Abra uma análise para revisá-la localmente. Verifique arquivos pulados e limite mesmo que a varredura não tenha encontrado nada.
- Exporte as seções selecionadas ou o resumo como um relatório em PDF ou TXT. Leia o relatório antes de compartilhá-lo. Um check concluído não certifica o projeto como seguro.

![Verificação de privacidade](../media/veil-scan-pt-BR.png) ![Verificação de privacidade · Motivos para pular](../media/veil-audit-pt-BR.png)

<a id="cases"></a>

## Compartilhar código para revisão

**Minhas últimas alterações incluem o nome do cliente?** Execute a [verificação de privacidade](../media/veil-audit-pt-BR.png) na pasta usando o nome como termo de busca. Repita na branch. Se o nome aparecer só na pasta, pode estar em alterações locais. Confira os arquivos ignorados nas duas verificações.

![Verificação de privacidade · Motivos para pular](../media/veil-audit-pt-BR.png)

**A fórmula de desconto é confidencial.** Leia a [cópia mascarada](../media/veil-compare-pt-BR.png). Se `0.17` revelar a taxa negociada, exclua a fórmula da seleção. Forneça ao agente um teste separado com taxas fictícias e revise também o texto da tarefa.

![Revise e crie… → Comparar → Mostrar original](../media/veil-compare-pt-BR.png)

**Preciso de duas propostas independentes.** Crie cópias separadas para [Codex e Claude Code](../media/veil-agents-pt-BR.png) a partir do mesmo commit. Guarde o dicionário de cada cópia. Restaure os nomes e execute os mesmos testes nas duas propostas antes de escolher.

![Por agente · Comparar agentes](../media/veil-agents-pt-BR.png)

**Um colega corrigiu o arquivo enquanto o agente trabalhava.** [Revise as alterações](../media/veil-review-pt-BR.png) e salve a proposta separadamente. Compare com o arquivo atual e incorpore apenas o que falta para preservar a correção do colega.

![Recuperar alterações](../media/veil-review-pt-BR.png)

<a id="limits"></a>

## Limites e recuperação

- Este fluxo direciona arquivos Swift e TypeScript selecionados de um commit. O histórico do Git, arquivos não relacionados e mídias não são incluídos na cópia mascarada. Nunca envie o dicionário, comparação original, caminhos locais ou instruções não revisadas com a cópia.
- Nomes podem mudar enquanto a estrutura, números, dependências e comportamento permanecem identificáveis. Códigos mascarados podem não compilar. Revise o código restaurado e teste localmente.
- Uma pasta mascarada não consegue isolar um processo do restante do Mac. Utilize um ambiente de hospedagem separado com acesso apenas à cópia revisada quando a isolamento for essencial.
- Um dicionário perdido pode tornar impossível recuperar os nomes originais.

![Política de mascaramento](../media/veil-policy-pt-BR.png)

<a id="moonpost-git"></a>

## Moonpost · Git

[Baixe os sete arquivos de exemplo](../examples/moonpost.zip)

Uma equipe de entregas na Lua quer aumentar a reserva de combustível para o pouso de 5% para 8%. O ZIP contém código Swift e TypeScript, configurações e contatos fictícios com domínios reservados. Não inclui credenciais nem histórico do Git.

Extraia o ZIP em uma nova pasta fora de qualquer repositório. Com o Git instalado, abra a pasta `Moonpost` no Terminal e execute os comandos abaixo. O nome e o e-mail de teste só valem para esse commit.

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

![Branch e arquivos](../media/veil-scope-pt-BR.png)

<a id="moonpost"></a>

## Tente uma edição reversível

A tarefa é aumentar o nível de reserva de combustível para um voo Moonpost de 5% para 8%. O agente só precisa de `Reserve.swift`. Os detalhes de contato e os endereços de despacho podem ficar de fora no conteúdo.

[Baixe os sete arquivos de exemplo](../examples/moonpost.zip) e siga [a configuração local do Git](#moonpost-git). Utilize um diretório novo, fora de repositórios existentes.

1. Varre `flight/reserve` com `Moonpost` como termo personalizado. Quatro dos sete arquivos devem ser marcados.

   ![1 · Verificação de privacidade · Motivos para pular](../media/veil-audit-pt-BR.png)

2. Abra essa branch para mascarar o código. [Selecione apenas `Reserve.swift`](../media/veil-scope-pt-BR.png), escolha **Por agente → Antigravity** e ative **Ultra**. Isso não inicia nenhum agente.

   ![2 · Branch e arquivos](../media/veil-scope-pt-BR.png)

3. [Compare as duas versões](../media/veil-compare-pt-BR.png) no Veil. Os nomes `landingReserve`, `usableFuel` e `safetyMargin` devem estar ausentes da [cópia mascarada](../media/veil-ultra-pt-BR.png). O multiplicador deve continuar visível.

   ![3 · Revise e crie… → Comparar → Mostrar original](../media/veil-compare-pt-BR.png)

4. Exportar para um novo pasta fora do repositório. No arquivo Swift exportado, altere apenas `0.05` para `0.08` usando um editor de texto.

   ![4 · Ultra · Novos nomes alternativos · Estimativa de token](../media/veil-ultra-pt-BR.png)

5. Escolha **Verificar edições**. Leia a diferença com os nomes originais, selecione `Reserve.swift` e escolha **Salvar separadamente…**. Compare a proposta salva com o original. O repositório deve continuar exibindo `0.05`.

   ![5 · Recuperar alterações](../media/veil-review-pt-BR.png)

<a id="compare"></a>

## Compare três propostas

Use **Per Session** para um conjunto fresco de alias cada vez. Escolha **Per Agent** para fornecer a cada destinatário uma cópia e dicionário separados. Mantenha cada proposta com seu próprio dicionário. Salve cópias criptografadas dos dicionários antes de encerrar a sessão ou transferir os trabalhos.

![Por agente · Comparar agentes](../media/veil-agents-pt-BR.png)

O exemplo atribui 7% ao Codex, 9% ao Claude Code e 8% ao Antigravity. Trata-se de entradas de teste. Compare as propostas com o mesmo commit inicial. Escolha a alteração de 8% e execute os testes do projeto antes de commitar.

![Recuperar alterações](../media/veil-review-pt-BR.png)

### O modo Ultra usa menos tokens?

Abra [a comparação de tokens](../media/veil-tokens-pt-BR.png). Compare o Ultra com o mascaramento padrão **e** o original. Aliases mais curtos podem reduzir o custo do mascaramento, ainda que um arquivo pequeno possa exigir mais tokens do que o original. Os valores variam conforme o tokenizer e os aliases. Eles não medem os custos dos provedores nem a qualidade das respostas.

![Novos nomes alternativos · Estimativa de token](../media/veil-tokens-pt-BR.png)

<a id="v-demo"></a>

## Demonstração · Mascaramento e restauração

Teste o ciclo completo sem modelo na demonstração integrada. O projeto Moonpost disponível para download propõe outra tarefa.

1. **Demonstração → Prévia da cópia** · `Reserve.swift`

   ![1 · Veil](../media/veil-home-pt-BR.png) ![1 · Branch e arquivos](../media/veil-scope-pt-BR.png)

2. **Revise e crie… → Comparar → Criar cópia** · Confirme a prévia, crie a pasta e substitua apenas `+` por `-` no arquivo Swift exportado.

   ![2 · Revise e crie… → Comparar → Mostrar original](../media/veil-compare-pt-BR.png)

3. **Verificar edições → Salvar separadamente…** Escolha uma pasta escrevível fora da origem e da cópia do agente.

   ![3 · Recuperar alterações](../media/veil-review-pt-BR.png)

4. **Abrir resultado** · Compare os dois arquivos. Só o operador deve mudar na proposta salva. O repositório de exemplo continua com `+`.

   ![4 · Abrir resultado](../media/veil-saved-pt-BR.png)

<a id="v-audit"></a>

## Verificação de privacidade · Motivos para pular

Faça duas verificações usando os mesmos termos. Um termo encontrado apenas na pasta pode estar em um arquivo ignorado ou em uma alteração sem commit.

1. **Ferramentas → Verificação de privacidade → Pasta** · Inclui arquivos ocultos, edições locais e arquivos ignorados pelo Git. Pula metadados do .git.

   ![1 · Veil](../media/veil-home-pt-BR.png)

2. **Branch Git** · Verifica o ponto de uma branch local sem alterar a branch. Exclui histórico e edições locais.

3. **Nomes adicionais para encontrar** · Marcas, clientes ou nomes internos separados por vírgula. `Moonpost, Skylark`. Use até 128 nomes, incluindo termos de política, com até 256 bytes por nome.

   ![2–3 · Verificação de privacidade](../media/veil-scan-pt-BR.png)

4. **Verificar → Revise primeiro** · Revise segredos potenciais e correspondências para termos personalizados primeiro.

5. **Pular** · Revise itens pulados separadamente. Verifica nomes de arquivos e texto em UTF-8, até 1 MiB por arquivo, em busca de chaves, senhas, endereços, caminhos locais, metadados e caracteres ocultos. Até 100.000 itens e 256 MiB de conteúdo.

   ![4–5 · Verificação de privacidade · Motivos para pular](../media/veil-audit-pt-BR.png)

**Relatório · PDF / TXT** · Os filtros da lista não limitam o relatório. Os relatórios usam códigos e números de linha sem caminhos ou conteúdo de arquivo. O Veil armazena os resultados apenas na memória.

![Relatório · PDF / TXT](../media/veil-audit-report-pt-BR.png)

**Limpar resultado** · Isso limpa os resultados e as configurações de verificação. Arquivos e relatórios salvos permanecem no disco.

Esta verificação não oferece garantia de 100%. Revise os arquivos manualmente antes de compartilhá-los.

<a id="v-scope"></a>

## Branch e arquivos · Dependências

Arraste uma pasta Git ou pressione ⌘O. Selecione uma ramificação e arquivos de um único commit. A cópia exclui edições locais.

1. **Pesquise caminhos** · `Reserve.swift`. Confira o ID do commit. A busca por um arquivo mantém as seleções anteriores.

2. **Só selecionados** · Selecione até 40 arquivos totais de 1 MiB. Para código complexo, reduza a seleção.

   ![1–2 · Pesquise caminhos](../media/veil-scope-pt-BR.png)

3. **Ferramentas → Dependências → Arquivo inicial → Procurar dependências** · Marque primeiro os arquivos candidatos. Escolha o arquivo inicial e examine o subconjunto sugerido. Resolva manualmente as importações que faltam.

4. **Substituir seleção e revisar** · O Veil lê apenas os arquivos selecionados do commit. As sugestões de dependência são aproximadas. Revê-los e realize testes.

   ![3–4 · Branch e arquivos · Dependências](../media/veil-context-pt-BR.png)

**Nenhum arquivo corresponde a esses filtros** · **Mostrar todos os arquivos** · Se não conseguir selecionar um arquivo, confira a extensão e o tamanho. Arquivos vazios ou acima de 256 KiB ficam de fora. Desmarque outros arquivos para liberar espaço. O número e o tamanho total de arquivos estão limitados.

**Recarregar ramificações e limpar seleção** · A branch foi alterada. Atualize a lista e selecione a branch novamente.

<a id="v-numbers"></a>

## Política de mascaramento · Tratamento de números

Ajuste a política antes da prévia. Para uma taxa confidencial como `0.17`, decida se o agente precisa do valor real.

1. **Ferramentas → Política de mascaramento** · Padrão preserva números simples. Rígido preserva números curtos. Máximo substitui todos os números. Confira os cálculos após restaurar.

   ![1 · Ferramentas → Política de mascaramento](../media/veil-policy-pt-BR.png)

2. **Personalizado → Tratamento de números** · Reduza o limite de arquivos para uma tarefa específica. Mantenha a verificação pelo compilador se estiver disponível.

   ![2 · Personalizado → Tratamento de números](../media/veil-numbers-pt-BR.png)

3. **Termos restritos, um por linha** · `Moonpost` ↵ `Skylark`.

4. **Aplicar política** · O administrador pode definir limites mais rigorosos. Essas configurações permanecem até que a janela seja fechada.

   ![3–4 · Termos restritos, um por linha](../media/veil-terms-pt-BR.png)

**Prévia da cópia → Relatório de privacidade → Comparar** · A estrutura do código e as dependências podem identificar o projeto. Este relatório abrange apenas arquivos. Revise o prompt separadamente.

![Revise e crie… → Comparar → Mostrar original](../media/veil-compare-pt-BR.png)

<a id="v-rotation"></a>

## Novos nomes alternativos · Estimativa de token

Antes de criar a pasta, teste outro conjunto de nomes e compare os resultados.

1. **Ferramentas → Política de mascaramento → Privacidade avançada → Por sessão** · Cada sessão recebe um dicionário atualizado. Transferir para Veil ou Guard mantém o dicionário.

   ![1 · Ferramentas → Política de mascaramento → Privacidade avançada → Por sessão](../media/veil-policy-pt-BR.png)

2. **Ultra · nomes curtos** · Os nomes mais comuns recebem alias mais curtos. A sua seleção de arquivos, recuo e regras de privacidade permanecem iguais. Os nomes curtos são mais propensos a se repetirem em sessões independentes. O Veil verifica sobreposições entre as cópias dos agentes na sessão aberta.

   ![2 · Ultra · nomes curtos](../media/veil-scope-pt-BR.png)

3. **Prévia da cópia → Novos nomes alternativos → Comparar cópias** · Uma estrutura de código semelhante pode revelar o projeto mesmo após mudanças nos nomes.

   ![3 · Prévia da cópia → Novos nomes alternativos → Comparar cópias](../media/veil-ultra-pt-BR.png)

4. **Relatório de privacidade → Resumo** · Compare os tokens do original, da cópia padrão e da atual. Até a cópia reduzida pode ultrapassar o original. Apenas o conteúdo do arquivo. Notificações, respostas, cache e leituras repetidas são excluídas. Modelos podem contar tokens de forma diferente.

   ![4 · Novos nomes alternativos · Estimativa de token](../media/veil-tokens-pt-BR.png)

<a id="v-export"></a>

## Antes de compartilhar · Relatório de privacidade

Examine cada arquivo localmente. Uma importação pode revelar a marca mesmo após renomear todas as funções.

1. **Verificação de retorno confirmada** · O teste confirma que o Veil pode recuperar o original antes da edição. Ele não avalia o que o revisor poderia deduzir.

   ![1 · Ultra · Novos nomes alternativos · Estimativa de token](../media/veil-ultra-pt-BR.png)

2. **Revise e crie… → Comparar → Mostrar original** · A estrutura do código e as dependências podem identificar o projeto. Revise o conteúdo e a solicitação separadamente. Este relatório abrange os arquivos preparados para exportação.

   ![2 · Revise e crie… → Comparar → Mostrar original](../media/veil-compare-pt-BR.png)

3. **Criar cópia** · Examine cada arquivo, marque a caixa de confirmação e escolha uma pasta vazia fora do repositório. Um agente local ainda pode ler o original. Para isolar o trabalho, abra apenas a cópia em uma máquina virtual com macOS.

   ![3 · Criar cópia](../media/veil-confirmation-pt-BR.png)

4. **Ferramentas → Salvar dicionário** · Para recuperar os nomes originais, use o dicionário ou o código de recuperação. Guarde os códigos fora das pastas de trabalho.

   ![4 · Retomar sessão · Cofre criptografado](../media/veil-library-pt-BR.png)

**Abrir cópia** · Compartilhe apenas a pasta gerada. Mantenha os nomes de arquivo e aliases. Verifique as edições e salve o dicionário antes de fechar.

Esta verificação não oferece garantia de 100%. Revise os arquivos manualmente antes de compartilhá-los.

<a id="v-recipients"></a>

## Por agente · Comparar agentes

Forneça a dois revisores a mesma versão inicial com dicionários separados. Selecione cada destinatário e crie uma pasta individual.

1. **Ferramentas → Política de mascaramento → Privacidade avançada → Por agente** · Cada agente tem seus próprios alias e diretório. Mude para voltar e pegar as edições desse agente.

   ![1 · Ferramentas → Política de mascaramento → Privacidade avançada → Por agente](../media/veil-policy-pt-BR.png)

2. **Codex → Claude Code → Codex** · A nova cópia usa o mesmo commit com nomes próprios e código de recuperação. As edições do primeiro agente permanecem na sua sessão atual.

   ![2 · Codex → Claude Code → Codex](../media/veil-scope-pt-BR.png)

3. **Verificar edições** · Repita a verificação para cada destinatário após salvar as edições na respectiva cópia.

   ![3 · Verificar edições](../media/veil-review-pt-BR.png)

4. **Ferramentas → Comparar agentes** · Última revisão de cada cópia. Verifique novamente após edições.

   ![4 · Por agente · Comparar agentes](../media/veil-agents-pt-BR.png)

**Encerrar sessão** · Todos os dicionários dos agentes serão fechados. Salve o código de recuperação ou o dicionário de cada cópia. As pastas permanecerão no disco.

<a id="v-zip"></a>

## Cópia para outro agente · ZIP

Para uma revisão externa, parta de uma pasta de trabalho existente. Nunca inclua o código de recuperação no arquivo a enviar.

1. **Ferramentas → Cópia para outro agente… → Agente** · Outro agente recebe uma cópia separada.

   ![1 · Ferramentas → Cópia para outro agente… → Agente](../media/veil-zip-pt-BR.png)

2. **Formatar → ZIP sem metadados de origem** · O ZIP contém apenas os arquivos previstos. As marcas de tempo originais e os dados ocultos do Finder são excluídos. O arquivo não está criptografado.

3. **Revisei a nova cópia → Criar cópia** · Uma execução externa não herda a proteção do Guard. Resuma a sessão no Veil para ativa-la.

   ![2–3 · Formatar → ZIP sem metadados de origem](../media/veil-format-pt-BR.png)

4. **Código de recuperação privado** · Armazene este código separadamente. Compartilhe apenas a cópia com o agente. Para revisar edições, selecione a mesma ramificação, arquivos e política, depois escolha Continuar. Extraia o ZIP primeiro.

   ![4 · Código de recuperação privado](../media/veil-receipt-pt-BR.png)

**Resumir… → Escolher cópia → Verificar edições** · Verifique o código de retorno, rama, commit, política e arquivos selecionados.

<a id="v-codex"></a>

## Prompt · Codex CLI

Para uma solicitação direta, use uma cópia para o Codex com o Codex CLI instalado. Confira a política antes de criar a cópia.

1. **Ferramentas → Política de mascaramento → Permitir solicitações aprovadas do Codex e rede para convidados → Aplicar política** · O Codex CLI roda neste Mac e envia a tarefa e o contexto de trabalho ao provedor. O acesso dos comandos ao original é verificado antes da execução. Este ambiente não é uma máquina virtual.

   ![1 · Prompt · Codex CLI](../media/veil-terms-pt-BR.png)

2. **Prompt → Mensagem de tarefa ou compilador → Pré-visualizar requisição exata** · Troque os nomes de clientes por funções. Remova os caminhos das mensagens do compilador e revise o texto a enviar linha por linha.

   ![2 · Prompt → Mensagem de tarefa ou compilador → Pré-visualizar requisição exata](../media/veil-draft-pt-BR.png)

3. **Revisei a solicitação e a cópia → Enviar para Codex** · Só aprove se tanto a cópia quanto a mensagem puderem sair deste Mac.

   ![3 · Revisei a solicitação e a cópia → Enviar para Codex](../media/veil-consent-pt-BR.png)

**Reescrever no Mac · Sugerir nomes** · Sugestões locais exigem o modelo on-device da Apple. Colagem manual e chats diretos estão fora do Veil.

**Solicitações de rede estão desativadas pela política desta sessão.** Salve o dicionário e confira a política antes de preparar outra sessão. Respeite as restrições do administrador.

**Solicitação interrompida** · Solicitação interrompida. Verifique quaisquer alterações já gravadas.

<a id="v-guard"></a>

## Proteger a sessão com o Guard

Abra o Guard no mesmo Mac e crie a pasta no Veil. A conexão por si só não comprova que há um instantâneo do projeto.

1. **Verificar conexão → Proteger a sessão com o Guard** · O Pulse recebe contadores. O Guard faz uma cópia antes de gravá-los no projeto.

2. **Estatísticas da sessão** · Confira o ID da sessão no Pulse. Verifique o caminho e o espaço disponível antes de autorizar a gravação.

   ![1–2 · Verificar conexão → Proteger a sessão com o Guard](../media/veil-guard-pt-BR.png)

3. **Transferir para o Guard** · Apenas a cópia ativa será transferida. Os dicionários dos demais agentes serão fechados. Salve esses dicionários ou os códigos de recuperação antes de continuar.

4. **Transferir sessão** · O dicionário, os caminhos de trabalho e as regras de recuperação passam para o outro app neste Mac. A cópia fica onde está. Após a confirmação, esta janela libera a sessão. Revise as alterações novamente antes de aplicá-las.

   ![3–4 · AI Integrity Guard · Agent Pulse](../media/veil-handoff-pt-BR.png)

**Proteção da sessão pelo Guard não confirmada** · Proteção não confirmada. Solicitações e gravações do Codex estão suspensas.

Nenhum reconhecimento. Verifique ambas as janelas antes de gravar.

<a id="v-guest"></a>

## macOS convidado · Guard

O comando para iniciar o sistema convidado fica na tela Veil do Guard. Use um destinatário compatível e uma pasta exportada.

1. **Guard · Veil → Ferramentas → macOS convidado** · Escolha uma imagem limpa de macOS com APFS sem dados pessoais. O Veil cria uma cópia. Nenhum filtro de sistema está ativo. NAT pode acessar endereços locais.

2. **Agente → Permitir rede para convidados por meio de NAT** · Para uma tarefa local, deixe a rede desligada. Nunca monte o repositório original no sistema convidado.

3. **Escolha a base e inicie a cópia** · No sistema convidado, copie os arquivos de `Input` para `Export/Project`. Abra o Terminal em `Export/Project` e inicie o agente. Desligue o sistema convidado após a edição.

   ![1–3 · macOS convidado · Guard](../media/veil-guest-pt-BR.png)

4. **Resultado de importação** · Revise os arquivos devolvidos e rejeite inclusões inesperadas.

   ![4 · Resultado de importação](../media/veil-review-pt-BR.png)

<a id="v-return"></a>

## Recuperar alterações · Regras de recuperação

Se um identificador novo ou um arquivo renomeado impedir a revisão, mantenha a pasta editada. Confira o destinatário e o código de recuperação.

1. **Verificar edições** · Manter o conjunto de arquivos original. Verifique nomes, tamanhos, links e arquivos extras.

   ![1 · Verificar edições](../media/veil-review-pt-BR.png)

2. **Ferramentas → Regras de recuperação** · Defina seus próprios caminhos para arquivos novos e renomeações, aliases para excluir e nomes locais para novos símbolos. Nunca cole regras fornecidas por um agente.

3. **Salvar regras → Verificar edições** · Por exemplo, associe o identificador novo `extra` a `amount` apenas se esse nome estiver livre. Revise as diferenças novamente.

   ![2–3 · Ferramentas → Regras de recuperação](../media/veil-rules-pt-BR.png)

`{"create":{},"delete":[],"rename":{},"names":{"extra":"amount"}}`

Placeholder desconhecido ou danificado. Peça ao agente para preservar aliases e delimitadores de string.

Nome ambíguo ou novo. Especifique um alias ou adicione um nome nas regras de retorno.

**Recuperação pausada** · Mantenha sua cópia e o código de recuperação privado. Verifique o motivo acima.

<a id="review-changes"></a>

## Mostrar espaços em branco

**Verificar edições → Apenas alterações** · Depois da verificação, use as setas abaixo da lista para mudar de arquivo e as que ficam acima do código para navegar pelas alterações.

![Recuperar alterações](../media/veil-review-pt-BR.png)

**Mostrar espaços em branco** · Confira os recuos e fins de linha. As marcas aparecem automaticamente se apenas espaços ou caracteres ocultos mudaram.

![Mostrar espaços em branco](../media/veil-whitespace-pt-BR.png)

**Revise o plano do projeto…** · Por exemplo, mantenha o novo multiplicador e pule uma alteração sem relação em outro trecho. Salve separadamente os arquivos restaurados inteiros. Para trechos, exclusões ou mudanças de nome, revise o plano antes de confirmar. Ao renomear, ambos os caminhos são selecionados.

![Revise o plano do projeto](../media/veil-plan-pt-BR.png)

<a id="v-apply"></a>

## Revise o plano do projeto · Desfazer

Para testar parte da correção, marque os trechos e confira o plano. Para uma proposta separada, selecione arquivos inteiros.

1. **Verificar edições → Salvar separadamente…** Salvar em uma pasta separada exige arquivos inteiros, sem exclusões.

   ![1 · Verificar edições → Salvar separadamente…](../media/veil-review-pt-BR.png)

2. **Revise o plano do projeto…** Confira o repositório, a branch e o commit. Leia cada inclusão, substituição e exclusão. Pare se outra pessoa tiver editado as mesmas linhas. Resolva as alterações estagias do Git antes de gravar.

3. **Aprovo as alterações listadas → Gravar no projeto** · O Veil salva um backup criptografado antes de gravar. Para desfazer, é preciso acessar o Chaves. Nenhum commit é criado. Examine as alterações no Git e execute seus testes.

   ![2–3 · Revise o plano do projeto](../media/veil-plan-pt-BR.png)

4. **Ferramentas → Cofre criptografado → Backups → Revistar desfazer** · Backup. Abra o repositório correspondente para desfazer.

   ![4 · Ferramentas → Cofre criptografado → Backups → Revistar desfazer](../media/veil-undo-pt-BR.png)

**Gravação direta pelo Guard** · Transfira esta sessão para o Guard para gravar no projeto

**Mesclar edições não sobrepostas antes da revisão** · Conteúdo alterado. Atualize a prévia ou revise um merge de três vias.

<a id="v-recovery"></a>

## Retomar sessão · Cofre criptografado

Use uma sessão salva ou seu código privado. Outra cópia da mesma branch terá outros aliases.

1. **Ferramentas → Cofre criptografado → Ajustes → Salvar dicionários automaticamente** · Aplica-se a pastas novas no workspace. O Veil criptografa dicionários neste Mac e oferece recuperação após interrupção. Para exportações ZIP, salve o código de retorno separadamente.

   ![1 · Ferramentas → Cofre criptografado → Ajustes → Salvar dicionários automaticamente](../media/veil-retention-pt-BR.png)

2. **Sessões → Abrir** · Abra o cofre e escolha uma cópia salva. Nenhum agente será iniciado automaticamente.

3. **Escolha novos caminhos…** Se os caminhos mudaram, escolha o repositório e copie a pasta novamente no cofre.

   ![2–3 · Sessões → Abrir](../media/veil-library-pt-BR.png)

4. **Resumir… → Escolher cópia** · Selecione os mesmos arquivos e commit. Insira o código privado e escolha a pasta contendo as edições.

   ![4 · Resumir… → Escolher cópia](../media/veil-scope-pt-BR.png)

**Sessão rejeitada. Verifique a ramificação, a cópia e a política.** Verifique o código de retorno, rama, commit, política e arquivos selecionados.

**Excluir registro** · O workspace, códigos de retorno e backups permanecem disponíveis.

<a id="v-vault"></a>

## Gerenciar dados · Cofre do Veil

Dicionários salvos, backups e o journal local. Veil e Guard em modo independente usam vaults separados.

1. **Ferramentas → Gerenciar dados… → Exportar…** O arquivo inclui registros não vencidos. Mova os projetos originais, pastas de agente e edições separadamente. As datas de validade permanecem as mesmas. Exiba ou copie a chave, depois salve em um local seguro.

   ![1 · Gerenciar dados · Cofre do Veil](../media/veil-vault-pt-BR.png)

2. **Chave salva → Escolha a pasta e exporte…** Cada arquivamento recebe uma nova chave. É necessária para abrir o arquivamento. Salvar a chave separadamente do arquivamento.

   ![2 · Chave salva → Escolha a pasta e exporte…](../media/veil-export-pt-BR.png)

3. **Importar… → Escolha um arquivo de arquivamento… → Chave de arquivamento → Verificar arquivação** · Antes de importar, confira a chave e os registros que serão adicionados. Mantenha o cofre original até verificar a exportação.

4. **Importar** · Abra apenas arquivos que você mesmo criou. Importações não alteram projetos e ignoram registros idênticos.

   ![3–4 · Importar… → Escolha um arquivo de arquivamento… → Chave de arquivamento → Verificar arquivação](../media/veil-import-pt-BR.png)

**Limpar tudo…** Isso exclui todos os dicionários, backups e eventos neste cofre do Veil. Você não poderá mais retomar essas sessões nem desfazer gravações usando esses backups. As pastas compartilhadas e os arquivos ZIP separados permanecerão no disco. Digite a palavra exibida somente se quiser apagar o cofre inteiro.

![Limpar tudo…](../media/veil-clear-pt-BR.png)

**Chave incorreta, arquivo danificado ou formato de arquiva incompatível.** Verifique o acesso à chave e ao arquivamento. Faça uma cópia de segurança antes da recuperação.

<a id="v-diagnostics"></a>

## Diagnóstico · Relatórios

Verifique a integridade do sistema antes de uma tarefa longa. Se faltarem estimativas, confira o contador de tokens antes de mudar a política de mascaramento.

1. **Diagnóstico** · Este check de vault analisa até um registro. Exporte o arquivo para verificar todos os registros.

   ![1 · Diagnóstico](../media/veil-components-pt-BR.png)

2. **Diagnóstico em JSON…** Apenas verifique resultados e contagens. Sem caminhos, conteúdos de arquivos ou chaves.

   ![2 · Diagnóstico em JSON…](../media/veil-details-pt-BR.png)

3. **Relatório → Relatar conteúdo** · Abra o relatório após preparar a cópia. Selecione só os números que deseja compartilhar. Para uma nota curta, escolha TXT.

4. **Formatar · PDF / TXT** · Caminhos, código e chaves estão excluídos. O arquivo exportado não está criptografado.

   ![3–4 · Diagnóstico · Relatórios](../media/veil-report-pt-BR.png)

**Veil → Envie feedback…** Descreva o problema sem comandos, código ou marcação. Seu feedback é encaminhado para o desenvolvedor. Nenhum arquivo ou log é anexado.

![Veil → Envie feedback…](../media/veil-feedback-pt-BR.png)

<a id="v-updates"></a>

## Integridade do App · Atualizações do Veil

Se o Veil antigo não conseguir atualizar, instale a versão atual manualmente uma vez. Salve os dicionários, encerre o Veil e substitua o app em Aplicativos. Abra o app de novo e confira a versão.

Salve os dicionários e feche o projeto antes de atualizar. Consulte as verificações da versão instalada.

1. **Veil → Segurança e Privacidade → Verificar localmente** · Os relatórios estão disponíveis apenas quando publicados para esta versão. Assinatura válida não garante privacidade.

2. **Comparar com o GitHub** · O GitHub recebe uma solicitação pela versão do rótulo. Os checksums são comparados nesse Mac.

   ![1–2 · Integridade do App](../media/veil-privacy-pt-BR.png)

3. **Verificar atualizações…** O Veil só será reiniciado quando nenhum projeto estiver aberto. Verificações de atualização não enviam arquivos ou dicionários para o GitHub.

   ![3 · Veil → Verificar atualizações…](../media/veil-updates-pt-BR.png)

Checksums diferem. Pare de compartilhar projetos e reinstale a versão assinada.

**Modo offline** · Verificações de rede e entrega de feedback são pausadas. Você ainda pode verificar localmente a assinatura. Apenas este app fica offline. Os agentes, navegadores, serviços do sistema e outros aplicativos podem continuar conectados.

<a id="connected"></a>

## Proteja a sessão com o Guard

1. Abra versões compatíveis dos dois aplicativos sob o mesmo usuário do macOS. Preparar uma cópia mascarada fora do repositório original.

   ![1 · Ultra · Novos nomes alternativos · Estimativa de token](../media/veil-ultra-pt-BR.png)

2. Escolha **Proteja esta sessão com o Guard**. Aguarde a confirmação e verifique o ID da sessão no Agent Pulse. Verifique o status real do snapshot antes de contar com a recuperação.

   ![2 · Proteger a sessão com o Guard](../media/veil-guard-pt-BR.png)

3. Para um [handoff](../media/veil-guard-pt-BR.png), salve os dicionários ativos antes. Escolha **Transferir para Guard**. O aplicativo receptor reutiliza a cópia e os alias. Revise sua seleção novamente. A permissão de escrita não é transferida.

   ![3 · AI Integrity Guard · Agent Pulse](../media/veil-handoff-pt-BR.png)

4. Revise as alterações propostas no Guard. Verifique os caminhos e faça uma cópia de segurança antes de aprovar uma gravação, ou salve separadamente. Se o espaço for baixo ou o original tiver sido modificado, pare e reavaliar.

   ![4 · Revise o plano do projeto](../media/veil-plan-pt-BR.png)

<a id="recovery"></a>

## Continue após uma pausa

Use **Verificação de Saúde** para verificar o Git, as políticas locais, o tokenizer e o processo de recuperação antes de uma tarefa longa. Em **Ferramentas → Política de Máscara → Privacidade Avançada**, escolha como os nomes serão atribuídos. Uma nova preparação gera aliases frescos. Reaberta uma sessão existente mantém seu dicionário.

![Diagnóstico](../media/veil-components-pt-BR.png) ![Retomar sessão · Cofre criptografado](../media/veil-library-pt-BR.png)

Em **Ferramentas → Gerenciar dados…**, exporte o cofre e mantenha a chave separadamente. Verifique o arquivo antes de apagar os dados. Se uma sessão foi interrompida, reabra o comprovante e verifique o commit e o workspace antes de importar as edições.

![Gerenciar dados · Cofre do Veil](../media/veil-vault-pt-BR.png)

<a id="shortcuts"></a>

## Atalhos e preferências

Use estes atalhos no app. Feche os diálogos abertos primeiro. A pesquisa abrange a lista atual.

- `⌘O` · Escolher repositório
- `⌘K` · Encontrar um comando
- `⌘F` · Buscar

![Veil](../media/veil-home-pt-BR.png)

### Tema

Sistema · Claro · Escuro · MIL

![Acessibilidade](../media/veil-accessibility-pt-BR.png)

### Veil → Verificar atualizações…

Conclua as tarefas e salve o trabalho antes de atualizar. Abra o app novamente em Aplicativos e confira a versão.

![Veil → Verificar atualizações…](../media/veil-updates-pt-BR.png)

### Veil → Envie feedback…

Informe a versão, os passos e o resultado esperado. Remova caminhos privados, chaves e texto do projeto antes de enviar.

![Veil → Envie feedback…](../media/veil-feedback-pt-BR.png)

<a id="accessibility"></a>

## Acessibilidade

**Tema → Acessibilidade** · Escolha um perfil de visão de cores ou o modo monocromático. Ative as formas e aumente o contraste. Cada app tem seus próprios ajustes.

![Acessibilidade](../media/veil-accessibility-pt-BR.png)

**Paleta de cores**

- Protanopia · vermelho

- Deuteranopia · verde

- Tritanopia · azul

- Monocromático

- Usar formas e padrões

- Aumentar contraste

<a id="terminal"></a>

## Terminal e MCP

A partir da pasta Moonpost extraída, após criar a branch de demonstração, execute esses testes locais.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

![CLI · --help](../media/cli.png)

O exemplo do CLI utiliza as regras integradas e marca três arquivos. O quarto match na tela é resultado da adição do nome `Moonpost`.

Use `"$veil" --help` para seleção de escopo, pacotes criptografados, revisão de propostas, relatórios e recuperação. O CLI mantém registros de sessão separados do aplicativo. Uma configuração básica do MCP não concede acesso a pastas arbitrárias.

No Guard, abra **Ajustes → Diagnóstico → Configurar o MCP** e configure Guard e Veil separadamente para o mesmo cliente. Reinicie o cliente e confira `guard_status` e `veil_status`. Para uma transferência protegida, ative **Tarefas protegidas com aprovação** nos dois servidores, reinicie o cliente e confira `guard_preflight` e `veil_connected`.

![Veil · MCP](../media/veil-mcp-pt-BR.png)

Para Antigravity, Claude Code, Gemini CLI ou Kiro, `veil run` prepara uma transferência de uso único. Confira o código, o destinatário, a tarefa mascarada e os arquivos antes de aprovar. Sem resposta, a solicitação expira em 120 segundos. Cancele solicitações inesperadas.

![Prompt → Mensagem de tarefa ou compilador → Pré-visualizar requisição exata](../media/veil-draft-pt-BR.png)

<a id="cli-reference"></a>

## Referência da CLI

Execute os exemplos no Terminal. Substitua os campos em maiúsculas pelos seus valores. Coloque entre aspas os caminhos com espaços.

Trabalhe no repositório Moonpost. Use uma branch local e caminhos relativos. Mantenha recibos, IDs e diferenças em sigilo.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" --version
"$veil" branches "$PWD"
"$veil" files "$PWD" flight/reserve
"$veil" --ultra preview "$PWD" flight/reserve Reserve.swift
printf '%s' 'demo@example.invalid' | "$veil" scan
```

![CLI · --help](../media/cli.png)

| Comando | Resultado |
| --- | --- |
| `--version` · `--help` | Confira a versão instalada e os argumentos aceitos. |
| `scan` | Analise até 12.000 bytes UTF-8 da entrada padrão. |
| `audit FOLDER [LOCAL_BRANCH]` | Examine uma pasta ou o commit de uma branch. Confira os itens ignorados mesmo em caso de sucesso. |
| `branches REPO` · `files REPO BRANCH` | Liste as branches com seus commits ou os arquivos disponíveis para seleção. |
| `scope REPO BRANCH ROOT FILE...` | Estime as dependências dentro da seleção. |
| `preview REPO BRANCH FILE...` | Confira o conteúdo mascarado e compare os tokens. |
| `privacy REPO BRANCH FILE...` | Consulte o resumo de riscos. Verifique os arquivos manualmente. |
| `report pdf NEW_FILE REPO BRANCH FILE...` · `report txt NEW_FILE REPO BRANCH FILE...` | Salve um resumo em um novo arquivo. |
| `export REPO BRANCH PARENT FILE...` · `pack REPO BRANCH PARENT FILE...` | Crie uma pasta de trabalho ou um ZIP sem criptografia. Guarde o recibo separadamente. |
| `connected` · `run REPO BRANCH [FILE...]` | Verifique o Guard e envie a tarefa pela entrada padrão. O Codex é executado diretamente após a aprovação. Outros clientes compatíveis usam um código de uso único. |
| `check REPO BRANCH RECEIPT KIND FILE...` | As verificações locais exigem aprovação e podem executar código do projeto. |
| `undo REPO BACKUP_ID` | Veja primeiro a prévia da reversão. A confirmação grava as alterações. |
| `sample PARENT WIDTH HEIGHT` | Gere arquivos de teste. |
| `--consent diagnostics` | Mostre os dados de diagnóstico agregados com consentimento. |
| `mcp-config` | Mostre a configuração do cliente. Reinicie o cliente após a alteração. |
| `mcp` · `mcp REPO BRANCH FILE...` · `--workflow mcp` | Servidor local pela entrada e saída padrão. Control-D encerra um teste manual. |

**KIND** · `typecheck`, `swiftTest`, `swiftBuild`.

Uma auditoria bem-sucedida gera um relatório. Confira `flagged`, `skipped`, `truncated`, `detailsOmitted`. Compare a pasta com a branch para detectar edições locais.

```sh
"$veil" audit "$PWD"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
```

### RECEIPT · WORKSPACE

Coloque as opções antes do comando. Após a exportação, use o mesmo commit, arquivos, configurações e recibo privado. Revise o plano de novo se houver mudanças. Nunca automatize a aprovação.

| Comando | Resultado |
| --- | --- |
| `review REPO BRANCH RECEIPT WORKSPACE FILE...` · `restore REPO BRANCH RECEIPT WORKSPACE PARENT FILE...` | Revise as alterações ou salve os arquivos restaurados separadamente. |
| `plan REPO BRANCH RECEIPT WORKSPACE FILE...` · `apply REPO BRANCH RECEIPT WORKSPACE FILE...` | Leia o plano. Aprove apenas o hash exato que você verificou. A aplicação do plano modifica o original. |
| `prompt REPO BRANCH RECEIPT WORKSPACE FILE...` · `codex REPO BRANCH RECEIPT WORKSPACE FILE...` | Leia a tarefa da entrada padrão. Confira a prévia antes de enviar ao Codex. |
| `reply REPO BRANCH RECEIPT WORKSPACE FILE...` | Restaure os nomes em uma resposta lida da entrada padrão. |
| `archive REPO BRANCH RECEIPT WORKSPACE FILE...` · `list` · `resume SESSION_ID` · `reconnect SESSION_ID` · `revoke SESSION_ID` | Salve, liste, retome ou transfira sessões para revisão. A revogação impede recuperar a sessão. |

![Branch e arquivos](../media/veil-scope-pt-BR.png)

### Opções

`veil [OPTIONS] COMMAND [ARGS...]`

| Opções | Resultado |
| --- | --- |
| `policy JSON` · `--policy JSON` | Mantenha a mesma política durante toda a sessão. |
| `--ultra` · `--agent NAME` | Aliases curtos ou uma cópia por destinatário. |
| `--compiler` · `--stub PATH` | Exija verificações do compilador ou um substituto fixo para uma dependência. |
| `--decisions JSON` | Decisões locais sobre arquivos e nomes. |
| `--pick PATH` · `--hunk PATH INDEX` · `--merge` | Escolha caminhos ou alterações numeradas a partir de zero. Mescle apenas mudanças sem sobreposição. |
| `--approve DIGEST` | Vincule a aprovação ao hash exibido. |
| `--codex PATH` | Executável local confiável do Codex. |

**NAME** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`, `cursor`, `local`, `other`. **run** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`.

![Política de mascaramento](../media/veil-policy-pt-BR.png)

### Exemplo · --policy

Guarde o arquivo JSON fora do projeto e informe o caminho. A política da máquina pode impor limites mais rígidos.

```json
{
  "version": 1,
  "level": "strict",
  "forbidden": ["Moonpost"],
  "retentionDays": 7,
  "permitModel": false,
  "requireCompiler": false,
  "maxFiles": 40
}
```

<a id="mcp-tools"></a>

## Ferramentas MCP

O cliente pode encaminhar os resultados. Não inclua segredos nos argumentos.

Mostre a configuração do cliente. Reinicie o cliente após a alteração.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" mcp-config
```

![Veil · MCP](../media/veil-mcp-pt-BR.png)

### Codex · TOML

```toml
[mcp_servers.veil]
command = "/Applications/Veil.app/Contents/MacOS/veil"
args = ["mcp"]
```

| Acesso | Resultado |
| --- | --- |
| `veil_status` | Nível de acesso e versão. |
| `veil_scan {"text":"demo@example.invalid"}` | Analise o texto enviado, até 12.000 bytes UTF-8. O cliente já vê esse texto. |

### veil_privacy

Seleção fixa na inicialização. Reinicie o servidor para mudar os arquivos.

![Verificação de privacidade · Motivos para pular](../media/veil-audit-pt-BR.png)

```toml
args = ["mcp", "/absolute/path/to/Moonpost", "flight/reserve", "Reserve.swift"]
```

| MCP | Resultado |
| --- | --- |
| `veil_privacy` | Consulte o resumo de riscos. Verifique os arquivos manualmente. |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | Texto ou PDF em base64. |

### --share-masked

Só permita ler conteúdo mascarado após a revisão e com `"permitModel": true`.

```text
veil --policy JSON --share-masked mcp REPO BRANCH FILE...
```

![Revise e crie… → Comparar → Mostrar original](../media/veil-compare-pt-BR.png)

| MCP | Resultado |
| --- | --- |
| `veil_files` · `veil_read {"id":"1"}` | Liste os aliases e leia pelo ID. Para continuar, passe `nextOffset` como `offset`. |

### --workflow

```toml
args = ["--workflow", "mcp"]
```

`mode` · `standard`, `ultra`. `veil_accept` · `claude`, `gemini`, `antigravity`, `kiro`.

![Proteger a sessão com o Guard](../media/veil-guard-pt-BR.png)

| MCP | Resultado |
| --- | --- |
| `veil_connected` | Verifique a conexão com o Guard. |
| `veil_accept {"agent":"kiro","code":"CODE"}` · `veil_start {"task":"Review 0.05","mode":"ultra"}` | Aceite a transferência em até três minutos ou comece com uma tarefa sem segredos. Confirme localmente. |
| `veil_files` · `veil_read {"id":"1"}` | Liste os aliases e leia pelo ID. Para continuar, passe `nextOffset` como `offset`. |
| `veil_submit {"id":"1","text":"MASKED_FILE_TEXT"}` | Envie o arquivo mascarado completo para a memória. |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | Texto ou PDF em base64. |
| `veil_review` · `veil_end` | Envie para revisão sem aplicar ou descarte as alterações pendentes. |

Comece com `veil_start` ou `veil_accept`. Mantenha o mesmo servidor aberto até a revisão. Confirme novamente o acesso após 15 minutos de inatividade. Uma falha faz perder as edições na memória. Se o Guard reiniciar, verifique o instantâneo e abra uma nova sessão.

Essas configurações valem apenas para este servidor. Verifique à parte as outras permissões do cliente sobre os arquivos e o shell.

### Se faltar uma ferramenta

Troque os argumentos na entrada existente sem adicionar outro servidor. Reinicie o cliente e liste as ferramentas. Verifique o caminho do executável depois de atualizar. Para desconectar, remova a entrada e reinicie o cliente.

<a id="offline"></a>

## Modo offline

Abra **Veil → Segurança e Privacidade** para ver o que permanece no seu Mac, quando o aplicativo se conecta e como verificar a cópia instalada. Ative o **modo offline** para pausar os checks de atualização, downloads, verificações de integridade remota e envio de feedback. Você poderá continuar verificando a assinatura local. Um agente com acesso ao seu projeto original poderá ainda lê-lo.

![Modo offline](../media/veil-privacy-pt-BR.png)

Habilite-o separadamente em cada aplicativo. Ele não isolará outros agentes, navegadores ou serviços do sistema. Desative para receber atualizações novamente.

<a id="cancel"></a>

## Controle uma tarefa em execução

- Lendo um repositório, escaneando por detalhes privados e preparando uma cópia exibe o passo atual, um indicador de loading e o tempo decorrido. Pressione Cancelar ou ESC para sair de uma revisão pendente. Resultados atrasados não podem reabrir um painel desconsiderado nem sobrescrever uma seleção mais recente.
- As janelas do CLI e do MCP exibem o tempo restante. O Veil recusa uma solicitação com contexto mascarado após 120 segundos sem aprovação ou se o cliente MCP desconectar.
- Após parar um agente, aguarde que o processo seja encerrado antes de reutilizar a pasta. Verifique a conexão do Guard antes de iniciar outra execução protegida.

![Controle uma tarefa em execução](../media/veil-progress-pt-BR.png)

<a id="release"></a>

## Notas da versão

[Notas da versão · v0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)

[Mostrar espaços em branco](#review-changes) · Depois da verificação, use as setas abaixo da lista para mudar de arquivo e as que ficam acima do código para navegar pelas alterações.

![Mostrar espaços em branco](../media/veil-whitespace-pt-BR.png)

[Acessibilidade](#accessibility) · Escolha um perfil de visão de cores ou o modo monocromático. Ative as formas e aumente o contraste. Cada app tem seus próprios ajustes.

![Acessibilidade](../media/veil-accessibility-pt-BR.png)

### Instale


Use o DMG assinado no Apple Silicon com macOS 14 ou posterior. O aplicativo também utiliza o DMG para atualizações automáticas. O ZIP contém o mesmo aplicativo para instalação manual. Para verificar o disco de imagem, baixe `SHA256SUMS` no mesmo diretório e execute o comando lá.

![Veil → Verificar atualizações…](../media/veil-updates-pt-BR.png)

```sh
grep '  Veil-0.24.2.1-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

Nenhuma verificação garante 100% de privacidade. Leia o código mascarado e a tarefa antes de compartilhá-los.
