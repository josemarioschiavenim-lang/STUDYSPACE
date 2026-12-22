# STUDYSPACE v7 — relatório de revisão

## Resultado
A suíte de interação foi executada duas vezes. As duas execuções concluíram os 19 cenários abaixo sem erros de JavaScript reportados pelo navegador de teste.

## Cenários executados em cada rodada
1. Abertura da tela de login.
2. Criação de conta e atualização do perfil.
3. Alternância para Semestres e conferência das abas de conteúdos e notas.
4. Alternância para Bimestres e conferência das quatro abas.
5. Alternância para Trimestres e conferência das três abas.
6. Alternância para Quadrimestres e conferência das três abas.
7. Criação de conteúdo.
8. Geração automática de sessões no planner.
9. Marcação de sessão como concluída.
10. Criação de avaliação e cálculo da média ponderada.
11. Navegação do calendário, 42 células válidas e datas corretas na virada de ano.
12. Validação de duração de sessão inválida.
13. Bloqueio da rota administrativa na versão sem backend.
14. Exportação de backup.
15. Troca de conta e separação dos dados locais.
16. Logout.
17. Novo login e preservação dos dados da conta.
18. Persistência do marcador de sessão e chave de dados por conta.
19. Layout mobile e abertura do menu lateral.

## Verificações adicionais
- `node --check js/app.js`: aprovado.
- PBKDF2 com salt aleatório e 310.000 iterações: verificação positiva e senha incorreta rejeitada em teste separado com WebCrypto do Node.
- Integridade do ZIP: conferida após a compactação.

## Limitações do teste
Os testes de interface foram executados em navegador headless com armazenamento e WebCrypto simulados no documento de teste, pois o ambiente de execução bloqueia navegação local/localhost. A derivação PBKDF2 foi verificada separadamente com a implementação WebCrypto real do Node. Isso não equivale a um teste de produção com backend.

## Segurança administrativa
O projeto ainda é estático e salva contas no navegador. Não há uma base central de usuários nem uma identidade administrativa verificável no servidor. Por isso, a área de administração não foi liberada: fazê-lo com uma simples condição JavaScript permitiria contornar a restrição. Para listar e-mails de usuários reais, administrar acessos ou redefinir credenciais, é necessário backend com autenticação, autorização por função e auditoria. Senhas nunca devem ser exibidas.
