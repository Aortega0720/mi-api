const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>API DevOps - Docker y Kubernetes</title>
        <style>
          body {
            font-family: Arial, Helvetica, sans-serif;
            background: linear-gradient(135deg,#0f2027,#203a43,#2c5364);
            color: white;
            text-align: center;
            padding: 50px;
          }

          .container {
            background: rgba(0,0,0,0.4);
            padding: 40px;
            border-radius: 12px;
            max-width: 700px;
            margin: auto;
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          }

          h1 {
            color: #00d4ff;
          }

          ul {
            list-style: none;
            padding: 0;
            font-size: 18px;
          }

          li {
            padding: 8px;
          }

          .footer {
            margin-top: 25px;
            font-size: 14px;
            opacity: 0.8;
          }

          .badge {
            background: #00d4ff;
            color: black;
            padding: 6px 12px;
            border-radius: 6px;
            font-weight: bold;
          }
        </style>
      </head>

      <body>
        <div class="container">
          <h1>API DevOps</h1>
          <h2>Despliegue con Docker y Kubernetes</h2>

          <p>
            Esta aplicación demuestra el despliegue de una API utilizando
            <span class="badge">Docker</span> y
            <span class="badge">Kubernetes</span>
            con escalabilidad automática y resiliencia.
          </p>

          <h3>Integrantes del equipo</h3>

          <ul>
            <li>Antonio Ortega Arrieta</li>
            <li>Gerardo Contreras Gómez</li>
            <li>Juan David Buendía Loyo</li>
          </ul>

          <div class="footer">
            Especialización DevOps • Infraestructura Escalable con Kubernetes
          </div>
        </div>
      </body>
    </html>
  `);
});

app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});