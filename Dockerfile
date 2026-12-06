# Base image: a small, official Nginx web server on Alpine Linux
FROM nginx:stable-alpine

# Labels describe the image (optional, but good practice)
LABEL project="devops-cicd-project" description="Portfolio website served by Nginx"

# Remove Nginx's default welcome page
RUN rm -rf /usr/share/nginx/html/*

# Copy our website into the folder that Nginx serves
COPY app/ /usr/share/nginx/html/

# Document that the container listens on port 80
EXPOSE 80

# Docker checks every 30 seconds whether the site still answers
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -q -O /dev/null http://localhost/ || exit 1