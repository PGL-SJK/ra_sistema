# 📊 Sistema de Comparação de Planilhas - Logística

Sistema web completo para análise e comparação de planilhas de freight forwarding. Consolida automaticamente planilhas separadas do cliente (Modal + Pickup) e compara com valores do sistema interno para identificar divergências.

## 🎯 Objetivo

Automatizar o processo mensal de:
1. **Consolidar** planilhas do cliente (Modal + Pickup por House)
2. **Detectar** houses duplicados em ambas planilhas
3. **Somar** valores correspondentes (Aéreo/Marítimo + Pickup)
4. **Comparar** com planilha do sistema interno
5. **Identificar** divergências de forma rápida e precisa

## 📋 Estrutura das Planilhas

### Cliente envia 2 planilhas separadas:

**1. Planilha Modal Cliente** (Aéreo/Marítimo)
```
House      | Aéreo | Marítimo
SOPO123    | 100   | 0
SOPO123    | 50    | 0        <- Duplicado
SOPO456    | 0     | 200
```

**2. Planilha Pickup Cliente** (Coleta)
```
House      | Valor Pickup
SOPO123    | 15
SOPO123    | 10      <- Duplicado
SOPO456    | 20
```

### Você tem 1 planilha:

**3. Planilha Sistema** (Valores já consolidados)
```
House      | Aéreo | Marítimo
SOPO123    | 175   | 0        <- Já inclui modal + pickup
SOPO456    | 0     | 220      <- Já inclui modal + pickup
```

## 🔄 Fluxo de Processamento

### ETAPA 1: Consolidação das Planilhas do Cliente

**Passo 1.1 - Somar houses duplicados na planilha Modal:**
```
House SOPO123:
  Linha 1: Aéreo 100
  Linha 2: Aéreo 50
  = Total Modal: 150
```

**Passo 1.2 - Somar houses duplicados na planilha Pickup:**
```
House SOPO123:
  Linha 1: Pickup 15
  Linha 2: Pickup 10
  = Total Pickup: 25
```

**Passo 1.3 - Consolidar Modal + Pickup por House:**
```
House SOPO123:
  Modal Aéreo: 150
  + Pickup: 25
  = Total Consolidado Cliente: 175
```

### ETAPA 2: Comparação com Sistema

```
House      | Cliente (Consolidado) | Sistema | Diferença | Status
SOPO123    | 175 (150+25)         | 175     | 0         | ✅ OK
SOPO456    | 220 (200+20)         | 220     | 0         | ✅ OK
SOPO789    | 95 (80+15)           | 100     | -5        | 🔴 Divergência
```

## ✨ Funcionalidades Principais

### 1️⃣ Upload de 3 Planilhas
- **📄 Modal Cliente**: Planilha com valores de Aéreo/Marítimo
- **🚚 Pickup Cliente**: Planilha com valores de coleta
- **💾 Sistema**: Sua planilha com valores consolidados
- **Drag & Drop** ou seleção manual
- Suporte para **Excel (.xlsx, .xls) e CSV**
- Processamento **100% local** (dados não saem do seu computador)

### 2️⃣ Configuração Inteligente
- **Detecção automática** de colunas em todas as 3 planilhas
- Configuração separada para cada arquivo:
  - **Modal**: House, Aéreo, Marítimo
  - **Pickup**: House, Valor Pickup
  - **Sistema**: House, Aéreo, Marítimo
- Ajuste manual disponível se necessário

### 3️⃣ Consolidação Automática
- ✅ **Soma houses duplicados** em planilha Modal
- ✅ **Soma houses duplicados** em planilha Pickup
- ✅ **Busca e combina** houses entre Modal e Pickup
- ✅ **Consolida** Modal + Pickup = Total Cliente
- ✅ **Detecta** houses que existem em uma planilha mas não na outra
- ✅ **Preview detalhado** com todas as etapas

### 4️⃣ Comparação Cliente vs Sistema
- Comparação automática dos valores consolidados
- **Sistema de status visual**:
  - 🟢 **Verde (OK)**: Valores idênticos (diferença < R$ 0,01)
  - 🟡 **Amarelo (Atenção)**: Pequena diferença (≤ 5%)
  - 🔴 **Vermelho (Divergência)**: Grande diferença (> 5%)
