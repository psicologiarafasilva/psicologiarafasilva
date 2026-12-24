# Site da Rafaela Silva, psicóloga

Site estático em português, feito para o atendimento de adultos em psicanálise (ansiedade, trabalho e relacionamentos). Pensado para quem chega pelo Google Ads, no celular, e ainda não fez terapia.

Quando este repositório estiver na branch `main` e o GitHub Pages estiver com **Source = GitHub Actions**, o fluxo em `.github/workflows/pages.yml` publica o site.

Endereço atual: <https://psicologiarafasilva.github.io/psicologiarafasilva/>

O domínio `psicologiarafasilva.com.br` fica para uma etapa seguinte. **Não crie um arquivo `CNAME` agora.**

## O que editar

Os textos estão no HTML. Não há etapa de build: salvou, entrou na `main`, o site atualiza.

| Arquivo | O que é |
|---|---|
| `index.html` | Página inicial |
| `ansiedade/index.html` | Página do anúncio de ansiedade |
| `relacionamentos/index.html` | Página do anúncio de relacionamentos |
| `trabalho/index.html` | Página do anúncio de trabalho |
| `privacidade/index.html` | Política de privacidade (LGPD) |
| `css/styles.css` | Cores, fontes e espaçamento. As cores principais estão no bloco `:root` no topo. O link nas páginas leva `?v=20251216c`: ao mudar o CSS, troque esse valor em todas as páginas, senão quem já visitou o site pode continuar vendo a versão antiga |
| `js/main.js` | Menu do celular e, no final do arquivo, o lugar dos IDs do Google Analytics 4 e do Google Ads. O mesmo `?v=` vale para este arquivo |
| `img/` | Foto e imagem de compartilhamento |
| `sitemap.xml` e `robots.txt` | Endereços absolutos para o Google |

Links internos são relativos (`ansiedade/`, `../css/styles.css`). Por isso o mesmo arquivo funciona na pasta do GitHub Pages e, depois, na raiz do domínio próprio.

URLs absolutas (canonical, Open Graph, JSON-LD, sitemap e robots) usam hoje o endereço do GitHub Pages. Quando o domínio entrar, troque esse endereço. Busque por:

`psicologiarafasilva.github.io/psicologiarafasilva`

e substitua por:

`psicologiarafasilva.com.br`

## WhatsApp e telefone

O número do site é **(14) 98814-0602**.

- Link: `https://wa.me/5514988140602`
- Ligação: `tel:+5514988140602`

Cada botão abre o WhatsApp com uma frase pronta. A frase está codificada no `href` (espaços viram `%20`). As frases de hoje:

- Início: “Olá, Rafaela. Vim pelo site e gostaria de conversar sobre atendimento online.”
- Ansiedade: “Olá, Rafaela. Vim pelo site, pela página de ansiedade, e gostaria de saber como começar o atendimento online.”
- Relacionamentos: “Olá, Rafaela. Vim pelo site, pela página de relacionamentos, e gostaria de saber como começar o atendimento online.”
- Trabalho: “Olá, Rafaela. Vim pelo site, pela página de trabalho, e gostaria de saber como começar o atendimento online.”
- Valores: “Olá, Rafaela. Vim pelo site e gostaria de saber sobre valores e horários.”
- Primeira vez: “Olá, Rafaela. Nunca fiz terapia e vim pelo site. Gostaria de entender como funciona.”

