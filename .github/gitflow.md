# GitFlow - exemplo de uso (template)
Este diretório contém um guia e exemplos de commits para utilizar GitFlow no projeto.

Branches:
- `main` — branch de produção (deploy via GitHub Pages).
- `develop` — branch de desenvolvimento.
- `feature/<nome>` — novas features.
- `release/x.y.z` — preparação de releases.
- `hotfix/x.y.z` — correções em produção.

Exemplo de fluxo:
1. `git checkout develop`
2. `git checkout -b feature/doacao-form`
3. [trabalha] -> `git commit -m "feat(doacao): implementar validação do formulário"`
4. `git checkout develop` -> `git merge --no-ff feature/doacao-form`
5. `git checkout -b release/1.0.0`
6. `git tag -a v1.0.0 -m "Release 1.0.0"`
7. `git checkout main` -> `git merge --no-ff release/1.0.0` -> `git push`

Commits semânticos (exemplos):
- `feat(doacao): adicionar salvamento de rascunho no localStorage`
- `fix(form): corrigir validação de email`
- `chore(release): bump version 1.0.0`