- Cálculo de diferenças em:
  - Valor absoluto (R$)
  - Percentual (%)
- **Detalhamento** mostra origem: Modal + Pickup

### 5️⃣ Dashboard Executivo
- **Estatísticas consolidação**:
  - Total de houses únicos
  - Quantidade de houses duplicados (Modal + Pickup)
  - Valores totais por modal
- **Estatísticas comparação**:
  - Quantidade OK / Atenção / Divergência
  - Total de diferenças em R$
- **Seções separadas** para Aéreo e Marítimo

### 6️⃣ Exportação Completa
- **Download em Excel** com 5 abas:
  1. **Consolidado Aéreo**: Modal + Pickup consolidado
  2. **Consolidado Marítimo**: Modal + Pickup consolidado
  3. **Comparação Aéreo**: Análise detalhada vs Sistema
  4. **Comparação Marítimo**: Análise detalhada vs Sistema
  5. **Resumo**: Estatísticas gerais da análise
- Arquivo com timestamp no nome

## 🚀 Como Usar

### Passo 1: Upload das 3 Planilhas
1. **📄 Modal Cliente**: Arraste ou clique para selecionar
2. **🚚 Pickup Cliente**: Arraste ou clique para selecionar
3. **💾 Sistema**: Arraste ou clique para selecionar

### Passo 2: Configuração
1. O sistema detecta automaticamente as colunas nas 3 planilhas
2. Verifique se as colunas estão corretas:
   - **Modal**: House, Aéreo, Marítimo
   - **Pickup**: House, Valor Pickup
   - **Sistema**: House, Aéreo, Marítimo
3. Ajuste manualmente se necessário

### Passo 3: Processamento
1. Clique em **"Processar e Comparar Planilhas"**
2. O sistema irá:
   - Consolidar Modal + Pickup do cliente
   - Comparar com Sistema
   - Gerar análises e estatísticas

### Passo 4: Análise dos Resultados

**Seção Consolidação:**
- Veja houses duplicados (destacados em amarelo)
- Confira totais Modal + Pickup
- Analise ocorrências por house

**Seção Comparação:**
- Identifique divergências
- Veja detalhamento (Modal + Pickup)
- Analise percentuais
- Ordene por maior diferença

### Passo 5: Download
1. Clique em **"Download Planilha Comparada"**
2. Salve o arquivo Excel gerado
3. Use para análises ou discussões com cliente

## 💡 Casos de Uso Reais

### Cenário 1: Houses Duplicados nas Duas Planilhas
**Situação**: Cliente envia mesmo house múltiplas vezes  
**Modal**: SOPO123 aparece 3x (100, 50, 30)  
**Pickup**: SOPO123 aparece 2x (15, 10)  
**Solução**: Sistema soma automaticamente = 180 + 25 = 205

### Cenário 2: House Existe no Modal mas não no Pickup
**Situação**: Cliente não teve pickup para aquele house  
**Modal**: SOPO456 - Aéreo 200  
**Pickup**: SOPO456 não existe  
**Solução**: Sistema consolida apenas Modal = 200 + 0 = 200

### Cenário 3: House Existe no Pickup mas não no Modal
**Situação**: Apenas coleta, sem transporte  
**Modal**: SOPO789 não existe  
**Pickup**: SOPO789 - Pickup 50  
**Solução**: Sistema alerta e consolida = 0 + 50 = 50

### Cenário 4: Divergência com Sistema
**Situação**: Valores do cliente não batem com sistema  
**Cliente**: SOPO123 = 205 (180+25)  
**Sistema**: SOPO123 = 200  
**Solução**: Dashboard mostra divergência de R$ 5 (2,5%) - Status Atenção

## 🎨 Interface

- **Design moderno e profissional**
- **3 áreas de upload** claramente identificadas
- **Cores intuitivas** para status
- **Destaque visual** para houses duplicados
- **Animações suaves** para melhor UX
- **Mobile-friendly** - funciona em todos dispositivos
- **Tema azul profissional**

## 🔒 Segurança e Privacidade

✅ **Processamento 100% local** - Dados nunca saem do seu computador  
✅ **Sem servidor** - Funciona completamente offline após carregar  
✅ **Sem banco de dados** - Nenhum dado é armazenado  
✅ **Privacidade total** - Informações confidenciais permanecem privadas  

