# STUDYSPACE

Site pessoal de organização escolar feito com HTML, CSS e JavaScript puro.

## Como executar
1. Extraia a pasta `STUDYSPACE`.
2. Abra a pasta no Visual Studio Code.
3. Instale a extensão **Live Server** (se ainda não tiver).
4. Clique com o botão direito em `index.html` e escolha **Open with Live Server**.

Também é possível abrir `index.html` diretamente no navegador, mas o Live Server é recomendado.

## Dados
Os dados são armazenados no `localStorage` do navegador. Use **Exportar backup** na barra lateral para guardar uma cópia JSON. Importar um backup substitui os dados atuais.

## Funcionalidades
- Dashboard com progresso geral e por trimestre.
- Cadastro, edição, exclusão e filtragem de conteúdos.
- Matérias iniciais editáveis pelo código.
- Configuração de disponibilidade por dia da semana.
- Geração automática de sessões até a data final.
- Calendário mensal e reagendamento de sessões.
- Marcação de sessões concluídas.
- Exportação e importação de backup.

## Observação
O planejador distribui os conteúdos pendentes por ordem de prioridade, dificuldade e data limite. A geração não altera os conteúdos originais. As sessões são estimativas e podem ser reorganizadas manualmente.


## Recursos adicionais
- Planilha de notas separada por primeiro e segundo semestre.
- Cadastro de provas, trabalhos, atividades, apresentações, recuperações e outros tipos de avaliação.
- Média ponderada automática com peso configurável e meta de média editável.
- Cadastro de novas matérias diretamente nos campos de matéria da Biblioteca de Conteúdos e da Planilha de Notas. A lista é compartilhada entre as duas áreas.
- Edição e exclusão de avaliações; dados incluídos no backup local.


Atualizações: a planilha de notas possui três semestres; a disponibilidade semanal nas configurações é informada em horas (convertida internamente para minutos); calendário com estilo refinado; tela de criação de conta e login local. Atenção: o login local é apenas uma barreira no navegador e não protege os dados contra acesso técnico ao dispositivo/arquivos. Para autenticação real, publique com backend e provedor de autenticação.


## Revisão técnica v7
- Corrigida a montagem de datas no calendário, inclusive na virada de ano (dias do mês anterior/posterior).
- Abas de períodos agora são geradas conforme semestre, bimestre, trimestre ou quadrimestre, incluindo quatro bimestres.
- Importação de backup valida estrutura e normaliza listas antes de substituir os dados.
- Senhas novas usam PBKDF2 com salt aleatório e 310.000 iterações; hashes SHA-256 antigos são atualizados após login bem-sucedido.
- Animações discretas respeitam a preferência do sistema por movimento reduzido.

## Versão 8 — recursos de produtividade
- **Idiomas:** português, inglês e espanhol, com preferência salva por conta.
- **Dashboard inteligente:** recomendação automática com base em prazos, conteúdos pendentes e sessões do dia.
- **Study Analytics:** tempo de estudo, sessões concluídas, conteúdos finalizados, matérias ativas e gráfico dos últimos sete dias.
- **Modo foco:** cronômetro com sessões de 25, 45 ou 60 minutos; sessões concluídas entram no histórico.
- **Planejador automático:** mantém a geração por prioridade, dificuldade, prazo, disponibilidade semanal e duração máxima de sessão.
- **Conquistas:** marcos de tempo, sessões, conteúdos e organização.
- **Temas:** escuro original, claro e automático.
- **Notificações:** lembrete de sessões do dia ao abrir o app e aviso ao concluir um bloco de foco, quando o navegador conceder permissão.
- **Administração:** aba e página removidas completamente.

As novas preferências e sessões de foco são salvas no armazenamento local da conta e incluídas no backup. Notificações dependem do suporte e das permissões do navegador; lembretes locais não funcionam como serviço de notificações em segundo plano. O idioma cobre a interface principal e elementos gerados dinamicamente, mas nomes de conteúdos cadastrados pelo usuário permanecem no idioma original.

## Versão 9 — navegação lateral
- Removida a área de Conquistas da navegação, das páginas e da lógica de atualização.
- Menu lateral agora possui rolagem vertical própria quando os itens ultrapassam a altura disponível; os controles de backup permanecem acessíveis na parte inferior.
- Mantidos o login local, a identidade visual e os demais módulos da versão anterior.
