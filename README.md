# 🛒 # aws-image-upload-frontend

Frontend React hospedado na AWS utilizando arquitetura serverless moderna com autenticação Cognito, distribuição global via CloudFront e upload seguro de imagens para Amazon S3.

O projeto demonstra integração entre múltiplos serviços AWS utilizando boas práticas de:
- Frontend SPA
- CDN Global
- CI/CD automatizado

---

# 🚀 Arquitetura

![Architecture](architecture/aws-architecture.png)

---

# 📌 Visão Geral

Este projeto fornece uma interface web moderna para upload e processamento de imagens utilizando:

- Amazon CloudFront
- Amazon S3
- Amazon Cognito
- API Gateway
- AWS Lambda
- GitHub Actions (CI/CD)

---

# 🏗️ Fluxo da Aplicação

```text
Usuário
   |
CloudFront
   |
S3 (Frontend React)
   |
Cognito Authentication
   |
Backend Serverless
```

---

# ⚙️ Tecnologias Utilizadas

- React
- Vite
- Axios
- react-oidc-context

- Amazon CloudFront
- Amazon S3
- Amazon Cognito
- API Gateway
- AWS Lambda

- GitHub Actions

---

# ✨ Funcionalidades

## ✅ Frontend React SPA

- Interface moderna para upload de imagens
- Integração com API Gateway
- Login/logout via Cognito

---

## ✅ Upload Seguro

- Upload realizado através de Presigned URLs
- Sem exposição de credenciais AWS no frontend

---

## ✅ Autenticação Cognito

- Login gerenciado pela AWS
- JWT Authentication
- Logout integrado

---

## ✅ CDN Global

- Distribuição via Amazon CloudFront
- Cache global
- HTTPS automático

---

## ✅ CI/CD Automatizado

Pipeline GitHub Actions realiza:
- Deploy automático no S3
- Invalidation automática do CloudFront

Trigger:
```text
git push
```

---

# 🔄 Pipeline CI/CD

Fluxo automatizado:

```text
Developer Push
      |
Build React
      |
Upload S3
      |
CloudFront Invalidation
```

Workflow:

```text
.github/workflows/deploy.yml
```

---

# 📂 Estrutura do Projeto

```text
aws-image-upload-frontend/
│
├── architecture/
│   └── aws-architecture.png
│
├── public/
│
├── screenshots/
│   ├── login-cognito.png
│   ├── upload-imagem.png
│   ├── cloudfront.png
│   └── github-actions.png
│
├── src/
│   ├── assets/
│   ├── App.jsx
│   └── authConfig.js
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── README.md
├── package.json
└── vite.config.js
```

---

# 📸 Screenshots

## Login Cognito

![Login Cognito](screenshots/login-cognito.png)

---

## Upload de Imagem

![Upload de Imagem](screenshots/upload-imagem.png)

---

## CloudFront Distribution

![CloudFront Distribution](screenshots/cloudfront.png)

---

## GitHub Actions

![GitHub Actions](screenshots/github-actions.png)

---

# 🔐 Segurança

- HTTPS
- Cognito Authentication
- JWT Tokens
- Presigned URLs
- CloudFront CDN

---

# 📈 Próximas Evoluções

- Multi-user uploads
- Dashboard
- Histórico de imagens
- Image preview
- Rekognition AI
- Terraform IaC
- Monitoramento CloudWatch

---

# 🎯 Projeto Relacionado

Backend Serverless:
```text
aws-image-processing-backend
```

---

# 🎯 Conceitos AWS Demonstrados

- Arquitetura Serverless
- Aplicação React Cloud
- Cognito Authentication
- S3 static website
- CDN
- CI/CD

---

# 👨‍💻 Autor

Wenner Baima Muniz

---

# 📄 Licença

MIT