## 💻 Tecnologias

- **HTML5**: Estrutura semântica
- **CSS3**: Design responsivo moderno
- **JavaScript ES6+**: Lógica de processamento
- **SheetJS (xlsx.js)**: Leitura/escrita de Excel
- **Font Awesome**: Ícones profissionais
- **Google Fonts (Inter)**: Tipografia moderna

## 📊 Capacidades Técnicas

- ✅ Processa **3 planilhas simultâneas**
- ✅ Detecta e soma **houses duplicados** em cada planilha
- ✅ **Busca e combina** houses entre Modal e Pickup
- ✅ Processa planilhas com **milhares de linhas**
- ✅ Calcula diferenças com **precisão decimal**
- ✅ Gera relatórios completos em **Excel nativo**
- ✅ Interface responsiva para **desktop, tablet e mobile**

## 📈 Benefícios

- ⏱️ **Economia de tempo**: Processo manual de horas → minutos
- 🎯 **Precisão total**: Elimina erros de PROCV manual
- 🔍 **Transparência**: Veja exatamente como os valores foram somados
- 📊 **Visibilidade**: Dashboard claro para decisões
- 📁 **Rastreabilidade**: Arquivo Excel para histórico
- 💰 **Zero custo**: Sem servidor ou licenças

## 🔄 Fluxo Técnico Detalhado

```
1. Upload de 3 Arquivos
   ├── Modal Cliente (Aéreo/Marítimo)
   ├── Pickup Cliente (Coleta)
   └── Sistema (Consolidado)
   ↓
2. Detecção Automática de Colunas
   ├── Identifica House em todas
   ├── Identifica Aéreo/Marítimo no Modal
   ├── Identifica Valor no Pickup
   └── Identifica Aéreo/Marítimo no Sistema
   ↓
3. Consolidação Modal
   ├── Agrupa por House
   ├── Soma valores Aéreo duplicados
   ├── Soma valores Marítimo duplicados
   └── Conta ocorrências
   ↓
4. Consolidação Pickup
   ├── Agrupa por House
   ├── Soma valores Pickup duplicados
   └── Conta ocorrências
   ↓
5. Combinação Modal + Pickup
   ├── Busca House do Modal no Pickup
   ├── Soma Modal + Pickup
   ├── Trata houses que existem só em um
   └── Gera Total Consolidado Cliente
   ↓
6. Comparação com Sistema
   ├── Busca House Cliente no Sistema
   ├── Calcula diferenças (R$ e %)
   ├── Atribui status (OK/Warning/Error)
   └── Detecta houses que só existem no Sistema
   ↓
7. Dashboard e Export
   ├── Estatísticas consolidação
   ├── Estatísticas comparação
   ├── Tabelas detalhadas
   └── Export Excel 5 abas
```

## 🎓 Dicas de Uso

💡 **Houses duplicados** têm fundo amarelo nas tabelas  
💡 **Ordenação automática** por maior divergência  
💡 **Detalhamento** mostra origem (Modal + Pickup)  
💡 **Sistema offline** - ideal para ambientes sem internet  
💡 **Alertas** quando house existe em uma planilha mas não na outra  

## 📝 Próximos Passos Recomendados

- [ ] Adicionar filtros nas tabelas
- [ ] Implementar busca por house específico
- [ ] Criar gráficos de divergências
- [ ] Adicionar histórico de análises
- [ ] Export em PDF
- [ ] Suporte para múltiplos modais por house

## 🆘 Solução de Problemas

**P: E se um house existir no Modal mas não no Pickup?**  
R: Sistema consolida apenas o valor do Modal (Pickup = 0)

**P: E se um house existir no Pickup mas não no Modal?**  
R: Sistema emite alerta no console e consolida apenas Pickup (Modal = 0)

**P: Como sei se há houses duplicados?**  
R: Tabela de consolidação destaca em amarelo e mostra quantidade de ocorrências

**P: O sistema funciona com planilhas grandes?**  
R: Sim! Testado com milhares de linhas sem problemas

## 🌐 Acesso

**Uso Local**: Abra `index.html` no navegador  
**Produção**: Publique via aba "Publish" da plataforma

---

**Desenvolvido para otimização de processos de Freight Forwarding** | 2025  
**Sistema especializado em consolidação Modal + Pickup**
