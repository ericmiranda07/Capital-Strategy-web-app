# Capital Strategy - Site Institucional

Site institucional baseado no layout da Vêneto Family Office, adaptado para uma empresa que atua como family office sem usar esse termo específico.

## 🚀 Características

- **Design Moderno**: Interface limpa e profissional com gradientes e sombras
- **Totalmente Responsivo**: Funciona perfeitamente em todos os dispositivos
- **Animações Suaves**: Transições e efeitos visuais elegantes
- **Navegação Intuitiva**: Menu fixo com scroll suave entre seções
- **Formulário de Contato**: Com validação e notificações
- **Performance Otimizada**: Carregamento rápido e eficiente

## 📁 Estrutura do Projeto

```
09 - SITE/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # Funcionalidades JavaScript
└── README.md           # Este arquivo
```

## 🎨 Personalização

### Cores Principais
As cores principais estão definidas em variáveis CSS no arquivo `styles.css`:

```css
/* Cores principais - você pode alterar aqui */
--primary-color: #1a365d;      /* Azul escuro */
--secondary-color: #2d5a87;    /* Azul médio */
--accent-color: #4a90e2;       /* Azul claro */
--text-color: #333;            /* Texto principal */
--light-bg: #f8fafc;          /* Fundo claro */
```

### Logo e Nome da Empresa
Para alterar o nome da empresa, edite no arquivo `index.html`:

```html
<!-- Linha 25 -->
<div class="logo">
    <h2>Capital Strategy</h2>  <!-- Altere aqui -->
</div>
```

### Conteúdo das Seções
Cada seção pode ser facilmente editada no arquivo `index.html`:

- **Hero**: Título principal e subtítulo
- **Quem Somos**: Descrição da empresa
- **Nossos Números**: Estatísticas e métricas
- **Serviços**: Lista de serviços oferecidos
- **Sobre o Modelo**: Explicação da metodologia
- **Contato**: Formulário de contato

### Imagens e Ícones
O site usa ícones do Font Awesome. Para alterar ícones, substitua as classes CSS:

```html
<!-- Exemplo de alteração de ícone -->
<i class="fas fa-building"></i>  <!-- Ícone de empresa -->
<i class="fas fa-home"></i>      <!-- Ícone de imóveis -->
<i class="fas fa-chart-line"></i> <!-- Ícone de investimentos -->
```

## 🔧 Funcionalidades JavaScript

### Menu Mobile
- Menu hambúrguer responsivo
- Navegação suave entre seções
- Fechamento automático ao clicar em links

### Animações
- Contadores animados para números
- Fade-in das seções ao entrar na viewport
- Efeito parallax no hero
- Transições suaves no header

### Formulário
- Validação de campos obrigatórios
- Validação de formato de e-mail
- Notificações de sucesso/erro
- Reset automático após envio

### Cookies
- Aviso de cookies configurável
- Armazenamento local das preferências

## 📱 Responsividade

O site é totalmente responsivo com breakpoints em:
- **Desktop**: > 768px
- **Tablet**: ≤ 768px
- **Mobile**: ≤ 480px

## 🚀 Como Usar

1. **Abra o arquivo `index.html`** em qualquer navegador moderno
2. **Edite o conteúdo** conforme suas necessidades
3. **Personalize as cores** no arquivo `styles.css`
4. **Modifique funcionalidades** no arquivo `script.js`

## ✏️ Edições Recomendadas

### 1. Informações da Empresa
- Nome da empresa
- Descrição dos serviços
- Números e estatísticas
- Informações de contato

### 2. Cores e Marca
- Paleta de cores corporativa
- Logo da empresa
- Tipografia personalizada

### 3. Conteúdo
- Textos específicos da empresa
- Serviços oferecidos
- Histórico e valores
- Equipe e profissionais

### 4. Funcionalidades
- Integração com sistemas de e-mail
- Área do cliente
- Blog ou notícias
- Integração com redes sociais

## 🌐 Hospedagem

Para publicar o site:

1. **Hospedagem Estática**: Netlify, Vercel, GitHub Pages
2. **Hospedagem Tradicional**: Qualquer servidor web
3. **CDN**: Para melhor performance global

## 📞 Suporte

Para dúvidas ou personalizações adicionais:
- Edite os arquivos HTML, CSS e JavaScript
- Teste em diferentes dispositivos
- Verifique a compatibilidade dos navegadores

## 📄 Licença

Este projeto é de uso livre para fins comerciais e pessoais.

---

**Capital Strategy** - Gestão Patrimonial Integrada
