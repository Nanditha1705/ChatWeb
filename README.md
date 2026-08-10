# 💬 Chatweet – Simple Two-User Real-Time Chat Application

Chatweet is a lightweight **real-time two-user chat application** designed to demonstrate instant communication using **Node.js, Express.js, Socket.IO, and AWS EC2**. The application provides a controlled chat environment where only two predefined users, **Alice and Jane**, can access the messaging interface and communicate in real time.

The project also demonstrates cloud deployment using **Amazon EC2**, process management with **PM2**, reverse proxy configuration with **Nginx**, and domain mapping using **DuckDNS**.

---

## 🚀 Features

* 👥 Two-user private chat system
* 🔐 Restricted authentication for authorized users
* ⚡ Real-time messaging using Socket.IO
* 🌐 Node.js and Express.js backend
* 🔄 WebSocket-based two-way communication
* 💻 Responsive web-based interface
* ☁️ Deployment on AWS EC2
* 🔧 PM2 process management
* 🌍 Nginx reverse proxy
* 🌐 DuckDNS domain mapping
* 🔒 HTTPS support using Let's Encrypt and Certbot
* ♻️ Automatic application restart using PM2

---

## 🛠️ Technologies Used

| Technology    | Purpose                    |
| ------------- | -------------------------- |
| HTML5         | Web page structure         |
| CSS3          | User interface styling     |
| JavaScript    | Client-side functionality  |
| Node.js       | Backend runtime            |
| Express.js    | Web server framework       |
| Socket.IO     | Real-time communication    |
| PM2           | Node.js process management |
| Nginx         | Reverse proxy              |
| AWS EC2       | Cloud hosting              |
| DuckDNS       | Domain/DNS management      |
| Let's Encrypt | SSL/TLS certificate        |
| Certbot       | HTTPS configuration        |

---

## 🏗️ System Architecture

```text
                ┌──────────────────────┐
                │      User Alice      │
                └──────────┬───────────┘
                           │
                           │
                           ▼
                ┌──────────────────────┐
                │     DuckDNS Domain   │
                │   chatweet.duckdns.org│
                └──────────┬───────────┘
                           │
                           ▼
                ┌──────────────────────┐
                │      Nginx           │
                │    Reverse Proxy     │
                │      Port 80/443     │
                └──────────┬───────────┘
                           │
                           ▼
                ┌──────────────────────┐
                │    Node.js Server    │
                │    Express +         │
                │     Socket.IO        │
                │      Port 3000       │
                └──────────┬───────────┘
                           │
                    Real-Time Messages
                           │
                ┌──────────┴───────────┐
                │                      │
                ▼                      ▼
        ┌──────────────┐       ┌──────────────┐
        │  User Alice  │       │  User Jane   │
        └──────────────┘       └──────────────┘
```

---

## 📁 Project Structure

```text
Chatweet/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── Server.js
├── package.json
├── package-lock.json
└── README.md
```

> The exact file names may vary depending on the final project implementation.

---

## ⚙️ Local Installation

### 1. Clone the repository

