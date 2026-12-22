# Site de Analúcia Guedes Cordeiro

Site responsivo em React e Tailwind CSS, compilado com Vite para hospedagem estática.

## Desenvolvimento

Use Node.js 22.12 ou superior.

```sh
npm ci
npm run dev
```

Abra o endereço exibido no terminal. Para gerar e conferir a versão de produção:

```sh
npm run build
npm run preview
```

Publique o conteúdo de `dist/` na hospedagem estática.

Conteúdo e fotografias de referência: https://www.psicologanalucia.com.br/, consultado em 30/10/2026. Contato, formação, público e horários foram transcritos dessa fonte. Os textos foram reorganizados e adaptados para a nova apresentação. Nenhuma mensagem é enviada automaticamente: os botões apenas abrem o WhatsApp.

CRP 02/24092 incluído na identificação conforme fornecido pelo usuário. Confirmar informações, horários, valores conversados no contato e autorização das fotografias com a profissional. O site original não foi alterado.

`src/App.jsx` contém as seções e a navegação. `src/Reviews.jsx` contém o carrossel. `src/styles.css` define o tema do Tailwind e os estilos específicos do site. As imagens e o favicon estão em `assets/`. As fontes são carregadas do Google Fonts com alternativas de sistema. O site oferece contato direto por WhatsApp, telefone e e-mail.

O arquivo `reviews.json` contém sete trechos de avaliações conferidas no Google Maps em 06/11/2026. Edite esse arquivo e gere um novo build para atualizar o carrossel. Os cards apontam para o perfil original. A rotação pausa ao passar o mouse, ao focar o carrossel, ao sair da seção, ao ocultar a aba ou ao acionar **Pausar**. Com movimento reduzido, o carrossel inicia pausado.
