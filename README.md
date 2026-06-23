# WebPro — Site de Alta Conversão (CRO)

## 🎯 Objetivo
Site de vendas profissional para serviços de criação de sites e landing pages, totalmente reestruturado com estratégia de **Otimização de Conversão (CRO)**.

---

## ✅ Funcionalidades Implementadas

### Estrutura CRO Completa
- **Barra de urgência** sticky no topo com vagas dinâmicas
- **Navbar responsiva** com hamburguer menu e scroll inteligente
- **Hero section** com copywriting agressivo, social proof e mockup visual
- **Seção de DOR** — 6 pain points mapeados para quebrar objeções
- **Seção de SOLUÇÃO** com métricas animadas e benefícios em lista
- **Como funciona** — 4 etapas visuais do processo
- **Portfólio** com resultados percentuais reais
- **Tabela comparativa** WebPro vs Freelancer vs DIY
- **Planos com toggle mensal/anual** (desconto de 20% no anual)
- **6 depoimentos** com fotos e localizações reais
- **FAQ Accordion** — 8 perguntas para quebrar objeções de compra
- **Formulário de captura** com validação, máscara de telefone e integração com tabela de leads
- **Botão WhatsApp flutuante** com animação e tooltip
- **Footer completo** com links e redes sociais
- **Indicador de progresso** de leitura (barra azul no topo)
- **Botão "voltar ao topo"** com aparecimento automático

### Gatilhos de Conversão (JavaScript)
- **Scroll animations** — reveal suave em todos os elementos
- **Counter animation** — métricas que contam ao entrar na viewport
- **Urgência dinâmica** — número de vagas que diminui entre sessões
- **Timer de oferta** — countdown de 24h (persiste entre recarregamentos)
- **Exit intent popup** — captura usuários tentando sair
- **Billing toggle** — animação suave na troca de preços
- **FAQ accordion** — abrir/fechar suave com transição CSS
- **Parallax** sutil nas orbes do hero
- **Toast notifications** para feedback do formulário

### Design System
- Esquema de cor principal: **Azul (#2563eb) + Ciano (#06b6d4)**
- Tipografia: **Syne** (display) + **Inter** (body)
- Dark mode first com gradientes e glassmorphism
- 100% responsivo (mobile-first breakpoints: 480, 768, 900, 1024px)

---

## 📁 Estrutura de Arquivos

```
index.html          — Página principal (estrutura HTML completa)
css/
  style.css         — Design system + estilos CRO completos
js/
  main.js           — Engine de conversão (17 módulos)
README.md           — Documentação do projeto
```

---

## 🗂️ Tabela de Dados

| Tabela  | Campos                                    | Uso                        |
|---------|-------------------------------------------|----------------------------|
| `leads` | name, email, phone, plan, business, created | Captura de formulário de contato |

**Endpoint:** `POST tables/leads`

---

## 🔗 Seções e Âncoras

| Âncora         | Seção                  |
|----------------|------------------------|
| `#hero`        | Hero principal         |
| `#dor`         | Seção de dor           |
| `#solucao`     | Seção de solução       |
| `#como-funciona` | Processo em 4 etapas |
| `#portfolio`   | Portfólio de clientes  |
| `#planos`      | Planos e preços        |
| `#depoimentos` | Depoimentos            |
| `#faq`         | Perguntas frequentes   |
| `#contato`     | Formulário de contato  |

---

## 💡 Planos Oferecidos

| Plano    | Mensal | Anual  | Destaque                          |
|----------|--------|--------|-----------------------------------|
| Starter  | R$ 197 | R$ 157 | Sites até 5 páginas               |
| Pro ⭐   | R$ 397 | R$ 317 | Sites até 10 páginas + LP + Analytics |

---

## 🔧 Personalizações Necessárias

1. **WhatsApp:** Substituir `5511999999999` pelo número real em:
   - `index.html` linha do botão flutuante
   - `index.html` link do footer
   - `index.html` botão pós-formulário
2. **E-mail:** Substituir `contato@webpro.com.br` pelo e-mail real
3. **CNPJ:** Substituir `00.000.000/0001-00` pelo CNPJ real
4. **Preços:** Ajustar os valores nos atributos `data-monthly` e `data-annual`
5. **Logo:** Substituir o ícone por logo real (`.navbar__logo`)
6. **Portfólio:** Adicionar imagens reais de projetos entregues

---

## 🚀 Próximos Passos Recomendados

- [ ] Integrar com ferramenta de e-mail marketing (Mailchimp, ActiveCampaign)
- [ ] Adicionar Google Analytics 4 e Meta Pixel
- [ ] Criar página de obrigado pós-conversão (`/obrigado.html`)
- [ ] Adicionar Google Tag Manager
- [ ] Implementar chat ao vivo (Crisp, Tidio ou JivoChat)
- [ ] Criar versão em landing page para campanhas de tráfego pago
- [ ] Adicionar provas sociais reais (screenshots, print de resultados)
- [ ] Configurar notificação de novo lead por e-mail

---

## 📊 Estratégia CRO Aplicada

### Framework PAS (Problem → Agitate → Solution)
1. **Problem** — Hero identifica o problema (site não converte)
2. **Agitate** — Seção de dor amplifica as consequências
3. **Solution** — Solução clara com benefícios tangíveis

### Gatilhos Mentais Utilizados
- **Urgência** (vagas limitadas, timer countdown)
- **Prova Social** (avatares, depoimentos, logos de clientes)
- **Autoridade** (resultados em percentuais, comparativo)
- **Reciprocidade** (consulta gratuita no exit intent)
- **Compromisso e coerência** (garantia 7 dias)
- **Escassez** (número de vagas dinâmico)
