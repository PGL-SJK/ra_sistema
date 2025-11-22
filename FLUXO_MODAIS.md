# 🔄 Fluxo de Processamento por Modal

## 📋 Resumo

Agora você pode escolher processar **apenas Aéreo**, **apenas Marítimo** ou **ambos** em cada análise.

---

## ✅ Seleção de Modais

Na seção de **Configuração**, você verá checkboxes para selecionar quais modais processar:

```
📄 Planilha Modal Cliente
   ☑️ Processar Modal Aéreo
   ☑️ Processar Modal Marítimo
```

### Opções disponíveis:

1. **☑️ Ambos marcados** (padrão) - Processa Aéreo E Marítimo
2. **☑️ Só Aéreo** - Processa apenas Modal Aéreo
3. **☑️ Só Marítimo** - Processa apenas Modal Marítimo

---

## 📊 CENÁRIO 1: Processar APENAS AÉREO

### Configuração:
```
☑️ Processar Modal Aéreo
☐ Processar Modal Marítimo (desmarcado)
```

### Interface exibirá:
- ✅ **Seção Consolidação**: Apenas tab "Modal Aéreo"
- ✅ **Seção Comparação**: Apenas tab "Comparação Aéreo"
- ✅ **Dashboard**: Estatísticas apenas do modal aéreo

### Excel gerado (3 abas):
```
📄 Arquivo: Comparacao_Aereo_2025-11-22.xlsx

├─ Aba 1: Consolidado Aéreo
│  ├─ House | Valor Modal | Valor Pickup | Total | Ocorrências
│  ├─ SOPO123 | 150 | 25 | 175 | Modal: 2x | Pickup: 2x
│  └─ SOPO456 | 200 | 30 | 230 | Modal: 1x | Pickup: 1x
│
├─ Aba 2: Comparação Aéreo
│  ├─ House | Cliente | Modal | Pickup | Sistema | Diferença | % | Status
│  ├─ SOPO123 | 175 | 150 | 25 | 175 | 0 | 0% | OK
│  └─ SOPO456 | 230 | 200 | 30 | 220 | 10 | 4.5% | WARNING
│
└─ Aba 3: Resumo
   ├─ MODAIS PROCESSADOS: Aéreo
   ├─ CONSOLIDAÇÃO:
   │  ├─ Modal Aéreo - Total Houses: 2
   │  └─ Modal Aéreo - Houses com Duplicados: 1
   ├─ COMPARAÇÃO:
   │  ├─ Valores Corretos (OK): 1
   │  ├─ Pequenas Diferenças (≤5%): 1
   │  └─ Grandes Diferenças (>5%): 0
   └─ Data: 22/11/2025 20:30:45
```

---

## 🚢 CENÁRIO 2: Processar APENAS MARÍTIMO

### Configuração:
```
☐ Processar Modal Aéreo (desmarcado)
☑️ Processar Modal Marítimo
```

### Interface exibirá:
- ✅ **Seção Consolidação**: Apenas tab "Modal Marítimo"
- ✅ **Seção Comparação**: Apenas tab "Comparação Marítimo"
- ✅ **Dashboard**: Estatísticas apenas do modal marítimo

### Excel gerado (3 abas):
```
📄 Arquivo: Comparacao_Maritimo_2025-11-22.xlsx

├─ Aba 1: Consolidado Marítimo
│  ├─ House | Valor Modal | Valor Pickup | Total | Ocorrências
│  ├─ SOPO789 | 500 | 50 | 550 | Modal: 1x | Pickup: 1x
│  └─ SOPO101 | 800 | 80 | 880 | Modal: 3x | Pickup: 2x
│
├─ Aba 2: Comparação Marítimo
│  ├─ House | Cliente | Modal | Pickup | Sistema | Diferença | % | Status
│  ├─ SOPO789 | 550 | 500 | 50 | 550 | 0 | 0% | OK
│  └─ SOPO101 | 880 | 800 | 80 | 900 | -20 | -2.2% | WARNING
│
└─ Aba 3: Resumo
   ├─ MODAIS PROCESSADOS: Marítimo
   ├─ CONSOLIDAÇÃO:
   │  ├─ Modal Marítimo - Total Houses: 2
   │  └─ Modal Marítimo - Houses com Duplicados: 1
   ├─ COMPARAÇÃO:
   │  ├─ Valores Corretos (OK): 1
   │  ├─ Pequenas Diferenças (≤5%): 1
   │  └─ Grandes Diferenças (>5%): 0
   └─ Data: 22/11/2025 20:35:12
```

---

## 🌐 CENÁRIO 3: Processar AMBOS (Aéreo + Marítimo)

