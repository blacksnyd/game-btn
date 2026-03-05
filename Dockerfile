FROM nginx:alpine

# supprime les fichier html par defaut dans le server nginx qu'on vient de creer
RUN rm -rf /usr/share/nginx/html/*

# copie mon projet dans le dossier cible
COPY . /usr/share/nginx/html

# nginx ecoute sur le port 80
EXPOSE 80