Para trocar uma frase, monte de novo o link em [wa.me](https://wa.me/) com o texto novo e substitua o `href`. Para trocar o número, busque `5514988140602`, `(14) 98814-0602` e `+55-14-98814-0602` (este último está no JSON-LD).

## Fotos

Há três retratos, cada um em WebP e JPG, nos tamanhos 800 e 480 px de largura. O navegador escolhe pelo `srcset`. A mesma foto não se repete na mesma página.

- `img/rafaela-800` e `rafaela-480` (800×1273): blazer verde, fundo escuro. Hero da home e a seção Sobre das outras páginas.
- `img/rafaela-laranja-800` e `rafaela-laranja-480` (800×1200): blazer cinza, fundo laranja. Sobre da home, hero de trabalho e de relacionamentos, e a imagem de compartilhamento.
- `img/rafaela-livro-800` e `rafaela-livro-480` (800×1200): com o livro. Hero de ansiedade.
- `img/og.jpg` (1200×630): cartão de compartilhamento, a partir da foto de fundo laranja.

## O que ainda precisa ser preenchido

O que já está no site, confirmado por ela: psicóloga formada em 2018 (sem o nome da faculdade), pós-graduada em Gestão Estratégica de T&D (Treinamento e Desenvolvimento), atendimento em psicanálise, e-mail psicologiarafasilva@gmail.com, adultos em sessão individual, horários de segunda a sexta, das 8h às 14h, e de segunda a quinta, das 18h às 20h.

Busque no projeto por `TODO Rafaela`. Ainda falta, e não deve ser inventado:

1. **Instituição da graduação** em Psicologia (2018). O comentário está na seção Sobre.
2. **Duração da sessão em minutos** — se quiser publicar o número. A página diz que a frequência mais comum é semanal e que a duração é combinada no início.
3. **Texto de apresentação** — o da seção Sobre pode ser trocado por palavras suas.
4. **Logo** — se tiver, no lugar do monograma “R” do cabeçalho.
5. **IDs do GA4 e do Google Ads** — ainda não existem. Continuam comentados no final de `js/main.js`. Enquanto estiverem comentados, o site não coloca cookie de medição. Ao ativar, atualize a página de privacidade.
6. **Fotos do consultório em alta**, se quiser acrescentar depois.

## Medir os cliques no WhatsApp

No final de `js/main.js` há um bloco comentado. Quando os IDs existirem, preencha `G-XXXXXXXX`, `AW-XXXXXXXX` e o rótulo de conversão `AW-XXXXXXXX/YYYYYYYY`, e tire o bloco do comentário.

Se o `gtag` existir, cada clique num link com `data-cta` que aponta para o WhatsApp dispara o evento `whatsapp_click` e, se `window.AW_CONVERSION_SEND_TO` estiver definido, também o evento `conversion`. Clique em telefone dispara `phone_click`. Clique no mapa dispara `map_click`.

Antes de ligar a tag, o caminho mais cuidadoso com a LGPD é avisar a pessoa e só então carregar o script. A política de privacidade precisa passar a descrever esses cookies.

## Como apontar psicologiarafasilva.com.br depois

Faça isso só quando for a hora. Não adicione `CNAME` neste repositório antes.

1. Confirme que o site no GitHub Pages está no ar e que você consegue abrir a página inicial, as três páginas de tema e a privacidade.
2. Desligue a hospedagem antiga do domínio e troque as senhas de acesso a ela (painel, WordPress, e-mail, DNS). Não reaproveite o conteúdo do site antigo.
3. No repositório: **Settings → Pages → Custom domain**. Informe `psicologiarafasilva.com.br`. O GitHub pode criar o arquivo `CNAME` nessa hora. Marque **Enforce HTTPS** quando o certificado ficar pronto (pode levar um tempo depois do DNS).
4. No DNS do domínio, aponte para o GitHub Pages e remova os registros antigos que ainda levam ao servidor anterior.

   Para o domínio raiz (`psicologiarafasilva.com.br`), quatro registros do tipo **A**:

   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`

   Para `www`, um registro **CNAME** de `www` para `psicologiarafasilva.github.io`.

   A documentação atualizada está em <https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site>.
5. Quando o domínio abrir o site com HTTPS, troque as URLs absolutas, como descrito acima (`canonical`, Open Graph, JSON-LD, `sitemap.xml`, `robots.txt`). Os links relativos não mudam.
6. No Google Search Console e no Google Ads, use o domínio novo como página de destino quando ele estiver estável. Até lá, os anúncios podem apontar para as páginas do GitHub Pages (`/`, `/ansiedade/`, `/relacionamentos/`, `/trabalho/`).

## Ética na divulgação

O site evita o que o Código de Ética do Psicólogo não permite na publicidade: depoimento de paciente, promessa de resultado, preço como propaganda e sensacionalismo. O nome completo, a palavra “Psicóloga” e o CRP 06/224351 aparecem no rodapé e nas linhas legais junto dos botões. O cabeçalho usa o logo, com o texto alternativo “Rafaela Silva Psicóloga”.

Não publique avaliação do Google, antes e depois, nem frase do tipo “resultado garantido” ou “última vaga”. Valor da sessão fica para o WhatsApp.

## Publicar uma alteração

Na branch `main`, cada push dispara o workflow **Publicar site**. Dá também para rodar à mão em Actions → Publicar site → Run workflow.
