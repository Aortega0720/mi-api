# Proyecto DevOps – Despliegue de API con Docker y Kubernetes

## Descripción del proyecto

Este proyecto demuestra la implementación de una aplicación web desplegada utilizando tecnologías DevOps modernas.

La aplicación fue contenedorizada utilizando **Docker**, desplegada en **Kubernetes** mediante **Minikube**, escalada automáticamente utilizando **Horizontal Pod Autoscaler (HPA)** y gestionada mediante **Infraestructura como Código (IaC)** utilizando **Terraform**.

El sistema implementa mecanismos de escalabilidad y resiliencia, permitiendo que Kubernetes aumente automáticamente el número de pods según la carga del sistema y recupere automáticamente los pods en caso de fallos.

---

# Integrantes del equipo

* Antonio Ortega Arrieta
* Gerardo Contreras Gómez
* Juan David Buendía Loyo

---

# Tecnologías utilizadas

* Node.js
* Docker
* Kubernetes
* Minikube
* Kubectl
* Terraform
* Git

---

# Estructura del proyecto

```
api_node
│
├── app.js
├── package.json
├── Dockerfile
│
├── kubernetes
│   ├── deployment.yaml
│   ├── service.yaml
│   └── hpa.yaml
│
├── terraform
│   └── main.tf
│
└── README.md
```

---

# Requisitos

Antes de ejecutar el proyecto es necesario tener instaladas las siguientes herramientas:

* Node.js
* Docker Desktop
* Kubernetes (Minikube)
* Kubectl
* Terraform
* Git

---

# Clonar el repositorio

```
git clone https://github.com/usuario/repositorio.git
```

Entrar al proyecto:

```
cd api_node
```

---

# Construir la imagen Docker

Construir la imagen del contenedor:

```
docker build -t mi-api .
```

Ejecutar el contenedor localmente:

```
docker run -d -p 3000:3000 mi-api
```

Abrir en el navegador:

```
http://localhost:3000
```

---

# Subir imagen a Docker Hub

Etiquetar la imagen:

```
docker tag mi-api usuario/mi-api:latest
```

Subir la imagen:

```
docker push usuario/mi-api:latest
```

---

# Despliegue en Kubernetes

Aplicar los archivos de configuración:

```
kubectl apply -f kubernetes/
```

Verificar pods:

```
kubectl get pods
```

Verificar servicios:

```
kubectl get services
```

Obtener la URL del servicio:

```
minikube service mi-api-service
```

---

# Escalabilidad automática (HPA)

Aplicar el autoscaler:

```
kubectl apply -f kubernetes/hpa.yaml
```

Verificar el autoscaler:

```
kubectl get hpa
```

Simular carga:

```
kubectl run -i --tty load-generator --rm --image=busybox -- /bin/sh
```

Dentro del contenedor ejecutar:

```
while true; do wget -q -O- http://mi-api-service; done
```

---

# Prueba de resiliencia

Eliminar un pod para verificar su recreación automática:

```
kubectl delete pod mi-api-XXXX
```

Verificar recreación:

```
kubectl get pods
```

Kubernetes creará automáticamente un nuevo pod.

---

# Infraestructura como Código con Terraform

Entrar a la carpeta terraform:

```
cd terraform
```

Inicializar Terraform:

```
terraform init
```

Aplicar la infraestructura:

```
terraform apply
```

---

# Evidencias del proyecto

Durante la implementación se registraron capturas de:

* `kubectl get pods`
* `kubectl get services`
* `kubectl get hpa`
* `kubectl describe hpa`
* `kubectl top pods`
* pruebas de escalabilidad
* pruebas de resiliencia

---

# Resultados

El sistema permite:

* Desplegar la aplicación en Kubernetes
* Escalar automáticamente según la carga
* Recuperar pods eliminados automáticamente
* Gestionar la infraestructura mediante Terraform

Esto demuestra la implementación de una arquitectura resiliente y escalable utilizando herramientas DevOps modernas.