### Configuração:
```
☑️ Processar Modal Aéreo
☑️ Processar Modal Marítimo
```

### Interface exibirá:
- ✅ **Seção Consolidação**: Tabs "Modal Aéreo" E "Modal Marítimo"
- ✅ **Seção Comparação**: Tabs "Comparação Aéreo" E "Comparação Marítimo"
- ✅ **Dashboard**: Estatísticas combinadas de ambos

### Excel gerado (5 abas):
```
📄 Arquivo: Comparacao_Aereo_Maritimo_2025-11-22.xlsx

├─ Aba 1: Consolidado Aéreo
│  ├─ House | Valor Modal | Valor Pickup | Total | Ocorrências
│  ├─ SOPO123 | 150 | 25 | 175 | Modal: 2x | Pickup: 2x
│  └─ SOPO456 | 200 | 30 | 230 | Modal: 1x | Pickup: 1x
│
├─ Aba 2: Consolidado Marítimo
│  ├─ House | Valor Modal | Valor Pickup | Total | Ocorrências
│  ├─ SOPO789 | 500 | 50 | 550 | Modal: 1x | Pickup: 1x
│  └─ SOPO101 | 800 | 80 | 880 | Modal: 3x | Pickup: 2x
│
├─ Aba 3: Comparação Aéreo
│  ├─ House | Cliente | Modal | Pickup | Sistema | Diferença | % | Status
│  ├─ SOPO123 | 175 | 150 | 25 | 175 | 0 | 0% | OK
│  └─ SOPO456 | 230 | 200 | 30 | 220 | 10 | 4.5% | WARNING
│
├─ Aba 4: Comparação Marítimo
│  ├─ House | Cliente | Modal | Pickup | Sistema | Diferença | % | Status
│  ├─ SOPO789 | 550 | 500 | 50 | 550 | 0 | 0% | OK
│  └─ SOPO101 | 880 | 800 | 80 | 900 | -20 | -2.2% | WARNING
│
└─ Aba 5: Resumo
   ├─ MODAIS PROCESSADOS: Aéreo e Marítimo
   ├─ CONSOLIDAÇÃO:
   │  ├─ Modal Aéreo - Total Houses: 2
   │  ├─ Modal Aéreo - Houses com Duplicados: 1
   │  ├─ Modal Marítimo - Total Houses: 2
   │  └─ Modal Marítimo - Houses com Duplicados: 1
   ├─ COMPARAÇÃO (TODOS):
   │  ├─ Valores Corretos (OK): 2
   │  ├─ Pequenas Diferenças (≤5%): 2
   │  └─ Grandes Diferenças (>5%): 0
   └─ Data: 22/11/2025 20:40:30
```

---

## 🎯 Vantagens do Sistema

### ✅ Flexibilidade
- Processe apenas o que precisa analisar
- Arquivos Excel mais leves e focados
- Análises mais rápidas

### ✅ Organização
- Relatórios separados por modal
- Fácil compartilhamento com equipes específicas
- Histórico organizado por tipo

### ✅ Eficiência
- Não precisa processar dados desnecessários
- Dashboard mostra apenas informações relevantes
- Download mais rápido

---

## 📌 Observações Importantes

1. **Validação**: Sistema exige que pelo menos 1 modal seja selecionado
2. **Tabs ocultas**: Interface esconde automaticamente tabs não selecionadas
3. **Dashboard**: Estatísticas calculadas apenas para modais ativos
4. **Nome do arquivo**: Excel gerado usa nome do(s) modal(is) processado(s)
5. **Resumo sempre incluído**: Aba de resumo sempre presente em todos os cenários

---

## 🔄 Fluxo Completo

```
1. Upload das 3 planilhas
   ↓
2. Selecionar modais (✈️ Aéreo e/ou 🚢 Marítimo)
   ↓
3. Configurar colunas
   ↓
4. Processar
   ↓
5. Visualizar resultados (apenas modais selecionados)
   ↓
6. Download Excel (apenas abas dos modais selecionados)
```

---

## 💡 Casos de Uso Práticos

### Uso 1: Conferência Mensal Separada
**Situação**: Equipe aérea e marítima trabalham separadamente  
**Solução**: Gerar 2 relatórios independentes (1 para cada equipe)

### Uso 2: Urgência em um Modal
**Situação**: Precisa analisar aéreo urgentemente  
**Solução**: Processar apenas aéreo, marítimo fica para depois

### Uso 3: Reunião Executiva
**Situação**: Apresentar visão geral de ambos  
**Solução**: Processar ambos e usar dashboard consolidado

---

**✨ Sistema atualizado sem alteração de layout ou funcionalidades existentes!**