```bash
git clone https://github.com/Nanditha1705/Chatweet.git
cd Chatweet
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the application

```bash
node Server.js
```

The application will normally run on:

```text
http://localhost:3000
```

Open the URL in your browser and log in using the configured user credentials.

---

## ⚡ Running with PM2

PM2 is used to keep the Node.js application running continuously.

Install PM2:

```bash
sudo npm install -g pm2
```

Start the application:

```bash
pm2 start Server.js --name chatweb
```

Check the application:

```bash
pm2 status
```

Save the process list:

```bash
pm2 save
```

Configure PM2 to restart the application after an EC2 reboot:

```bash
pm2 startup
```

Follow the command provided by PM2 and then run:

```bash
pm2 save
```

---

# ☁️ AWS EC2 Deployment

The application was deployed on an **Amazon EC2 instance running Amazon Linux 2023**.

### Deployment Process

1. Create an EC2 instance.
2. Select Amazon Linux 2023 as the operating system.
3. Configure the required security group rules.
4. Create/download the SSH key pair (`.pem`).
5. Connect to the EC2 instance through the terminal using SSH.
6. Install Node.js and required dependencies.
7. Upload/clone the Chatweet project.
8. Install npm dependencies.
9. Run the application using PM2.
10. Install and configure Nginx.
11. Configure Nginx as a reverse proxy.
12. Associate an Elastic IP with the EC2 instance.
13. Configure a DuckDNS subdomain.
14. Point the DuckDNS subdomain to the Elastic IP.
15. Configure HTTPS using Let's Encrypt and Certbot.

---


## 🔑 Connecting to EC2

From a Windows terminal:

```bash
ssh -i "pnc-np.pem" ec2-user@YOUR_ELASTIC_IP
```

Example:

```bash
ssh -i "pnc-np.pem" ec2-user@YOUR_ELASTIC_IP
```

> Replace `YOUR_ELASTIC_IP` with the Elastic IP associated with your EC2 instance.

---

## 🌐 Nginx Configuration

Nginx acts as a reverse proxy between users and the Node.js application.

The Node.js application runs internally on:

```text
localhost:3000
```

Nginx receives public requests and forwards them to the Node.js server.

Example configuration:

```nginx
server {
    listen 80;
    server_name chatweet.duckdns.org;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;

        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;

        proxy_cache_bypass $http_upgrade;
    }
}
```

Test the configuration:

```bash
sudo nginx -t
```

Reload Nginx:

```bash
sudo systemctl reload nginx
```

---

## 🔒 HTTPS Configuration

HTTPS can be enabled using **Let's Encrypt** and **Certbot** after the DuckDNS domain correctly points to the EC2 Elastic IP.

Install Certbot:

```bash
sudo dnf install -y certbot python3-certbot-nginx
```

Request the certificate:

```bash
sudo certbot --nginx -d chatweet.duckdns.org
```

Certbot configures the SSL certificate and can redirect HTTP traffic to HTTPS.

The application can then be accessed through:

```text
https://chatweet.duckdns.org
```

---

## 🔐 AWS Security Group

The EC2 security group should allow the following inbound traffic:

| Protocol | Port | Source    | Purpose            |
| -------- | ---: | --------- | ------------------ |
| SSH      |   22 | Your IP   | EC2 administration |
| HTTP     |   80 | 0.0.0.0/0 | Web traffic        |
| HTTPS    |  443 | 0.0.0.0/0 | Secure web traffic |

Port **3000 does not need to be publicly exposed** when Nginx is used as the reverse proxy.

---

## 🧪 Testing

### Check Node.js application

```bash
pm2 status
```

### Check port 3000

```bash
ss -tulnp | grep 3000
```

### Check Nginx

```bash
sudo systemctl status nginx
```

### Test Nginx locally

```bash
curl -I http://localhost
```

### Check DNS

```bash
ping chatweet.duckdns.org
```

The domain should resolve to the EC2 Elastic IP.

---

## 📊 Results

The deployment successfully demonstrated a functional real-time communication system hosted on AWS EC2. Socket.IO enabled near-instantaneous message delivery between the two authorized users, while the authentication mechanism restricted access to the intended participants.

The combination of **EC2, Node.js, Socket.IO, PM2, and Nginx** provided a lightweight and reliable deployment architecture. The use of an Elastic IP and DuckDNS enabled stable domain-based access, while HTTPS provided encrypted communication between clients and the server.

---
<img width="1271" height="567" alt="Screenshot 2026-08-10 150112" src="https://github.com/user-attachments/assets/4c27353b-131f-4c35-84de-98d2b6882de6" />


## 🔮 Future Enhancements

* 🔐 Implement JWT or OAuth-based authentication
* 💾 Add persistent chat history using MongoDB, PostgreSQL, or DynamoDB
* 🟢 Add online/offline user status
* ✍️ Add typing indicators
* 🕒 Add message timestamps
* 📱 Develop a mobile application using Flutter or React Native
* 🔒 Implement end-to-end message encryption
* 📈 Add AWS CloudWatch monitoring
* ⚖️ Introduce load balancing for multiple EC2 instances
* 🐳 Containerize the application using Docker
* ☁️ Explore AWS ECS or Kubernetes for scalable deployment

---

## 🎯 Learning Outcomes

This project provided practical experience in:

* Real-time web communication
* Node.js backend development
* WebSocket/Socket.IO implementation
* Linux server administration
* AWS EC2 deployment
* SSH-based remote server management
* Nginx reverse proxy configuration
* PM2 process management
* DNS configuration
* HTTPS and SSL certificate management
* Cloud-based application deployment

---

## 👩‍💻 Author

**Peddineni Nanditha**

Integrated M.Tech – Computer Science

---

## 📜 License

This project is developed for **academic and educational purposes**.
