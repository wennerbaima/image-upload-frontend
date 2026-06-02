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

1. Usuário acessa a aplicação pelo navegador
2. CloudFront verifica se o conteúdo está em cache
3. Se estiver, retorna para o usuário (baixa latência). Se não, busca no S3
4. A aplicação React se comunica com o Cognito para autenticação
5. Após a autenticação, o frontend consome o backend para realizar upload e processamento da imagem

---

# ⚙️ Tecnologias Utilizadas

- Amazon CloudFront
- Amazon S3
- Amazon Cognito
- Amazon API Gateway
- AWS Lambda
- AWS IAM
- GitHub Actions
- React + axios + react-oidc-context

---

# 🏗️ Funcionalidades

## ✅ CDN Global

- Distribuição via Amazon CloudFront
- Cache global
- HTTPS automático

---

## ✅ Frontend React SPA

- Interface moderna para upload de imagens
- Integração com API Gateway

Arquivos estáticos do React são armazenados em:

```text
wenner-image-frontend 
```

---

## ✅ Autenticação Cognito

- Login gerenciado pela AWS
- JWT Authentication
- Logout integrado

---

## ✅ Upload Seguro

- Upload realizado através de Presigned URLs
- Sem exposição de credenciais AWS no frontend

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
│   ├── s3.png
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

## CloudFront Distribution

![CloudFront Distribution](screenshots/cloudfront.png)

---

## S3 Bucket

![S3 Bucket](screenshots/s3.png)

---

## Login Cognito

![Login Cognito](screenshots/login-cognito.png)

---

## Upload de Imagem

![Upload de Imagem](screenshots/upload-imagem.png)

---

## GitHub Actions

![GitHub Actions](screenshots/github-actions.png)

---

# 🔐 Segurança

- HTTPS
- CloudFront CDN
- Cognito Authentication
- JWT Tokens
- Presigned URLs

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

# ✨ Projeto Relacionado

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